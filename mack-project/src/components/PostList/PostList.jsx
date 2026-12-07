import PostItem from '../PostItem/PostItem';
import './PostList.css';

function PostList({ posts }) {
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
  );
}

export default PostList;
