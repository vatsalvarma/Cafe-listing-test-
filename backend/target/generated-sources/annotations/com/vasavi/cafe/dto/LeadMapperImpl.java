package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.Lead;
import com.vasavi.cafe.entity.Listing;
import com.vasavi.cafe.entity.User;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-07-11T16:29:37+0530",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 17.0.12 (Oracle Corporation)"
)
@Component
public class LeadMapperImpl implements LeadMapper {

    @Override
    public LeadDTO toDto(Lead lead) {
        if ( lead == null ) {
            return null;
        }

        LeadDTO leadDTO = new LeadDTO();

        leadDTO.setListingId( leadListingId( lead ) );
        leadDTO.setListingTitle( leadListingTitle( lead ) );
        leadDTO.setBuyerId( leadBuyerId( lead ) );
        leadDTO.setId( lead.getId() );
        leadDTO.setName( lead.getName() );
        leadDTO.setEmail( lead.getEmail() );
        leadDTO.setPhone( lead.getPhone() );
        leadDTO.setMessage( lead.getMessage() );
        leadDTO.setStatus( lead.getStatus() );
        leadDTO.setCreatedAt( lead.getCreatedAt() );

        return leadDTO;
    }

    @Override
    public Lead toEntity(LeadDTO leadDTO) {
        if ( leadDTO == null ) {
            return null;
        }

        Lead lead = new Lead();

        lead.setStatus( leadDTO.getStatus() );
        lead.setId( leadDTO.getId() );
        lead.setName( leadDTO.getName() );
        lead.setEmail( leadDTO.getEmail() );
        lead.setPhone( leadDTO.getPhone() );
        lead.setMessage( leadDTO.getMessage() );
        lead.setCreatedAt( leadDTO.getCreatedAt() );

        return lead;
    }

    private Long leadListingId(Lead lead) {
        if ( lead == null ) {
            return null;
        }
        Listing listing = lead.getListing();
        if ( listing == null ) {
            return null;
        }
        Long id = listing.getId();
        if ( id == null ) {
            return null;
        }
        return id;
    }

    private String leadListingTitle(Lead lead) {
        if ( lead == null ) {
            return null;
        }
        Listing listing = lead.getListing();
        if ( listing == null ) {
            return null;
        }
        String title = listing.getTitle();
        if ( title == null ) {
            return null;
        }
        return title;
    }

    private Long leadBuyerId(Lead lead) {
        if ( lead == null ) {
            return null;
        }
        User buyer = lead.getBuyer();
        if ( buyer == null ) {
            return null;
        }
        Long id = buyer.getId();
        if ( id == null ) {
            return null;
        }
        return id;
    }
}
