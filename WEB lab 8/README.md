# Lab 8 – Node.js Backend
## Mini-Twitter REST API

A RESTful API built using **Node.js and Express.js** for a simplified Mini-Twitter application. The backend supports creating, retrieving, updating, and deleting posts, as well as adding and retrieving comments associated with posts.

---

## 1. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **JavaScript** – Server-side implementation.
- **Fetch API** – Frontend HTTP communication.
- **JSON** – Data exchange format.

## 2. Project Structure

```text
WEB-Lab-8/
├── server.js          # Express backend and REST API routes
├── api.js             # Frontend API layer using fetch()
├── package.json       # Project dependencies and scripts
├── package-lock.json  # Dependency lock file
├── node_modules/      # Installed dependencies (not committed)
└── README.md          # Project documentation
```

## 3. Installation and Setup

### Prerequisites

- Node.js installed.
- npm (Node Package Manager).
- Visual Studio Code or another code editor.

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd WEB-Lab-8
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start the Backend Server

```bash
npm start
```

For Windows PowerShell environments where script execution is restricted:

```powershell
npm.cmd start
```

The server runs at:

```text
http://localhost:3000
```

Expected terminal output:

```text
Server running on http://localhost:3000
```

---

## 4. Backend Implementation

### Middleware

The backend uses two main middleware configurations.

**Express JSON Middleware**

```javascript
app.use(express.json());
```

Parses incoming JSON request bodies and makes the data available through `req.body`.

**CORS Middleware**

Allows requests from different origins, such as a frontend running on `localhost:5173`, to communicate with the backend on port `3000`.

It supports GET, POST, PUT, DELETE, and OPTIONS methods.

### Data Storage

The application uses two in-memory arrays.

**Posts**

```javascript
let posts = [];
```

Each post contains:

- `id`: Unique post identifier.
- `name`: Post author's name.
- `content`: Post content.

**Comments**

```javascript
let comments = [];
```

Each comment contains:

- `id`: Unique comment identifier.
- `postId`: ID of the associated post.
- `comment`: Comment content.

The application uses counters to generate unique IDs.

**Note:** Data is stored in memory and is lost whenever the server restarts. No database is used.

---

## 5. API Documentation

Base URL:

```text
http://localhost:3000
```

### 5.1 Posts Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/posts` | Retrieve all posts |
| GET | `/posts/:id` | Retrieve a specific post |
| POST | `/posts` | Create a new post |
| PUT | `/posts/:id` | Update an existing post |
| DELETE | `/posts/:id` | Delete a post |

### A. Retrieve All Posts

**Request:**

```http
GET /posts
```

**Example Response (200 OK):**

```json
[
  {
    "id": 1,
    "name": "Mina",
    "content": "My first post"
  }
]
```

### B. Retrieve a Specific Post

**Request:**

```http
GET /posts/1
```

**Example Response (200 OK):**

```json
{
  "id": 1,
  "name": "Mina",
  "content": "My first post"
}
```

### C. Create a New Post

**Request:**

```http
POST /posts
```

**Request Body:**

```json
{
  "name": "Mina",
  "content": "My first post"
}
```

**Example Response (201 Created):**

```json
{
  "id": 1,
  "name": "Mina",
  "content": "My first post"
}
```

The API also accepts `title` as an alternative to `name`.

### D. Update an Existing Post

**Request:**

```http
PUT /posts/1
```

**Request Body:**

```json
{
  "name": "Mina Updated",
  "content": "My updated post"
}
```

**Example Response (200 OK):**

```json
{
  "id": 1,
  "name": "Mina Updated",
  "content": "My updated post"
}
```

The implementation supports partial updates: either `name` or `content` can be updated independently.

### E. Delete a Post

**Request:**

```http
DELETE /posts/1
```

**Response:**

```text
204 No Content
```

Deleting a post also removes all comments associated with that post.

---

## 5.2 Comments Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/posts/:id/comments` | Retrieve comments for a post |
| POST | `/posts/:id/comments` | Add a comment to a post |

### A. Add a Comment

**Request:**

```http
POST /posts/1/comments
```

**Request Body:**

```json
{
  "comment": "Great post!"
}
```

**Example Response (201 Created):**

```json
{
  "id": 1,
  "postId": 1,
  "comment": "Great post!"
}
```

### B. Retrieve Comments

**Request:**

```http
GET /posts/1/comments
```

**Example Response (200 OK):**

```json
[
  {
    "id": 1,
    "postId": 1,
    "comment": "Great post!"
  }
]
```

---

## 6. Error Handling and HTTP Status Codes

The backend handles invalid requests and missing resources.

| Status Code | Description | Example |
|---|---|---|
| 200 | OK | Successful GET or PUT |
| 201 | Created | Successfully created a post or comment |
| 204 | No Content | Successfully deleted a post |
| 400 | Bad Request | Missing required fields |
| 404 | Not Found | Requested post does not exist |

**Example – Missing Post:**

```json
{
  "error": "Post not found"
}
```

**Example – Missing Post Fields:**

```json
{
  "error": "name and content are required"
}
```

**Example – Missing Comment:**

```json
{
  "error": "comment is required"
}
```

---

## 7. Frontend API Integration

The project includes `api.js`, which provides asynchronous functions for communicating with the Express backend using the Fetch API.

Implemented functions:

| Function | Purpose |
|---|---|
| `createNewPost()` | Sends a POST request to create a post |
| `getAllPosts()` | Retrieves all posts |
| `getPostDetails()` | Retrieves a post and its comments concurrently |
| `createNewComment()` | Adds a comment to a specific post |

The implementation uses:

- `async/await` for asynchronous operations.
- `fetch()` for HTTP requests.
- `Promise.all()` to execute independent requests concurrently.
- `ensureOk()` to check HTTP response status codes.

---

## 8. Testing

The API can be tested using:

- Web browser for GET requests.
- PowerShell using `Invoke-RestMethod`.
- Postman or another REST API testing tool.

Example PowerShell request:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/posts" -Method Get
```

Example POST request:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/posts" -Method Post -ContentType "application/json" -Body '{"name":"Mina","content":"My first post"}'
```

---

## 9. Conclusion

This project demonstrates the implementation of a RESTful backend using Node.js and Express.js.

It covers HTTP methods, REST API routing, middleware configuration, JSON request handling, asynchronous frontend communication, basic validation, and relationships between posts and comments.

The application provides the essential backend functionality of a simplified Mini-Twitter system.

---

**Lab:** Lab 8 – Node.js Backend  
**Project:** Mini-Twitter REST API  
**Backend Port:** 3000
