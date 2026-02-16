package com.ngo.service;

import com.ngo.entity.User;

import java.util.List;
import java.util.Map;

public interface UserService {

    List<User> findAll();

    User findById(Long id);

    User updateUser(Map<String, Object> data);

    boolean deleteUser(Long id);
}
