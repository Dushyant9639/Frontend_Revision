import React from "react";

export default function PostCard({
  item,
  users,
  commentCountMap,
  onOpen
}) {
  if (item.__separator) {
    return (
      <div className="separator">Author: {item.authorName}</div>
    );
  }

  const author = users.find((u) => u.id === item.userId);
  const comments = commentCountMap.get(item.id) || 0;

  return (
    <article
      className={`post-card ${item.__highlight ? "highlight" : ""}`}
      onClick={onOpen}
    >
      <h3 className="post-title">{item.title}</h3>
      <p className="post-body">
        {item.body.slice(0, 200)}
        {item.body.length > 200 ? "…" : ""}
      </p>

      <div className="meta">
        <span>{author ? author.name : "Unknown"}</span>
        <span>{comments} comments</span>
      </div>
    </article>
  );
}
