package org.example.taskflow.controller;

import jakarta.validation.Valid;
import org.example.taskflow.dto.InvitationRequest;
import org.example.taskflow.dto.InvitationResponse;
import org.example.taskflow.entity.Invitation;
import org.example.taskflow.service.InvitationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class InvitationController {
    private final InvitationService invitationService;

    public InvitationController(InvitationService invitationService) {
        this.invitationService = invitationService;
    }

    @PostMapping("/projects/{projectId}/invitations")
    public ResponseEntity<Invitation> sendInvitation(@Valid @PathVariable Long projectId, @RequestBody InvitationRequest request){
        return ResponseEntity.ok(invitationService.sendInvitation(projectId, request));
    }

    @GetMapping("/invitations")
    public ResponseEntity<List<Invitation>> getMyInvitations(){
        return ResponseEntity.ok(invitationService.getMyInvitations());
    }

    @PostMapping("/invitations/accept/{invitationId}")
    public ResponseEntity<InvitationResponse> acceptInvitation(@PathVariable Long invitationId){
        return ResponseEntity.ok(invitationService.acceptInvitation(invitationId));
    }

    @PostMapping("/invitations/decline/{invitationId}")
    public ResponseEntity<InvitationResponse> declineInvitation(@PathVariable Long invitationId){
        return ResponseEntity.ok(invitationService.declineInvitation(invitationId));
    }

}
