package com.ngo.service;

import com.ngo.entity.VolunteerApplication;
import com.ngo.repository.VolunteerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VolunteerService {

    private final VolunteerRepository repo;

    public VolunteerService(VolunteerRepository repo) {
        this.repo = repo;
    }

    public VolunteerApplication save(VolunteerApplication v) {
        return repo.save(v);
    }

    public List<VolunteerApplication> findAll() {
        return repo.findAll();
    }

    public VolunteerApplication updateStatus(Long id, String status) {
        return repo.findById(id)
                .map(v -> {
                    v.setStatus(status);
                    return repo.save(v);
                }).orElse(null);
    }
}
