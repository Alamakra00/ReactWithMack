import PostItem from '../PostItem/PostItem'
import './PostList.css'

const posts = [
  { id: 1, title: 'Заголовок', body: 'текст поста' },
  { id: 2, title: 'Заголовок', body: 'текст поста' },
  { id: 3, title: 'Заголовок', body: 'текст поста' },
]

function PostList() {
  return (
    <section className="panel post-list">
      <h2 className="panel__title">Список постов</h2>

      <div className="post-list__items">
        {posts.map((post) => (
          <PostItem key={post.id} {...post} />
        ))}
      </div>

      <div className="post-list__footer">
        <button type="button" className="btn btn--rounded">
          Далее
        </button>
      </div>
    </section>
  )
}

export default PostList
