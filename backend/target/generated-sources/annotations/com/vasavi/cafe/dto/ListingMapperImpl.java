package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.Listing;
import com.vasavi.cafe.entity.ListingStatus;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-07-11T16:29:37+0530",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 17.0.12 (Oracle Corporation)"
)
@Component
public class ListingMapperImpl implements ListingMapper {

    @Override
    public ListingDTO toDto(Listing listing) {
        if ( listing == null ) {
            return null;
        }

        ListingDTO listingDTO = new ListingDTO();

        listingDTO.setId( listing.getId() );
        listingDTO.setTitle( listing.getTitle() );
        listingDTO.setDescription( listing.getDescription() );
        listingDTO.setPrice( listing.getPrice() );
        listingDTO.setMonthlyRevenue( listing.getMonthlyRevenue() );
        listingDTO.setMonthlyProfit( listing.getMonthlyProfit() );
        listingDTO.setAreaSqft( listing.getAreaSqft() );
        listingDTO.setSeatingCapacity( listing.getSeatingCapacity() );
        listingDTO.setIsFranchise( listing.getIsFranchise() );
        listingDTO.setIsNegotiable( listing.getIsNegotiable() );
        listingDTO.setIsVerified( listing.getIsVerified() );
        listingDTO.setIsPremium( listing.getIsPremium() );
        if ( listing.getStatus() != null ) {
            listingDTO.setStatus( listing.getStatus().name() );
        }
        listingDTO.setCity( listing.getCity() );
        listingDTO.setCategory( listing.getCategory() );
        listingDTO.setPrimaryImageUrl( listing.getPrimaryImageUrl() );

        return listingDTO;
    }

    @Override
    public Listing toEntity(ListingDTO listingDTO) {
        if ( listingDTO == null ) {
            return null;
        }

        Listing listing = new Listing();

        listing.setId( listingDTO.getId() );
        listing.setCategory( listingDTO.getCategory() );
        listing.setCity( listingDTO.getCity() );
        listing.setTitle( listingDTO.getTitle() );
        listing.setDescription( listingDTO.getDescription() );
        listing.setPrice( listingDTO.getPrice() );
        listing.setMonthlyRevenue( listingDTO.getMonthlyRevenue() );
        listing.setMonthlyProfit( listingDTO.getMonthlyProfit() );
        listing.setAreaSqft( listingDTO.getAreaSqft() );
        listing.setSeatingCapacity( listingDTO.getSeatingCapacity() );
        listing.setIsFranchise( listingDTO.getIsFranchise() );
        listing.setIsNegotiable( listingDTO.getIsNegotiable() );
        listing.setIsVerified( listingDTO.getIsVerified() );
        listing.setIsPremium( listingDTO.getIsPremium() );
        if ( listingDTO.getStatus() != null ) {
            listing.setStatus( Enum.valueOf( ListingStatus.class, listingDTO.getStatus() ) );
        }
        listing.setPrimaryImageUrl( listingDTO.getPrimaryImageUrl() );

        return listing;
    }
}
