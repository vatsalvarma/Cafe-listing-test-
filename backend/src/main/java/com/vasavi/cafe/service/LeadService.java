package com.vasavi.cafe.service;

import com.vasavi.cafe.dto.LeadDTO;
import com.vasavi.cafe.dto.LeadMapper;
import com.vasavi.cafe.entity.Lead;
import com.vasavi.cafe.entity.Listing;
import com.vasavi.cafe.entity.User;
import com.vasavi.cafe.repository.LeadRepository;
import com.vasavi.cafe.repository.ListingRepository;
import com.vasavi.cafe.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final ListingRepository listingRepository;
    private final UserRepository userRepository;
    private final LeadMapper leadMapper;

    @Transactional
    public LeadDTO createLead(LeadDTO leadDTO) {
        Listing listing = listingRepository.findById(leadDTO.getListingId())
                .orElseThrow(() -> new RuntimeException("Listing not found"));

        Lead lead = leadMapper.toEntity(leadDTO);
        lead.setListing(listing);

        // Associate with buyer if logged in
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        if (email != null && !email.equals("anonymousUser")) {
            User buyer = userRepository.findByEmail(email).orElse(null);
            lead.setBuyer(buyer);
        }

        Lead savedLead = leadRepository.save(lead);
        return leadMapper.toDto(savedLead);
    }

    @Transactional(readOnly = true)
    public List<LeadDTO> getSellerLeads() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User seller = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        
        return leadRepository.findByListingSellerId(seller.getId()).stream()
                .map(leadMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<LeadDTO> getBuyerLeads() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User buyer = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

        return leadRepository.findByBuyerId(buyer.getId()).stream()
                .map(leadMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public LeadDTO updateLeadStatus(Long id, String status) {
        Lead lead = leadRepository.findById(id).orElseThrow(() -> new RuntimeException("Lead not found"));
        lead.setStatus(com.vasavi.cafe.entity.LeadStatus.valueOf(status));
        return leadMapper.toDto(leadRepository.save(lead));
    }
}
