import { UserIcon } from '../Icons/Icons'
import './PostForm.css'

function PostForm() {
  return (
    <section className="panel post-form">
      <h2 className="panel__title post-form__title">Написать пост</h2>

      <form className="post-form__card" onSubmit={(e) => e.preventDefault()}>
        <UserIcon />

        <div className="post-form__fields">
          <label className="post-form__field">
            <span>Заголовок</span>
            <input type="text" placeholder="Заголовок" />
          </label>

          <label className="post-form__field">
            <span>Текст поста</span>
            <textarea rows="3" placeholder="Введите текст..." />
          </label>
        </div>

        <button type="submit" className="btn post-form__submit">
          Публикация
        </button>
      </form>
    </section>
  )
}

export default PostForm
