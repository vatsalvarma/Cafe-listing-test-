package com.vasavi.cafe.controller;

import com.vasavi.cafe.dto.LeadDTO;
import com.vasavi.cafe.service.LeadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/leads")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<LeadDTO> createLead(@RequestBody LeadDTO leadDTO) {
        return ResponseEntity.ok(leadService.createLead(leadDTO));
    }

    @GetMapping("/seller")
    public ResponseEntity<List<LeadDTO>> getSellerLeads() {
        return ResponseEntity.ok(leadService.getSellerLeads());
    }

    @GetMapping("/buyer")
    public ResponseEntity<List<LeadDTO>> getBuyerLeads() {
        return ResponseEntity.ok(leadService.getBuyerLeads());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeadDTO> updateLeadStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(leadService.updateLeadStatus(id, status));
    }
}
