import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  function addApiPosts(apiPosts) {
    setPosts((current) => {
      const existingIds = new Set(current.map((post) => post.id));
      return [...current, ...apiPosts.filter((post) => !existingIds.has(post.id))];
    });
  }

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialPosts() {
      try {
        setError("");
        addApiPosts(await getPosts(controller.signal));
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError(loadError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadInitialPosts();
    return () => controller.abort();
  }, []);

  async function handleReloadPosts() {
    setRefreshing(true);
    setError("");
    try {
      addApiPosts(await getPosts());
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setRefreshing(false);
    }
  }

  const filteredPosts = posts.filter((post) =>
    (selectedTopic === "Tất cả" || post.topic === selectedTopic)
    && (!likedOnly || post.isLiked)
  );
  const hasActiveFilters = selectedTopic !== "Tất cả" || likedOnly;
  const apiPostCount = posts.filter((post) => post.source === "api").length;
  const localPostCount = posts.length - apiPostCount;

  async function handleAddPost(newPostData) {
    setSending(true);
    setSendError("");
    try {
      await sendPost(newPostData);
    } catch (sendError) {
      setSendError(sendError.message);
      setSending(false);
      return false;
    }

    const now = new Date();
    const formattedTime = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newPost = {
      id: `local-${Date.now()}`,
      author: newPostData.author,
      topic: newPostData.topic,
      time: formattedTime,
      content: newPostData.content,
      likes: 0,
      isLiked: false,
      comments: [],
      source: "local",
    };

    setPosts((previous) => [newPost, ...previous]);
    setShowForm(false);
    setShowFeed(true);
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSending(false);
    return true;
  }

  function handleLike(id) {
    setPosts((previous) => previous.map((post) => {
      if (post.id !== id) return post;

      const isLiked = !post.isLiked;
      return {
        ...post,
        isLiked,
        likes: Math.max(0, post.likes + (isLiked ? 1 : -1)),
      };
    }));
  }

  function clearFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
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
            onClick={() => setShowForm((previous) => !previous)}
            aria-expanded={showForm}
            aria-controls="create-post-form"
          >
            {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          </button>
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
        {showForm && (
          <>
            {sendError && <p className="api-error" role="alert">{sendError}</p>}
            <CreatePostForm
              onAddPost={handleAddPost}
              sending={sending}
            />
          </>
        )}
        {showFeed ? (
          <>
            <section className="api-controls" aria-label="Bài viết từ API">
              <button
                type="button"
                className="toggle-btn"
                onClick={handleReloadPosts}
                disabled={loading || refreshing}
              >
                {refreshing ? "Đang tải lại..." : "Tải lại từ API"}
              </button>
              <span className="api-counts" aria-live="polite">
                Bài API: {apiPostCount} · Bài cục bộ: {localPostCount}
              </span>
            </section>
            {loading && <p className="api-status" role="status">Đang tải bài viết từ API...</p>}
            {refreshing && <p className="api-status" role="status">Đang tải lại bài viết...</p>}
            {error && <p className="api-error" role="alert">{error}. Đang dùng dữ liệu mẫu.</p>}
            <section className="feed-filters" aria-label="Lọc bài viết">
              <div className="filter-controls">
                <label className="topic-filter" htmlFor="topic-filter">
                  Chủ đề
                  <select
                    id="topic-filter"
                    value={selectedTopic}
                    onChange={(event) => setSelectedTopic(event.target.value)}
                  >
                    <option value="Tất cả">Tất cả</option>
                    <option value="Học tập">Học tập</option>
                    <option value="Công nghệ">Công nghệ</option>
                    <option value="Chia sẻ">Chia sẻ</option>
                  </select>
                </label>
                <label className="liked-filter">
                  <input
                    type="checkbox"
                    checked={likedOnly}
                    onChange={(event) => setLikedOnly(event.target.checked)}
                  />
                  Chỉ xem bài đã thích
                </label>
              </div>
              <div className="filter-summary">
                <span aria-live="polite">
                  Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
                </span>
                {hasActiveFilters && (
                  <button type="button" className="clear-filters-btn" onClick={clearFilters}>
                    Xóa bộ lọc
                  </button>
                )}
              </div>
            </section>
            <NewsFeed posts={filteredPosts} onLike={handleLike} />
          </>
        ) : (
          <p className="empty">Bảng tin đang ẩn. Chọn “Hiện bảng tin” để xem lại các bài viết.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
export default App;
