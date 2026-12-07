import './index.css';
import Header from './components/Header/Header';
import PostList from './components/PostList/PostList';
import PostForm from './components/PostForm/PostForm';
import './App.css';
import { getPosts } from './api/posts';
import { useEffect, useState } from 'react';

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts().then((data) => setPosts(data));
  }, []);
  return (
    <>
      <Header />
      <main className="main">
        <div className="container main__grid">
          <PostList posts={posts} />
          <PostForm />
        </div>
      </main>
    </>
  );
}

export default App;
