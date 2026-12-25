import { useState } from "react";

const MAX_CONTENT_LENGTH = 250;

function sanitizeText(rawText) {
  return rawText
    .replace(/<[^>]*>/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function validateForm(cleanAuthor, cleanContent) {
  const nextErrors = {};

  if (!cleanAuthor) {
    nextErrors.author = "Vui lòng nhập tên tác giả.";
  } else if (cleanAuthor.length < 2) {
    nextErrors.author = "Tên tác giả phải có ít nhất 2 ký tự.";
  }

  if (!cleanContent) {
    nextErrors.content = "Nội dung bài viết không được để trống.";
  } else if (cleanContent.length < 5) {
    nextErrors.content = "Nội dung bài viết cần tối thiểu 5 ký tự.";
  } else if (cleanContent.length > MAX_CONTENT_LENGTH) {
    nextErrors.content = `Nội dung không được vượt quá ${MAX_CONTENT_LENGTH} ký tự.`;
  }

  return nextErrors;
}

function CreatePostForm({ onAddPost, sending }) {
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState("React");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanAuthor = sanitizeText(author);
    const cleanContent = sanitizeText(content);
    const validationErrors = validateForm(cleanAuthor, cleanContent);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const added = await onAddPost({ author: cleanAuthor, topic, content: cleanContent });
    if (!added) return;

    setAuthor("");
    setTopic("React");
    setContent("");
    setErrors({});
  }

  return (
    <section id="create-post-form" className="post-form-card" aria-labelledby="create-post-title">
      <h2 id="create-post-title">Tạo bài viết mới</h2>
      <form onSubmit={handleSubmit} className="post-form" noValidate>
        <div className="form-group">
          <label htmlFor="author">Tên tác giả</label>
          <input
            id="author"
            type="text"
            placeholder="Nhập họ tên của bạn..."
            value={author}
            onChange={(event) => {
              setAuthor(event.target.value);
              if (errors.author) {
                setErrors((previous) => ({ ...previous, author: "" }));
              }
            }}
            aria-invalid={Boolean(errors.author)}
            aria-describedby={errors.author ? "author-error" : undefined}
          />
          {errors.author && (
            <small id="author-error" className="error-text">{errors.author}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="topic">Chủ đề</label>
          <select
            id="topic"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            <option value="Học tập">Học tập</option>
            <option value="Công nghệ">Công nghệ</option>
            <option value="Chia sẻ">Chia sẻ</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="content">
            Nội dung bài viết ({content.length}/{MAX_CONTENT_LENGTH})
          </label>
          <textarea
            id="content"
            rows="3"
            placeholder="Bạn đang nghĩ gì về buổi học hôm nay?"
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
              if (errors.content) {
                setErrors((previous) => ({ ...previous, content: "" }));
              }
            }}
            aria-invalid={Boolean(errors.content)}
            aria-describedby={errors.content ? "content-error" : undefined}
          />
          {errors.content && (
            <small id="content-error" className="error-text">{errors.content}</small>
          )}
        </div>

        <button type="submit" className="submit-post-btn" disabled={sending}>
          {sending ? "Đang gửi..." : "Đăng bài"}
        </button>
      </form>
    </section>
  );
}

export default CreatePostForm;
