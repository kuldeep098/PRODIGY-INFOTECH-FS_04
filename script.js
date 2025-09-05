let posts = JSON.parse(localStorage.getItem("posts")) || [];

const postForm = document.getElementById("postForm");
const feed = document.getElementById("feed");

// Create Post
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const content = document.getElementById("content").value;
  const image = document.getElementById("image").value;

  const post = {
    id: Date.now(),
    username,
    content,
    image,
    likes: 0,
    comments: []
  };

  posts.unshift(post);
  localStorage.setItem("posts", JSON.stringify(posts));

  postForm.reset();
  renderPosts();
});

// Render Posts
function renderPosts() {
  feed.innerHTML = "";

  posts.forEach((post) => {
    const div = document.createElement("div");
    div.classList.add("post");

    div.innerHTML = `
      <h3>${post.username}</h3>
      <p>${post.content}</p>
      ${post.image ? `<img src="${post.image}" alt="Post Image">` : ""}
      <div class="actions">
        <button class="like-btn" onclick="likePost(${post.id})">❤️ ${post.likes}</button>
        <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
      </div>
      <div class="comments">
        <h4>Comments:</h4>
        <ul id="comments-${post.id}">
          ${post.comments.map(c => `<li>${c}</li>`).join("")}
        </ul>
        <input type="text" id="comment-input-${post.id}" placeholder="Add a comment...">
        <button onclick="addComment(${post.id})">Comment</button>
      </div>
    `;

    feed.appendChild(div);
  });
}

// Like Post
function likePost(id) {
  const post = posts.find(p => p.id === id);
  post.likes++;
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

// Delete Post
function deletePost(id) {
  posts = posts.filter(p => p.id !== id);
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
}

// Add Comment
function addComment(id) {
  const input = document.getElementById(`comment-input-${id}`);
  const comment = input.value;

  if (comment.trim() !== "") {
    const post = posts.find(p => p.id === id);
    post.comments.push(comment);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
  }
}

// Init
renderPosts();
