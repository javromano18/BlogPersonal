package com.example.blogPersonal.service;

import com.example.blogPersonal.model.User;
import com.example.blogPersonal.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    //Listar todo
    public List<User> listAllUsers(){
        return userRepository.findAll();
    }

    //Listar por Id
    public User listUserById(Long id){
        return userRepository.findById(id).orElseThrow(()-> new RuntimeException("El usuario con id: " + id + " no fue encontrado"));
    }

    @Transactional
    //Crear
    public User createUser(User user){
        return userRepository.save(user);
    }

    @Transactional
    //Actualizar
    public User updateUser(Long id, User user){
        User exist = userRepository.findById(id).orElseThrow(()-> new RuntimeException("El usuario con id: " + id + " no fue encontrado"));
        exist.setUsername(user.getUsername());
        exist.setEmail(user.getEmail());

        return userRepository.save(exist);
    }

    @Transactional
    //Eliminar
    public void deleteUser(Long id){
        if(!userRepository.existsById(id)){
            throw new RuntimeException("No se puede eliminar: Usuario no encontrado con id: " + id);
        }
        userRepository.deleteById(id);
    }
}
