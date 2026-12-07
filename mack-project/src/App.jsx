import './index.css';
import Header from './components/Header/Header';
import PostList from './components/PostList/PostList';
import PostForm from './components/PostForm/PostForm';
import './App.css';
import { getPosts, createPost, deletePost } from './api/posts';
import { useEffect, useState } from 'react';

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts().then((data) => setPosts(data));
  }, []);

  async function handleCreate(newPost) {
    const created = await createPost(newPost);
    setPosts([created, ...posts]);
  }

  async function handleDelete(id) {
    await deletePost(id);
    setPosts(posts.filter((post) => post.id !== id));
  }

  return (
    <>
      <Header />
      <main className="main">
        <div className="container main__grid">
          <PostList posts={posts} onDelete={handleDelete} />
          <PostForm onCreate={handleCreate} />
        </div>
      </main>
    </>
  );
}

export default App;
