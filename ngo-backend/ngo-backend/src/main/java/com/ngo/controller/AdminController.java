package com.ngo.controller;

import com.ngo.service.CampaignService;
import com.ngo.service.DonationService;
import com.ngo.service.HelpdeskService;
import com.ngo.service.VolunteerService;
import com.ngo.repository.UserRepository;
import com.ngo.entity.User;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/admin")
public class AdminController {

    private final VolunteerService volunteerService;
    private final DonationService donationService;
    private final HelpdeskService helpdeskService;
    private final CampaignService campaignService;
    private final UserRepository userRepository;

    public AdminController(VolunteerService volunteerService,
                           DonationService donationService,
                           HelpdeskService helpdeskService,
                           CampaignService campaignService,
                           UserRepository userRepository) {
        this.volunteerService = volunteerService;
        this.donationService = donationService;
        this.helpdeskService = helpdeskService;
        this.campaignService = campaignService;
        this.userRepository = userRepository;
    }

    // ================== VOLUNTEERS ==================
    @GetMapping("/getAllApplicationFormData")
    public ResponseEntity<?> getAllVolunteers() {
        return ResponseEntity.ok(volunteerService.findAll());
    }

    @PutMapping("/updateVolunteerStatus")
    public ResponseEntity<?> updateStatus(@RequestBody Map<String, Object> request) {
        Long id = ((Number) request.get("id")).longValue();
        String status = (String) request.get("status");

        var updated = volunteerService.updateStatus(id, status);
        return (updated == null)
                ? ResponseEntity.notFound().build()
                : ResponseEntity.ok(updated);
    }

    // ================== DONATIONS ==================
    @GetMapping("/getAllDonationData")
    public ResponseEntity<?> getAllDonations() {
        return ResponseEntity.ok(donationService.findAllOrdered());
    }

    // ================== HELPDESK ==================
    @GetMapping("/getHelpdeskData")
    public ResponseEntity<?> getHelpdeskData() {
        return ResponseEntity.ok(helpdeskService.findAll());
    }

    // ================== CAMPAIGNS ==================
    @GetMapping("/getAllCampaignData")
    public ResponseEntity<?> getAllCampaigns() {
        return ResponseEntity.ok(campaignService.findAll());
    }

    // ================== USERS: FETCH ALL ==================
    @GetMapping("/getAllUserData")
    public ResponseEntity<?> getAllUserData() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    // ================== USERS: DELETE ==================
    @DeleteMapping("/deleteUser/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
    }

    // ================== USERS: UPDATE (email also editable) ==================
    @PutMapping("/updateUser/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        return userRepository.findById(id).map(user -> {

            // Edit username
            if (body.containsKey("username"))
                user.setUsername(body.get("username").toString());

            // ⭐ Edit email — you requested this
            if (body.containsKey("email"))
                user.setEmail(body.get("email").toString());

            // ⭐ Edit profile fields
            if (body.containsKey("fullName"))
                user.setFullName(body.get("fullName").toString());

            if (body.containsKey("phone"))
                user.setPhone(body.get("phone").toString());

            if (body.containsKey("address"))
                user.setAddress(body.get("address").toString());

            if (body.containsKey("city"))
                user.setCity(body.get("city").toString());

            if (body.containsKey("state"))
                user.setState(body.get("state").toString());

            if (body.containsKey("pincode"))
                user.setPincode(body.get("pincode").toString());

           

            userRepository.save(user);
            return ResponseEntity.ok(user);

        }).orElse(ResponseEntity.notFound().build());
    }
}
