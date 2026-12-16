import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="page">
        <div className="toolbar">
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowFeed(prev => !prev)}
            aria-expanded={showFeed}
            aria-controls="feed"
          >
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>
        {showFeed ? (
          <NewsFeed posts={posts} onLike={handleLike} />
        ) : (
          <p className="empty">Bảng tin đang ẩn. Chọn “Hiện bảng tin” để xem lại các bài viết.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
export default App;
