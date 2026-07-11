package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.Listing;
import com.vasavi.cafe.entity.ListingStatus;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-07-11T15:15:31+0530",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.100.v20260624-0231, environment: Java 21.0.11 (Eclipse Adoptium)"
)
@Component
public class ListingMapperImpl implements ListingMapper {

    @Override
    public ListingDTO toDto(Listing listing) {
        if ( listing == null ) {
            return null;
        }

        ListingDTO listingDTO = new ListingDTO();

        listingDTO.setAreaSqft( listing.getAreaSqft() );
        listingDTO.setDescription( listing.getDescription() );
        listingDTO.setId( listing.getId() );
        listingDTO.setIsFranchise( listing.getIsFranchise() );
        listingDTO.setIsNegotiable( listing.getIsNegotiable() );
        listingDTO.setIsPremium( listing.getIsPremium() );
        listingDTO.setIsVerified( listing.getIsVerified() );
        listingDTO.setMonthlyProfit( listing.getMonthlyProfit() );
        listingDTO.setMonthlyRevenue( listing.getMonthlyRevenue() );
        listingDTO.setPrice( listing.getPrice() );
        listingDTO.setSeatingCapacity( listing.getSeatingCapacity() );
        if ( listing.getStatus() != null ) {
            listingDTO.setStatus( listing.getStatus().name() );
        }
        listingDTO.setTitle( listing.getTitle() );

        return listingDTO;
    }

    @Override
    public Listing toEntity(ListingDTO listingDTO) {
        if ( listingDTO == null ) {
            return null;
        }

        Listing listing = new Listing();

        listing.setAreaSqft( listingDTO.getAreaSqft() );
        listing.setDescription( listingDTO.getDescription() );
        listing.setId( listingDTO.getId() );
        listing.setIsFranchise( listingDTO.getIsFranchise() );
        listing.setIsNegotiable( listingDTO.getIsNegotiable() );
        listing.setIsPremium( listingDTO.getIsPremium() );
        listing.setIsVerified( listingDTO.getIsVerified() );
        listing.setMonthlyProfit( listingDTO.getMonthlyProfit() );
        listing.setMonthlyRevenue( listingDTO.getMonthlyRevenue() );
        listing.setPrice( listingDTO.getPrice() );
        listing.setSeatingCapacity( listingDTO.getSeatingCapacity() );
        if ( listingDTO.getStatus() != null ) {
            listing.setStatus( Enum.valueOf( ListingStatus.class, listingDTO.getStatus() ) );
        }
        listing.setTitle( listingDTO.getTitle() );

        return listing;
    }
}
