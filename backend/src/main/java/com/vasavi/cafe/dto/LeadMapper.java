package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.Lead;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface LeadMapper {

    @Mapping(target = "listingId", source = "listing.id")
    @Mapping(target = "listingTitle", source = "listing.title")
    @Mapping(target = "buyerId", source = "buyer.id")
    LeadDTO toDto(Lead lead);

    @Mapping(target = "listing", ignore = true)
    @Mapping(target = "buyer", ignore = true)
    Lead toEntity(LeadDTO leadDTO);
}
