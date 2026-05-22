package com.blogpage.app.service;

import com.blogpage.app.model.*;
import com.blogpage.app.repository.CommentRepository;
import com.blogpage.app.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private PostRepository postRepository;

    @Transactional
    public Comment saveCommentToPost(Long postId, Comment incomingComment, String authorUsername) {
        Post targetPost = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("Target blog post does not exist"));

        incomingComment.setAuthor(authorUsername);
        incomingComment.setPost(targetPost); // Link bidirectional dependency safely

        return commentRepository.save(incomingComment);
    }
}