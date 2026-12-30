package org.example.taskflow.service;

import org.example.taskflow.dto.MessageRequest;
import org.example.taskflow.dto.MessageResponse;
import org.example.taskflow.entity.Message;
import org.example.taskflow.entity.Project;
import org.example.taskflow.entity.User;
import org.example.taskflow.exception.ErrorResponse;
import org.example.taskflow.repository.MessageRepository;
import org.example.taskflow.repository.ProjectMemberRepository;
import org.example.taskflow.repository.ProjectRepository;
import org.example.taskflow.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class MessageService {
    private final MessageRepository messageRepository;
    private final ProjectRepository projectRepository;
    private final ProjectMemberRepository projectMemberRepository;
    private final UserRepository userRepository;

    public MessageService(MessageRepository messageRepository, ProjectRepository projectRepository, ProjectMemberRepository projectMemberRepository, UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.projectRepository = projectRepository;
        this.projectMemberRepository = projectMemberRepository;
        this.userRepository = userRepository;
    }
    private User getCurrentUser() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();
        return userRepository.findByEmail(email);
    }
    public MessageResponse saveMessage(
            Long projectId,
            MessageRequest request,
            String senderEmail
    ) {

        User user = userRepository.findByEmail(senderEmail);

        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "User not found"
            );
        }

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND, "Project not found"
                        )
                );

        if (!project.getOwner().getEmail().equals(user.getEmail()) &&
                !projectMemberRepository.existsByProjectAndUser(project, user)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not a member of this project"
            );
        }

        Message message = new Message();
        message.setContent(request.getContent());
        message.setProject(project);
        message.setSender(user);
        message.setSentAt(LocalDateTime.now());

        Message savedMessage = messageRepository.save(message);

        return new MessageResponse(
                savedMessage.getContent(),
                savedMessage.getId(),
                savedMessage.getSender().getEmail(),
                savedMessage.getSentAt()
        );
    }
    public List<MessageResponse> retrieveMessages(Long projectId){
        User user = getCurrentUser();
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
        if (!project.getOwner().equals(user) &&
                !projectMemberRepository.existsByProjectAndUser(project, user)) {

            throw new ResponseStatusException(HttpStatus.FORBIDDEN,"You are not a member of this project");
        }
        List<Message> messages= messageRepository.findByProjectOrderBySentAtAsc(project);
        List<MessageResponse> response = new ArrayList<>();
        return messages.stream().map((message)->{
              return new MessageResponse(message.getContent(), message.getId(), message.getSender().getEmail(),message.getSentAt());
        }).toList();
    }
}
