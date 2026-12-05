import './index.css'
import Header from './components/Header/Header'
import PostList from './components/PostList/PostList'
import PostForm from './components/PostForm/PostForm'
import './App.css'

function App() {
  return (
    <>
      <Header />
      <main className="main">
        <div className="container main__grid">
          <PostList />
          <PostForm />
        </div>
      </main>
    </>
  )
}

export default App
