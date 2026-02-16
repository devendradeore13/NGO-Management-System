package com.ngo.service;

import com.ngo.entity.Campaign;
import com.ngo.repository.CampaignRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CampaignService {

    private final CampaignRepository repo;

    public CampaignService(CampaignRepository repo) {
        this.repo = repo;
    }

    public List<Campaign> findAll() {
        return repo.findAll();
    }
}
