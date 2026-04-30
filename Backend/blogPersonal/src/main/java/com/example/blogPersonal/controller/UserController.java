package com.example.blogPersonal.controller;

import com.example.blogPersonal.model.User;
import com.example.blogPersonal.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<User>> listAllUsers(){
        return ResponseEntity.ok(userService.listAllUsers()); //200 OK ==> Estandar para listas
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> listUserById(@PathVariable Long id){
        return ResponseEntity.ok(userService.listUserById(id)); //200 OK ==> Devuelve el usuario
    }

    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user){
        User newUser = userService.createUser(user);
        return new ResponseEntity<>(newUser, HttpStatus.CREATED); //201 Created ==> Recurso creado
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user){
        User userUpdate = userService.updateUser(id,user);
        return ResponseEntity.ok(userUpdate); //200 OK ==> Fue actualizado
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id){
        userService.deleteUser(id);
        return ResponseEntity.noContent().build(); //204 No content ==> Borro correctamente y nada que devolver
    }

}
