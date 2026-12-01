// Frontend API layer (async/await + fetch).
// Works with a Postman mock server or the Express backend on port 3000.
const BASE_URL = "http://localhost:3000";

// Shared helpers -----------------------------------------------------------

const jsonPost = (body) => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

const ensureOk = (res, what) => {
  if (!res.ok) {
    throw new Error(`Failed to ${what} (status ${res.status})`);
  }
  return res;
};

// Create ------------------------------------------------------------------

// newCommentData: { comment: '...' }
export const createNewComment = async (postId, newCommentData) => {
  try {
    const res = await fetch(`${BASE_URL}/posts/${postId}/comments`, jsonPost(newCommentData));
    ensureOk(res, `create comment on post ${postId}`);
  } catch (err) {
    console.error("createNewComment error:", err);
  }
};

// newPostData: { name: '...', content: '...' }
export const createNewPost = async (newPostData) => {
  try {
    const res = await fetch(`${BASE_URL}/posts`, jsonPost(newPostData));
    ensureOk(res, "create post");
  } catch (err) {
    console.error("createNewPost error:", err);
  }
};

// Read --------------------------------------------------------------------

export const getPostDetails = async (postId) => {
  try {
    // The two requests are independent, so run them in parallel.
    const [postRes, commentsRes] = await Promise.all([
      fetch(`${BASE_URL}/posts/${postId}`),
      fetch(`${BASE_URL}/posts/${postId}/comments`),
    ]);

    ensureOk(postRes, `fetch post ${postId}`);
    ensureOk(commentsRes, `fetch comments for post ${postId}`);

    const [post, comments] = await Promise.all([postRes.json(), commentsRes.json()]);
    return { post, comments };
  } catch (err) {
    console.error("getPostDetails error:", err);
    return { post: null, comments: [] };
  }
};

export const getAllPosts = async () => {
  try {
    const res = await fetch(`${BASE_URL}/posts`);
    ensureOk(res, "fetch posts");
    return await res.json();
  } catch (err) {
    console.error("getAllPosts error:", err);
    return [];
  }
};
