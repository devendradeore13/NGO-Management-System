package com.ngo.repository;

import com.ngo.entity.HelpdeskMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HelpdeskRepository extends JpaRepository<HelpdeskMessage, Long> {}
