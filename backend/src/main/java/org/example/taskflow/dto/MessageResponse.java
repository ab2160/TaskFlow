package org.example.taskflow.dto;

import java.time.LocalDateTime;

public class MessageResponse {
    private Long id;
    private String content;
    private String senderEmail;
    private LocalDateTime sentAt;

    public MessageResponse(String content, Long id, String senderEmail, LocalDateTime sentAt) {
        this.content = content;
        this.id = id;
        this.senderEmail = senderEmail;
        this.sentAt = sentAt;
    }

    public MessageResponse() {
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSenderEmail() {
        return senderEmail;
    }

    public void setSenderEmail(String senderEmail) {
        this.senderEmail = senderEmail;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }

    public void setSentAt(LocalDateTime sentAt) {
        this.sentAt = sentAt;
    }
}
