package com.ngo.controller;

import com.ngo.entity.Donation;
import com.ngo.entity.HelpdeskMessage;
import com.ngo.entity.VolunteerApplication;
import com.ngo.service.DonationService;
import com.ngo.service.HelpdeskService;
import com.ngo.service.VolunteerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class PublicController {

    private final VolunteerService volunteerService;
    private final DonationService donationService;
    private final HelpdeskService helpdeskService;

    public PublicController(
            VolunteerService volunteerService,
            DonationService donationService,
            HelpdeskService helpdeskService
    ) {
        this.volunteerService = volunteerService;
        this.donationService = donationService;
        this.helpdeskService = helpdeskService;
    }

    @PostMapping("/fillApplicationForm")
    public ResponseEntity<?> fillApplication(@RequestBody VolunteerApplication v) {
        return ResponseEntity.ok(volunteerService.save(v));
    }

    @PostMapping("/donateMoney")
    public ResponseEntity<?> donate(@RequestBody Donation d) {
        Donation saved = donationService.save(d);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/helpdesk")
    public ResponseEntity<?> helpdesk(@RequestBody HelpdeskMessage m) {
        return ResponseEntity.ok(helpdeskService.save(m));
    }
}
