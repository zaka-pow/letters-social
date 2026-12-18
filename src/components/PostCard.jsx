function getInitials(name) {
  return name.trim().split(/\s+/).slice(-2).map(word => word[0]).join("").toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  return (
    <article className="post-card">
      <div className="avatar" style={{ "--hue": (post.id * 67 + 200) % 360 }} aria-hidden="true">
        {getInitials(post.author)}
      </div>
      <div className="post-body">
        <div className="post-meta">
          <div className="post-author">
            <strong className="author">{post.author}</strong>
            {post.topic && <span className="topic-badge">{post.topic}</span>}
          </div>
          <time dateTime={post.time}>{post.time}</time>
        </div>
        <p className="post-content">{post.content}</p>
        <div className="post-actions">
          <span className="likes"><strong>{post.likes}</strong> lượt thích</span>
          <button
            type="button"
            className="like-btn"
            onClick={() => onLike(post.id)}
            aria-label={`Thích bài viết của ${post.author}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            Thích
          </button>
        </div>
      </div>
    </article>
  );
}
export default PostCard;
