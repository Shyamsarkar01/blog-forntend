import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PostDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/posts/${id}`).then((res) => setPost(res.data));
    axios.get(`http://localhost:5000/api/comments/${id}`).then((res) => setComments(res.data));
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!user) return;

    const { data } = await axios.post(
      'http://localhost:5000/api/comments',
      { text, post: id },
      { headers: { Authorization: `Bearer ${user.token}` } }
    );

    setComments([data, ...comments]);
    setText('');
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="card">
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <small>Author: {post.author?.name}</small>

      <hr />
      <h3>Comments</h3>

      {user && (
        <form onSubmit={addComment} className="comment-box">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment"
          ></textarea>
          <button>Add Comment</button>
        </form>
      )}

      {comments.map((comment) => (
        <div key={comment._id} className="comment">
          <strong>{comment.user?.name}</strong>
          <p>{comment.text}</p>
        </div>
      ))}
    </div>
  );
}