'use client';

import { useState, useEffect } from 'react';
import CommentForm from './CommentForm';
import Toast from './Toast';

interface Comment {
  id: string;
  name: string;
  email: string;
  comment: string;
  date: string;
}

interface BlogPostProps {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  imageUrl?: string;
}

export default function BlogPost({ id, title, content, author, date, imageUrl }: BlogPostProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [showComments, setShowComments] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
    isVisible: boolean;
  }>({
    message: '',
    type: 'info',
    isVisible: false
  });

  // Load comments from localStorage on component mount
  useEffect(() => {
    const savedComments = localStorage.getItem(`blog-comments-${id}`);
    if (savedComments) {
      try {
        setComments(JSON.parse(savedComments));
      } catch (error) {
        console.error('Error loading comments from localStorage:', error);
      }
    }
  }, [id]);

  // Save comments to localStorage whenever comments change
  useEffect(() => {
    localStorage.setItem(`blog-comments-${id}`, JSON.stringify(comments));
  }, [comments, id]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleCommentAdded = (newComment: Comment) => {
    setComments(prev => [newComment, ...prev]);
    showToast('Comment added successfully!', 'success');
  };

  const handleClearComments = () => {
    setComments([]);
    localStorage.removeItem(`blog-comments-${id}`);
    showToast('All comments cleared!', 'info');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
      
      <article className="bg-white rounded-lg shadow-md overflow-hidden">
        {imageUrl && (
          <div className="h-64 bg-gray-200">
            <img 
              src={imageUrl} 
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{title}</h1>
          
          <div className="flex items-center text-sm text-gray-600 mb-6">
            <span>By {author}</span>
            <span className="mx-2">•</span>
            <span>{formatDate(date)}</span>
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-700 mb-8">
            <p className="text-lg leading-relaxed">{content}</p>
          </div>
          
          <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">
                Comments ({comments.length})
              </h3>
              <button
                onClick={() => setShowComments(!showComments)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                {showComments ? 'Hide Comments' : 'Show Comments'}
              </button>
            </div>
            
            {showComments && (
              <div className="space-y-6">
                <CommentForm 
                  onCommentAdded={handleCommentAdded}
                  onClearComments={handleClearComments}
                  commentCount={comments.length}
                />
                
                {comments.length > 0 && (
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{comment.name}</span>
                          <span className="text-sm text-gray-500">
                            {formatDate(comment.date)}
                          </span>
                        </div>
                        <p className="text-gray-700">{comment.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
} 