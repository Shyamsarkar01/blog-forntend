import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '' });
  const { user } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/posts', form, {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    navigate('/');
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <h1>Create Post</h1>
      <input
        placeholder="Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Content"
        rows="8"
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      ></textarea>
      <button>Create</button>
    </form>
  );
}