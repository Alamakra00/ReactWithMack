import { UserIcon } from '../Icons/Icons';
import './PostItem.css';

function PostItem({ id, title, text, image, onDelete }) {
  return (
    <article className="post">
      <div className="post__user">
        <UserIcon />
        <span>User logo</span>
      </div>

      {/* У старых постов фото нет — тогда просто ничего не рисуем */}
      {image && <img className="post__image" src={image} alt={title} loading="lazy" />}

      <div className="post__content">
        <h3 className="post__title">{title}</h3>
        <p className="post__body">{text}</p>
      </div>

      <div className="post__side">
        <span className="post__id">id {id}</span>
        <button type="button" className="btn" onClick={() => onDelete(id)}>
          Удалить
        </button>
      </div>
    </article>
  );
}

export default PostItem;
