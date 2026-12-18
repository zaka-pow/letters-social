import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleAddPost(newPostData) {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formattedTime,
      content: newPostData.content,
      likes: 0,
    };

    setPosts((previous) => [newPost, ...previous]);
  }

  function handleLike(id) {
    setPosts((previous) => previous.map((post) =>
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
        <CreatePostForm onAddPost={handleAddPost} />
        <div className="toolbar">
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowFeed((previous) => !previous)}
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
