package com.example.blogPersonal.config;

import com.example.blogPersonal.model.Role;
import com.example.blogPersonal.model.RoleName;
import com.example.blogPersonal.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {
    private final RoleRepository roleRepository;

    public DataLoader(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.count() == 0){
            roleRepository.save(new Role(RoleName.ROLE_USER));
            roleRepository.save(new Role(RoleName.ROLE_ADMIN));
            System.out.println("Base de datos inicializada: Roles creados");
        }
    }
}
