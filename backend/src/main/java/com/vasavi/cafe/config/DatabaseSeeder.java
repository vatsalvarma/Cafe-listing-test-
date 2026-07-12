package com.vasavi.cafe.config;

import com.vasavi.cafe.entity.*;
import com.vasavi.cafe.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.Set;
import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final ListingRepository listingRepository;
    private final CityRepository cityRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0) {
            Role buyerRole = new Role();
            buyerRole.setName("BUYER");
            roleRepository.save(buyerRole);

            Role sellerRole = new Role();
            sellerRole.setName("SELLER");
            roleRepository.save(sellerRole);
        }

        if (userRepository.count() == 0) {
            Role sellerRole = roleRepository.findByName("SELLER").get();
            Role buyerRole = roleRepository.findByName("BUYER").get();

            User seller = new User();
            seller.setEmail("vasavi@cafe.com");
            seller.setPassword(passwordEncoder.encode("password123"));
            seller.setFirstName("Vasavi");
            seller.setLastName("Corp");
            seller.setPhone("9876543210");
            seller.setIsVerified(true);
            seller.getRoles().add(sellerRole);
            userRepository.save(seller);

            User buyer = new User();
            buyer.setEmail("alex@buyer.com");
            buyer.setPassword(passwordEncoder.encode("password123"));
            buyer.setFirstName("Alex");
            buyer.setLastName("Mercer");
            buyer.setPhone("9123456789");
            buyer.setIsVerified(true);
            buyer.getRoles().add(buyerRole);
            userRepository.save(buyer);

            // Seed Cities
            City bangalore = new City();
            bangalore.setName("Bangalore");
            bangalore.setState("Karnataka");
            cityRepository.save(bangalore);

            City mumbai = new City();
            mumbai.setName("Mumbai");
            mumbai.setState("Maharashtra");
            cityRepository.save(mumbai);

            // Seed Categories
            Category cafe = new Category();
            cafe.setName("Cafe");
            cafe.setSlug("cafe");
            categoryRepository.save(cafe);

            Category cloudKitchen = new Category();
            cloudKitchen.setName("Cloud Kitchen");
            cloudKitchen.setSlug("cloud-kitchen");
            categoryRepository.save(cloudKitchen);

            // Seed Listings
            Listing listing1 = new Listing();
            listing1.setTitle("The Artisanal Roastery");
            listing1.setDescription("A highly profitable specialty coffee roastery and cafe located in the heart of Koramangala. Features imported La Marzocco espresso machines, a full commercial kitchen, and a loyal customer base.");
            listing1.setPrice(BigDecimal.valueOf(4500000.0));
            listing1.setMonthlyRevenue(BigDecimal.valueOf(850000.0));
            listing1.setMonthlyProfit(BigDecimal.valueOf(250000.0));
            listing1.setAreaSqft(1200);
            listing1.setSeatingCapacity(45);
            listing1.setIsFranchise(false);
            listing1.setSeller(seller);
            listing1.setCity(bangalore);
            listing1.setCategory(cafe);
            listing1.setStatus(ListingStatus.ACTIVE);
            listing1.setIsPremium(true);
            listing1.setIsVerified(true);
            listing1.setPrimaryImageUrl("https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop");
            listingRepository.save(listing1);

            Listing listing2 = new Listing();
            listing2.setTitle("Urban Cafe & Bakery");
            listing2.setDescription("Premium cafe and bakery located in Bandra West with high foot traffic. Turnkey business with fully trained staff and standard operating procedures.");
            listing2.setPrice(BigDecimal.valueOf(8500000.0));
            listing2.setMonthlyRevenue(BigDecimal.valueOf(1500000.0));
            listing2.setMonthlyProfit(BigDecimal.valueOf(450000.0));
            listing2.setAreaSqft(1800);
            listing2.setSeatingCapacity(60);
            listing2.setIsFranchise(false);
            listing2.setSeller(seller);
            listing2.setCity(mumbai);
            listing2.setCategory(cafe);
            listing2.setStatus(ListingStatus.ACTIVE);
            listing2.setIsPremium(true);
            listing2.setIsVerified(true);
            listing2.setPrimaryImageUrl("https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop");
            listingRepository.save(listing2);

            Listing listing3 = new Listing();
            listing3.setTitle("Cloud Kitchen Hub");
            listing3.setDescription("Fully equipped cloud kitchen setup supporting 4 virtual brands. Includes walk-in cold room, commercial exhaust systems, and separate prep areas.");
            listing3.setPrice(BigDecimal.valueOf(2500000.0));
            listing3.setMonthlyRevenue(BigDecimal.valueOf(600000.0));
            listing3.setMonthlyProfit(BigDecimal.valueOf(150000.0));
            listing3.setAreaSqft(800);
            listing3.setSeatingCapacity(0);
            listing3.setIsFranchise(false);
            listing3.setSeller(seller);
            listing3.setCity(bangalore);
            listing3.setCategory(cloudKitchen);
            listing3.setStatus(ListingStatus.ACTIVE);
            listing3.setIsPremium(false);
            listing3.setIsVerified(true);
            listing3.setPrimaryImageUrl("https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&w=1000&auto=format&fit=crop");
            listingRepository.save(listing3);

            // Add Saved Listing
            buyer.getSavedListings().add(listing1);
            buyer.getSavedListings().add(listing2);
            userRepository.save(buyer);
        }
    }
}
