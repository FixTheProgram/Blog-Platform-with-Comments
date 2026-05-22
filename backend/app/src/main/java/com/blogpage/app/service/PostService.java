package com.blogpage.app.service;

import com.blogpage.app.model.Post;
import com.blogpage.app.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class PostService {

    @Autowired
    private PostRepository postRepository;

    @Transactional(readOnly = true)
    public List<Post> getAllPostsOrderedByDate() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public Optional<Post> getPostById(Long id) {
        return postRepository.findById(id);
    }

    @Transactional
    public Post createPost(Post post, String authorUsername) {
        post.setAuthor(authorUsername);
        return postRepository.save(post);
    }

    @Transactional
    public Post updatePost(Long id, Post incomingDetails, String currentUser, String currentRole) {
        Post existingPost = postRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Post not found"));

        // Domain isolation logic: Author verification check
        if (!existingPost.getAuthor().equals(currentUser) && !"ADMIN".equals(currentRole)) {
            throw new SecurityException("You do not have permission to modify this post");
        }

        existingPost.setTitle(incomingDetails.getTitle());
        existingPost.setContent(incomingDetails.getContent());
        return postRepository.save(existingPost);
    }

    @Transactional
    public void deletePost(Long id, String currentUser, String currentRole) {
        Post existingPost = postRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Post not found"));

        if (!existingPost.getAuthor().equals(currentUser) && !"ADMIN".equals(currentRole)) {
            throw new SecurityException("You do not have permission to remove this post");
        }

        postRepository.delete(existingPost);
    }
}