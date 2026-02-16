package com.ngo.repository;

import com.ngo.entity.VolunteerApplication;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VolunteerRepository extends JpaRepository<VolunteerApplication, Long> {}
