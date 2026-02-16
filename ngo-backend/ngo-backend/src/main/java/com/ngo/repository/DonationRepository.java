package com.ngo.repository;

import com.ngo.entity.Donation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, Long> {

    // This method is now valid, assuming 'userId' was added to Donation.java
    List<Donation> findByUserId(Long userId);

    List<Donation> findAllByOrderByCreatedAtDesc();
}