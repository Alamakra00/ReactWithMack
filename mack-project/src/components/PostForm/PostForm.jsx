import { UserIcon } from '../Icons/Icons';
import './PostForm.css';
import { useState } from 'react';

function PostForm({ onCreate }) {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  async function handleSubmit(e) {
    e.preventDefault();
    await onCreate({ title: title, text: text });
    setTitle('');
    setText('');
  }
  return (
    <section className="panel post-form">
      <h2 className="panel__title post-form__title">Написать пост</h2>

      <form className="post-form__card" onSubmit={handleSubmit}>
        <UserIcon />

        <div className="post-form__fields">
          <label className="post-form__field">
            <span>Заголовок</span>
            <input
              type="text"
              placeholder="Заголовок"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label className="post-form__field">
            <span>Текст поста</span>
            <textarea
              rows="3"
              value={text}
              placeholder="Введите текст..."
              onChange={(e) => setText(e.target.value)}
            />
          </label>
        </div>

        <button type="submit" className="btn post-form__submit">
          Публикация
        </button>
      </form>
    </section>
  );
}

export default PostForm;
