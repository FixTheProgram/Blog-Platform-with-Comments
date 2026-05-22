import React, { useState, useEffect } from 'react';
import { api } from '../service/api';
import { useApp } from '../context/AppContext';

export const BlogFeed = () => {
  const { user } = useApp();
  const [posts, setPosts] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [activeCommentTexts, setActiveCommentTexts] = useState({});
  const fetchPosts = () => {
    api.get('/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Error fetching blog feed:', err));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      await api.post('/posts', { title: newTitle, content: newContent });
      setNewTitle('');
      setNewContent('');
      fetchPosts(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to publish post');
    }
  };

  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    const commentText = activeCommentTexts[postId] || '';
    if (!commentText.trim()) return;

    try {
      await api.post(`/comments/post/${postId}`, { text: commentText });
      setActiveCommentTexts(prev => ({ ...prev, [postId]: '' })); 
      fetchPosts(); 
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to publish comment');
    }
  };

  const handleCommentChange = (postId, text) => {
    setActiveCommentTexts(prev => ({ ...prev, [postId]: text }));
  };

  return (
    <div className="feed-container">
      {user && (
        <form onSubmit={handleCreatePost} className="create-post-form">
          <h3>Write a New Post</h3>
          <input 
            type="text" 
            placeholder="Post Title" 
            value={newTitle} 
            onChange={e => setNewTitle(e.target.value)} 
            required 
          />
          <textarea 
            placeholder="Tell your story..." 
            value={newContent} 
            onChange={e => setNewContent(e.target.value)} 
            required 
          />
          <button type="submit">Publish Article</button>
        </form>
      )}

      <h2>Community Articles</h2>
      {posts.length === 0 ? <p>No posts written yet. Be the first!</p> : null}

      {posts.map(post => (
        <article key={post.id} className="blog-post-card">
          <h1>{post.title}</h1>
          <p className="metadata">Published by <strong>{post.author}</strong></p>
          <div className="post-body">{post.content}</div>
          
          <hr />
          
          <div className="comments-wrapper">
            <h3>Comments ({post.comments?.length || 0})</h3>
            
            {user && (
              <form onSubmit={(e) => handleAddComment(e, post.id)} className="comment-input-block">
                <input 
                  type="text" 
                  placeholder="Join the discussion..." 
                  value={activeCommentTexts[post.id] || ''} 
                  onChange={(e) => handleCommentChange(post.id, e.target.value)}
                  required 
                />
                <button type="submit">Send</button>
              </form>
            )}

            <div className="comments-list">
              {post.comments?.map(comment => (
                <div key={comment.id} className="single-comment">
                  <strong>{comment.author}</strong>: <span>{comment.text}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};