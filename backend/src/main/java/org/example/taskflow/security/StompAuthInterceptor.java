package org.example.taskflow.security;

import io.jsonwebtoken.JwtException;
import org.example.taskflow.entity.Project;
import org.example.taskflow.entity.User;
import org.example.taskflow.repository.ProjectMemberRepository;
import org.example.taskflow.repository.ProjectRepository;
import org.example.taskflow.repository.UserRepository;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Component;

import java.security.Principal;

@Component
public class StompAuthInterceptor implements ChannelInterceptor {

    private final JwtService jwtService;
    private final CustomUserDetailService customUserDetailService;
    private final ProjectRepository projectRepository;
    private final ProjectMemberRepository projectMemberRepository;
    private final UserRepository userRepository;

    public StompAuthInterceptor(
            JwtService jwtService,
            CustomUserDetailService customUserDetailService,
            ProjectRepository projectRepository,
            ProjectMemberRepository projectMemberRepository,
            UserRepository userRepository
    ) {
        this.jwtService = jwtService;
        this.customUserDetailService = customUserDetailService;
        this.projectRepository = projectRepository;
        this.projectMemberRepository = projectMemberRepository;
        this.userRepository = userRepository;
    }

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {

        StompHeaderAccessor accessor =
                MessageHeaderAccessor.getAccessor(
                        message, StompHeaderAccessor.class
                );

        if (accessor == null) {
            return message;
        }

        // 1. Authenticate the user when connecting
        if (StompCommand.CONNECT.equals(accessor.getCommand())) {

            String authHeader =
                    accessor.getFirstNativeHeader("Authorization");

            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                throw new BadCredentialsException(
                        "Missing or invalid Authorization header"
                );
            }

            String token = authHeader.substring(7);

            try {
                String email = jwtService.extractEmail(token);

                UserDetails userDetails =
                        customUserDetailService.loadUserByUsername(email);

                if (!jwtService.isTokenValid(token, userDetails)) {
                    throw new BadCredentialsException("Invalid or expired JWT token");
                }

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                accessor.setUser(authentication);

            } catch (JwtException | UsernameNotFoundException e) {
                throw new BadCredentialsException("Invalid JWT token", e);
            }
        }

        // 2. Authorize project SEND and SUBSCRIBE requests
        if (StompCommand.SEND.equals(accessor.getCommand()) ||
                StompCommand.SUBSCRIBE.equals(accessor.getCommand())) {

            String destination = accessor.getDestination();

            if (destination != null) {

                boolean isProjectSend =
                        destination.startsWith("/app/projects/");

                boolean isProjectSubscribe =
                        destination.startsWith("/topic/projects/");

                if (isProjectSend || isProjectSubscribe) {

                    String projectIdString;

                    if (isProjectSend &&
                            destination.matches("/app/projects/\\d+/chat")) {

                        projectIdString = destination.split("/")[3];

                    } else if (isProjectSubscribe &&
                            destination.matches("/topic/projects/\\d+")) {

                        projectIdString = destination.split("/")[3];

                    } else {
                        throw new AccessDeniedException(
                                "Invalid project destination"
                        );
                    }

                    Long projectId;

                    try {
                        projectId = Long.parseLong(projectIdString);
                    } catch (NumberFormatException e) {
                        throw new AccessDeniedException("Invalid project ID");
                    }

                    Principal principal = accessor.getUser();

                    if (principal == null) {
                        throw new AccessDeniedException(
                                "User is not authenticated"
                        );
                    }

                    User user = userRepository.findByEmail(principal.getName());

                    if (user == null) {
                        throw new AccessDeniedException("User not found");
                    }

                    Project project = projectRepository.findById(projectId)
                            .orElseThrow(() ->
                                    new AccessDeniedException("Project not found")
                            );

                    boolean isOwner =
                            project.getOwner().getEmail().equals(user.getEmail());

                    boolean isMember =
                            projectMemberRepository
                                    .existsByProjectAndUser(project, user);

                    if (!isOwner && !isMember) {
                        throw new AccessDeniedException(
                                "You are not allowed to access this project chat"
                        );
                    }
                }
            }
        }

        return message;
    }
}