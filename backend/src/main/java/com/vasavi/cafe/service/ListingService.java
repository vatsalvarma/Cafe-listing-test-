package com.vasavi.cafe.service;

import com.vasavi.cafe.dto.ListingDTO;
import com.vasavi.cafe.dto.ListingMapper;
import com.vasavi.cafe.entity.Listing;
import com.vasavi.cafe.repository.ListingRepository;
import com.vasavi.cafe.repository.UserRepository;
import com.vasavi.cafe.repository.CityRepository;
import com.vasavi.cafe.repository.CategoryRepository;
import com.vasavi.cafe.entity.User;
import com.vasavi.cafe.entity.City;
import com.vasavi.cafe.entity.Category;
import org.springframework.security.core.context.SecurityContextHolder;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ListingService {

    private final ListingRepository listingRepository;
    private final ListingMapper listingMapper;
    private final UserRepository userRepository;
    private final CityRepository cityRepository;
    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<ListingDTO> getAllListings() {
        return listingRepository.findAll().stream()
                .map(listingMapper::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ListingDTO getListingById(Long id) {
        return listingRepository.findById(id)
                .map(listingMapper::toDto)
                .orElseThrow(() -> new RuntimeException("Listing not found with id: " + id));
    }

    @Transactional
    public ListingDTO createListing(ListingDTO listingDTO) {
        Listing listing = listingMapper.toEntity(listingDTO);
        
        // Set Seller from Security Context
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User seller = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        listing.setSeller(seller);

        // Handle City
        if (listingDTO.getCity() != null && listingDTO.getCity().getName() != null) {
            City city = cityRepository.findByName(listingDTO.getCity().getName())
                    .orElseGet(() -> {
                        City newCity = new City();
                        newCity.setName(listingDTO.getCity().getName());
                        newCity.setState("Unknown");
                        return cityRepository.save(newCity);
                    });
            listing.setCity(city);
        }

        // Handle Category
        if (listingDTO.getCategory() != null && listingDTO.getCategory().getName() != null) {
            Category category = categoryRepository.findByName(listingDTO.getCategory().getName())
                    .orElseGet(() -> {
                        Category newCat = new Category();
                        newCat.setName(listingDTO.getCategory().getName());
                        newCat.setSlug(listingDTO.getCategory().getName().toLowerCase().replace(" ", "-"));
                        return categoryRepository.save(newCat);
                    });
            listing.setCategory(category);
        }

        Listing savedListing = listingRepository.save(listing);
        return listingMapper.toDto(savedListing);
    }
}
