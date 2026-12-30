import { useState } from "react";

const MAX_CONTENT_LENGTH = 250;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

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

function CreatePostForm({ onAddPost, sending, location, onRemoveLocation }) {
  const [author, setAuthor] = useState("");
  const [topic, setTopic] = useState("Học tập");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [imageError, setImageError] = useState("");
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

    const added = await onAddPost({
      author: cleanAuthor,
      topic,
      content: cleanContent,
      image,
    });
    if (!added) return;

    setAuthor("");
    setTopic("Học tập");
    setContent("");
    setImage("");
    setImageError("");
    setErrors({});
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    setImageError("");
    setImage("");
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Vui lòng chọn một tệp hình ảnh.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError("Ảnh không được vượt quá 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.onerror = () => setImageError("Không thể đọc ảnh đã chọn. Vui lòng thử lại.");
    reader.readAsDataURL(file);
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

        <div className="form-group">
          <label htmlFor="post-image">Ảnh bài viết (không bắt buộc)</label>
          <input
            id="post-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            aria-describedby={imageError ? "image-error" : "image-help"}
          />
          <small id={imageError ? "image-error" : "image-help"} className={imageError ? "error-text" : "form-help"}>
            {imageError || "Chọn ảnh tối đa 5 MB."}
          </small>
          {image && (
            <img className="post-image-preview" src={image} alt="Xem trước ảnh bài viết" />
          )}
        </div>
        {location && (
          <div className="attached-location">
            <span>📍 Đã đính kèm vị trí: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}</span>
            <button type="button" className="clear-filters-btn" onClick={onRemoveLocation}>
              Bỏ vị trí
            </button>
          </div>
        )}
        <button type="submit" className="submit-post-btn" disabled={sending}>
          {sending ? "Đang gửi..." : "Đăng bài"}
        </button>
      </form>
    </section>
  );
}

export default CreatePostForm;
