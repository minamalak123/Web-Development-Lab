import React from "react";
import { useState } from "react";

const startingComments = [
  { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5, liked: false },
  { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2, liked: false },
  { id: 3, name: "Ali", text: "Can we do a lab on useState next week?", likes: 7, liked: false },
  { id: 4, name: "You", text: "Thanks for the lab, this was fun!", likes: 0, liked: false }
];

function App() {
  const [comments, setComments] = useState(startingComments);
  const [newComment, setNewComment] = useState("");

  function addComment(event) {
    event.preventDefault();

    if (newComment.trim() === "") {
      return;
    }

    const comment = {
      id: Date.now(),
      name: "You",
      text: newComment.trim(),
      likes: 0,
      liked: false
    };

    setComments([...comments, comment]);
    setNewComment("");
  }

  function toggleLike(id) {
    const updatedComments = comments.map((comment) => {
      if (comment.id === id) {
        return {
          ...comment,
          liked: !comment.liked,
          likes: comment.liked ? comment.likes - 1 : comment.likes + 1
        };
      }

      return comment;
    });

    setComments(updatedComments);
  }

  return (
    <main className="page">
      <header className="heading">
        <p className="eyebrow">COMMUNITY SPACE</p>
        <h1>Comments</h1>
        <p className="subtitle">Share your thoughts and join the conversation.</p>
      </header>

      <section className="comments-box">
        <div className="comments-header">
          <h2>Comments ({comments.length})</h2>
        </div>

        <form className="comment-form" onSubmit={addComment}>
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            aria-label="Write a comment"
          />
          <button type="submit" disabled={!newComment.trim()}>Post</button>
        </form>

        <div className="comment-list">
          {comments.map((comment) => (
            <article className="comment" key={comment.id}>
              <div className="avatar">{comment.name.charAt(0).toUpperCase()}</div>

              <div className="comment-body">
                <div className="bubble">
                  <strong>{comment.name}</strong>
                  <p>{comment.text}</p>
                </div>

                <button
                  className={comment.liked ? "like-button liked" : "like-button"}
                  onClick={() => toggleLike(comment.id)}
                  aria-pressed={comment.liked}
                  aria-label={comment.liked ? "Unlike comment" : "Like comment"}
                >
                  ♥ <span>{comment.likes}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
