package com.ngo.service;

import com.ngo.entity.HelpdeskMessage; // This import is necessary and correct
import com.ngo.repository.HelpdeskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HelpdeskService { // This should be the ONLY public class here

    private final HelpdeskRepository repo;

    public HelpdeskService(HelpdeskRepository repo) {
        this.repo = repo;
    }

    public HelpdeskMessage save(HelpdeskMessage m) {
        return repo.save(m);
    }

    public List<HelpdeskMessage> findAll() {
        return repo.findAll();
    }
}
// *** ENSURE NO OTHER CLASS DEFINITION IS BELOW THIS POINT ***