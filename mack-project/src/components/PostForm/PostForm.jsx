import { ClipIcon, CloseIcon } from '../Icons/Icons';
import { compressImage } from '../../utils/compressImage';
import './PostForm.css';
import { useState } from 'react';

function PostForm({ onCreate }) {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [image, setImage] = useState(''); // сжатое фото в виде строки или ''
  const [isCompressing, setIsCompressing] = useState(false);
  const [imageError, setImageError] = useState('');

  async function handleFileChange(e) {
    const file = e.target.files[0];
    // Сбрасываем инпут, чтобы можно было выбрать тот же файл ещё раз
    e.target.value = '';
    if (!file) return;

    setImageError('');
    setIsCompressing(true);
    try {
      const compressed = await compressImage(file);
      setImage(compressed);
    } catch (err) {
      setImageError(err.message);
    } finally {
      setIsCompressing(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await onCreate({ title: title, text: text, image: image });
    setTitle('');
    setText('');
    setImage('');
  }

  return (
    <section className="panel post-form">
      <h2 className="panel__title post-form__title">Написать пост</h2>

      <form className="post-form__card" onSubmit={handleSubmit}>
        <label className="post-form__attach" title="Прикрепить фото">
          <ClipIcon />
          <input
            type="file"
            accept="image/*"
            className="visually-hidden"
            onChange={handleFileChange}
          />
        </label>

        <div className="post-form__fields">
          {image && (
            <div className="post-form__preview">
              <img src={image} alt="Превью фото" />
              <button
                type="button"
                className="post-form__remove"
                onClick={() => setImage('')}
                aria-label="Убрать фото"
              >
                <CloseIcon />
              </button>
            </div>
          )}
          {isCompressing && <p className="post-form__hint">Сжимаем фото…</p>}
          {imageError && <p className="post-form__error">{imageError}</p>}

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

        <button
          type="submit"
          className="btn post-form__submit"
          disabled={isCompressing}
        >
          Публикация
        </button>
      </form>
    </section>
  );
}

export default PostForm;
