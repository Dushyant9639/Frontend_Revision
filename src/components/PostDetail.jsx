import React from "react";

export default function PostDetailModal({
  open,
  loading,
  details,
  onClose
}) {
  if (!open) return null;

  const { post, user, comments } = details;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose}>
          ×
        </button>

        {loading && <p>Loading…</p>}

        {!loading && post && (
          <>
            <h2>{post.title}</h2>

            <p className="byline">
              By <strong>{user?.name}</strong> — {user?.email}
            </p>

            <p className="full-body">{post.body}</p>

            <h4>Comments ({comments.length})</h4>

            <ul className="comments">
              {comments.map((c) => (
                <li key={c.id}>
                  <strong>{c.name}</strong> ({c.email})
                  <div>{c.body}</div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
