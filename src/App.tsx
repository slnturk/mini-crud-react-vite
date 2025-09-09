import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UsersPage from './pages/Users';
import PostsPage from './pages/Posts';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/posts" element={<PostsPage />} />
    </Routes>
  );
}

