package org.example.taskflow.controller;

import org.example.taskflow.dto.MessageRequest;
import org.example.taskflow.dto.MessageResponse;
import org.example.taskflow.service.MessageService;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseBody;

import java.security.Principal;
import java.util.List;

@Controller
public class ChatController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(
            MessageService messageService,
            SimpMessagingTemplate messagingTemplate
    ) {
        this.messageService = messageService;
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/projects/{projectId}/chat")
    public void sendMessage(
            @DestinationVariable Long projectId,
            MessageRequest request,
            Principal principal
    ) {

        MessageResponse response = messageService.saveMessage(
                projectId,
                request,
                principal.getName()
        );

        messagingTemplate.convertAndSend(
                "/topic/projects/" + projectId,
                response
        );
    }
    @GetMapping("/projects/{projectId}/messages")
    @ResponseBody
    public List<MessageResponse> getMessages(
            @PathVariable Long projectId
    ) {
        return messageService.retrieveMessages(projectId);
    }
}