package com.ngo.service.impl;

import com.ngo.entity.User;
import com.ngo.repository.UserRepository;
import com.ngo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Override
    public User findById(Long id) {
        Optional<User> opt = userRepository.findById(id);
        return opt.orElse(null);
    }

    @Override
    public User updateUser(Map<String, Object> data) {
        Long id = ((Number) data.get("id")).longValue();
        User user = findById(id);
        if (user == null) return null;

        if (data.containsKey("username"))
            user.setUsername((String) data.get("username"));

        if (data.containsKey("email"))
            user.setEmail((String) data.get("email"));

        if (data.containsKey("password"))
            user.setPassword((String) data.get("password"));

        return userRepository.save(user);
    }

    @Override
    public boolean deleteUser(Long id) {
        if (!userRepository.existsById(id))
            return false;

        userRepository.deleteById(id);
        return true;
    }
}
