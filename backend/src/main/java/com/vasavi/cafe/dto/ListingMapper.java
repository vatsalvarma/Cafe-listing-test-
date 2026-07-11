package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.Listing;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface ListingMapper {
    ListingDTO toDto(Listing listing);
    Listing toEntity(ListingDTO listingDTO);
}
