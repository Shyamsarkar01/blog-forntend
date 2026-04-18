import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/posts')
      .then((res) => setPosts(res.data))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h1>All Blog Posts</h1>
      {posts.map((post) => (
        <div className="card" key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content.slice(0, 120)}...</p>
          <small>By {post.author?.name}</small>
          <br />
          <Link to={`/post/${post._id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}