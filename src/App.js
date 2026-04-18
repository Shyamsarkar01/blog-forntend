import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreatePost from './pages/CreatePost';
import PostDetails from './pages/PostDetails';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, setUser } = useAuth();

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">Blog Platform</Link>
        <div>
          {user ? (
            <>
              <Link to="/create">Create Post</Link>
              <button onClick={() => setUser(null)} className="link-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/post/:id" element={<PostDetails />} />
        </Routes>
      </div>
    </>
  );
}