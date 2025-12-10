import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  fetchPostsPage,
  fetchUsers,
  fetchAllComments,
  fetchPostDetails
} from "../lib/api";
import { makeTransformers } from "../lib/transformers";
import PostCard from "./PostCard";
import Pagination from "./Pagination";
import SearchBar from "./SearchBar";
import PostDetailModal from "./PostDetail";

const PAGE_LIMIT = 10;

export default function Feed() {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [totalPages, setTotalPages] = useState(null);
  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("full");

  const [activeTransformers, setActiveTransformers] = useState([]);

  const [selectedPost, setSelectedPost] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    fetchUsers().then(setUsers);
    fetchAllComments().then(setComments);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchPostsPage(page, PAGE_LIMIT)
      .then(({ data, total }) => {
        setPosts(data);
        setTotalPages(Math.ceil((total || 100) / PAGE_LIMIT));
      })
      .finally(() => setLoading(false));
  }, [page]);

  const commentCountMap = useMemo(() => {
    const map = new Map();
    comments.forEach((c) => {
      map.set(c.postId, (map.get(c.postId) || 0) + 1);
    });
    return map;
  }, [comments]);

  const transformers = useMemo(
    () =>
      makeTransformers({
        users,
        commentCountMap,
        activeTransformers
      }),
    [users, commentCountMap, activeTransformers]
  );

  const filterBySearch = useCallback(
    (arr) => {
      if (!query.trim()) return arr;
      const q = query.toLowerCase();

      return arr.filter((post) => {
        const author = users.find((u) => u.id === post.userId)?.name || "";
        if (mode === "title")
          return post.title.toLowerCase().includes(q);

        if (mode === "full")
          return (
            post.title.toLowerCase().includes(q) ||
            post.body.toLowerCase().includes(q) ||
            author.toLowerCase().includes(q)
          );

        if (mode === "fuzzy") {
          const target = [post.title, post.body, author];
          return target.some((t) => {
            const distance = levenshtein(t.toLowerCase(), q);
            const ratio = distance / Math.max(t.length, q.length, 1);
            return ratio < 0.4;
          });
        }

        return false;
      });
    },
    [query, mode, users]
  );

  function levenshtein(a, b) {
    const m = a.length,
      n = b.length;
    const dp = Array.from({ length: m + 1 }, () =>
      Array(n + 1).fill(0)
    );

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );

    return dp[m][n];
  }

  const processedFeed = useMemo(() => {
    let arr = filterBySearch(posts);
    transformers.forEach((t) => (arr = t(arr)));
    return arr;
  }, [posts, filterBySearch, transformers]);

  function toggleTransformer(key) {
    setActiveTransformers((prev) =>
      prev.includes(key)
        ? prev.filter((x) => x !== key)
        : [...prev, key]
    );
  }

  async function openPostDetail(post) {
    setDetailLoading(true);
    const details = await fetchPostDetails(post.id);
    setSelectedPost(details);
    setDetailLoading(false);
  }

  return (
    <div>
      <div className="controls">
        <SearchBar
          query={query}
          setQuery={setQuery}
          mode={mode}
          setMode={setMode}
        />

        <div className="transformers">
          <h4>Feed Transformers</h4>
          <div className="tx-list">
            <label>
              <input
                type="checkbox"
                checked={activeTransformers.includes("highlightLong")}
                onChange={() => toggleTransformer("highlightLong")}
              />
              Highlight long posts
            </label>

            <label>
              <input
                type="checkbox"
                checked={activeTransformers.includes("hideByUser")}
                onChange={() => toggleTransformer("hideByUser")}
              />
              Hide posts by user 1
            </label>

            <label>
              <input
                type="checkbox"
                checked={activeTransformers.includes("groupByUser")}
                onChange={() => toggleTransformer("groupByUser")}
              />
              Group by user
            </label>

            <label>
              <input
                type="checkbox"
                checked={activeTransformers.includes("sortByComments")}
                onChange={() => toggleTransformer("sortByComments")}
              />
              Sort by comment count
            </label>
          </div>
        </div>
      </div>

      {loading && <div className="state">Loading…</div>}

      <div className="feed">
        {processedFeed.map((item) => (
          <PostCard
            key={item.__separator ? "sep-" + item.userId : item.id}
            item={item}
            users={users}
            commentCountMap={commentCountMap}
            onOpen={() => openPostDetail(item)}
          />
        ))}
      </div>

      <Pagination
        page={page}
        setPage={setPage}
        totalPages={totalPages}
      />

      {selectedPost && (
        <PostDetailModal
          open
          loading={detailLoading}
          details={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  );
}
