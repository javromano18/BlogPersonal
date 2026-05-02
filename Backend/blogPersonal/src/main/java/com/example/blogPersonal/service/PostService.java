package com.example.blogPersonal.service;

import com.example.blogPersonal.model.Post;
import com.example.blogPersonal.model.User;
import com.example.blogPersonal.repository.PostRepository;
import com.example.blogPersonal.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {
    private PostRepository postRepository;
    private UserRepository userRepository;

    public PostService(PostRepository postRepository, UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    //Crear post vinculado a un usuario
    @Transactional
    public Post createPost(Post post, Long userId){
        User author = userRepository.findById(userId).orElseThrow(()-> new RuntimeException("Usuario no encontrado con id: " + userId));
        post.setAuthor(author);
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
    public Post updatePost(Long id, Post postDetails) {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post no encontrado con id: " + id));

        post.setTitle(postDetails.getTitle());
        post.setContent(postDetails.getContent());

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
