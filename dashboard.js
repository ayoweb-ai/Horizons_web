const form = document.getElementById("blogForm");
const postsGrid = document.getElementById("postsGrid");

function loadPosts() {
  const posts = JSON.parse(localStorage.getItem("bacyPosts")) || [];
  postsGrid.innerHTML = "";

  posts.forEach((post, index) => {
    const card = document.createElement("div");
    card.classList.add("post-card");
    card.innerHTML = `
      ${post.image ? `<img src="${post.image}" alt="Post Image">` : ""}
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <div class="card-actions">
        <button onclick="editPost(${index})">Edit</button>
        <button onclick="deletePost(${index})">Delete</button>
      </div>
    `;
    postsGrid.appendChild(card);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const imageFile = document.getElementById("imageUpload").files[0];
  let imageData = "";

  if (imageFile) {
    const reader = new FileReader();
    reader.onload = function(event) {
      imageData = event.target.result;
      savePost(title, content, imageData);
    };
    reader.readAsDataURL(imageFile);
  } else {
    savePost(title, content, imageData);
  }
});

function savePost(title, content, image) {
  const posts = JSON.parse(localStorage.getItem("bacyPosts")) || [];
  posts.unshift({ title, content, image });
  localStorage.setItem("bacyPosts", JSON.stringify(posts));
  loadPosts();
  form.reset();
}

function editPost(index) {
  const posts = JSON.parse(localStorage.getItem("bacyPosts")) || [];
  const post = posts[index];
  document.getElementById("title").value = post.title;
  document.getElementById("content").value = post.content;
  posts.splice(index, 1);
  localStorage.setItem("bacyPosts", JSON.stringify(posts));
  loadPosts();
}

function deletePost(index) {
  const posts = JSON.parse(localStorage.getItem("bacyPosts")) || [];
  posts.splice(index, 1);
  localStorage.setItem("bacyPosts", JSON.stringify(posts));
  loadPosts();
}

loadPosts();
