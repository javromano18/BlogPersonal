package com.example.blogPersonal.service;

import com.example.blogPersonal.model.Post;
import com.example.blogPersonal.model.User;
import com.example.blogPersonal.repository.PostRepository;
import com.example.blogPersonal.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class PostService {
    private PostRepository postRepository;
    private UserRepository userRepository;
    private FileService fileService;

    public PostService(PostRepository postRepository, UserRepository userRepository, FileService fileService) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.fileService = fileService;
    }

    //Crear post vinculado a un usuario
    @Transactional
    public Post createPost(String title, String content, MultipartFile image, Long userId) throws IOException {
        User author = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Post post = new Post();
        post.setTitle(title);
        post.setContent(content);
        post.setAuthor(author);

        if (image != null && !image.isEmpty()) {
            String fileName = fileService.storeFile(image);
            post.setImageUrl(fileName);
        }

        return postRepository.save(post);
    }

    //Listar posts
    public List<Post> listAllPosts(){
        return postRepository.findAll();
    }

    //Listar por id
    public Post listPostById(Long id){
        return postRepository.findById(id).orElseThrow(()-> new RuntimeException("Post no encontrado con id: " + id));
    }

    //Editar posts
    @Transactional
    public Post updatePost(Long id, String title, String content, MultipartFile image) throws IOException {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post no encontrado"));

        post.setTitle(title);
        post.setContent(content);

        if (image != null && !image.isEmpty()) {
            String fileName = fileService.storeFile(image);
            post.setImageUrl(fileName);
        }

        return postRepository.save(post);
    }

    //Eliminar posts
    @Transactional
    public void deletePost(Long id){
        if (!postRepository.existsById(id)){
            throw new RuntimeException("No se puede eliminar: Post no encontrado");
        }
        postRepository.deleteById(id);
    }
}
