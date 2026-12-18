import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);
  return (
    <section className="feed" id="feed" aria-labelledby="feed-title">
      <h2 id="feed-title">
        Bảng tin <span className="count-note">{posts.length} bài viết</span>
      </h2>
      {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} />)}
    </section>
  );
}
export default NewsFeed;

