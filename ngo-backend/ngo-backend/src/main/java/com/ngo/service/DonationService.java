package com.ngo.service;

import com.ngo.entity.Donation;
import com.ngo.repository.DonationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonationService {

    private final DonationRepository repo;

    public DonationService(DonationRepository repo) {
        this.repo = repo;
    }

    public Donation save(Donation d) {
        return repo.save(d);
    }

    public List<Donation> findAll() {
        return repo.findAll();
    }

    public List<Donation> findAllOrdered() {
        return repo.findAllByOrderByCreatedAtDesc();
    }

    // --- REQUIRED ---
    public List<Donation> findByUserId(Long id) {
        return repo.findByUserId(id);
    }
}
