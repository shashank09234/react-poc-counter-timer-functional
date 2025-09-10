import React, { useState, useEffect, useCallback, useMemo, useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const PostsModule = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const theme = useContext(ThemeContext);
  const POSTS_PER_PAGE = 5;

  // Fetch API data
  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!res.ok) throw new Error("Failed to fetch posts!");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Optimized search handler using useCallback
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
    setPage(1); // reset to first page when search changes
  }, []);

  // Optimized filtered data using useMemo
  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  // Pagination logic
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto", background: theme === "dark" ? "#333" : "#eee",
        color: theme === "dark" ? "#fff" : "#000", }}>
      <h2>Posts Module</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={handleSearch}
        style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
      />

      {/* Refresh */}
      <button onClick={fetchPosts} style={{ marginBottom: "10px" }}>
        Refresh
      </button>

      {/* Loading, Error, Success */}
      {loading && <p>Loading posts...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && paginatedPosts.length === 0 && (
        <p>No posts found.</p>
      )}

      {/* Posts List */}
      {!loading &&
        !error &&
        paginatedPosts.map((post) => (
          <div
            key={post.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "8px",
              borderRadius: "6px",
            }}
          >
            <h4>
              {post.id}. {post.title}
            </h4>
            <p>{post.body}</p>
          </div>
        ))}

      {/* Pagination */}
      {!loading && !error && filteredPosts.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <button
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Prev
          </button>
          <span style={{ margin: "0 10px" }}>
            Page {page} of {Math.ceil(filteredPosts.length / POSTS_PER_PAGE)}
          </span>
          <button
            disabled={page === Math.ceil(filteredPosts.length / POSTS_PER_PAGE)}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PostsModule;
