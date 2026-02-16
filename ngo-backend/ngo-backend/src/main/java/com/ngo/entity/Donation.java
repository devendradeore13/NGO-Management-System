package com.ngo.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "donation")
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Donor's personal information
    private String fullName;
    private String email;
    private String phone;

    // Link to the registered User (REQUIRED FIX)
    // The repository method 'findByUserId' expects this field to exist.
    private Long userId; 

    // Address details
    private String dob;
    private String country;
    private String state;
    private String city;
    private String address;
    private String pincode;

    // Donation details
    private Double amount;
    private String contributionFor;  // e.g. Contribute for Education
    private String campaign;         // same as frontend selectedContribution
    private String paymentMode = "Online";  // default value
    private LocalDateTime createdAt = LocalDateTime.now();

    public Donation() {}

    // GETTERS & SETTERS

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    // **NEW GETTER/SETTER FOR userId**
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getDob() { return dob; }
    public void setDob(String dob) { this.dob = dob; }

    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getPincode() { return pincode; }
    public void setPincode(String pincode) { this.pincode = pincode; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getContributionFor() { return contributionFor; }
    public void setContributionFor(String contributionFor) { this.contributionFor = contributionFor; }

    public String getCampaign() { return campaign; }
    public void setCampaign(String campaign) { this.campaign = campaign; }

    public String getPaymentMode() { return paymentMode; }
    public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}