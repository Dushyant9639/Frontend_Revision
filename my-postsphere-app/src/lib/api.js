const BASE = "https://jsonplaceholder.typicode.com";

// fetch posts with pagination
export async function fetchPostsPage(page = 1, limit = 10) {
  const res = await fetch(`${BASE}/posts?_page=${page}&_limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = await res.json();
  const total = res.headers.get("x-total-count")
    ? Number(res.headers.get("x-total-count"))
    : null;

  return { data, total };
}

// cache users
let _usersCache = null;
export async function fetchUsers() {
  if (_usersCache) return _usersCache;
  const res = await fetch(`${BASE}/users`);
  if (!res.ok) throw new Error("Failed to load users");
  _usersCache = await res.json();
  return _usersCache;
}

// cache comments
let _commentsCache = null;
export async function fetchAllComments() {
  if (_commentsCache) return _commentsCache;
  const res = await fetch(`${BASE}/comments`);
  if (!res.ok) throw new Error("Failed to load comments");
  _commentsCache = await res.json();
  return _commentsCache;
}

// fetch post + author + comments (parallel)
export async function fetchPostDetails(postId) {
  const postRes = await fetch(`${BASE}/posts/${postId}`);
  if (!postRes.ok) throw new Error("Failed to load post");
  const post = await postRes.json();

  const [userRes, commentsRes] = await Promise.all([
    fetch(`${BASE}/users/${post.userId}`),
    fetch(`${BASE}/comments?postId=${postId}`)
  ]);

  if (!userRes.ok || !commentsRes.ok)
    throw new Error("Failed to load post details");

  const [user, comments] = await Promise.all([
    userRes.json(),
    commentsRes.json()
  ]);

  return { post, user, comments };
}
