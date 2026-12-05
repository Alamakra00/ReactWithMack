import { UserIcon } from '../Icons/Icons'
import './PostItem.css'

function PostItem({ id, title, body }) {
  return (
    <article className="post">
      <div className="post__user">
        <UserIcon />
        <span>User logo</span>
      </div>

      <div className="post__content">
        <h3 className="post__title">{title}</h3>
        <p className="post__body">{body}</p>
      </div>

      <div className="post__side">
        <span className="post__id">id {id}</span>
        <button type="button" className="btn">
          Удалить
        </button>
      </div>
    </article>
  )
}

export default PostItem
