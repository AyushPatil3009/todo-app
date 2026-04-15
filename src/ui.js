// src/ui.js

// Grab the containers from the DOM
const postsContainer = document.getElementById('posts-container');
const alertContainer = document.getElementById('alert-container');

// Function 1: Render an array of posts
export function renderPosts(posts) {
    // Clear the loading spinner or old content
    postsContainer.innerHTML = '';

    // Loop through the posts and generate HTML for each
    const postsHTML = posts.map(post => `
        <div class="col-md-6 mb-4" id="post-${post.id}">
            <div class="card custom-card post-card shadow-sm h-100">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-secondary">Post ID: ${post.id}</span>
                        <div>
                            <button class="btn btn-sm btn-outline-warning me-1" data-action="edit" data-id="${post.id}">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${post.id}">Delete</button>
                        </div>
                    </div>
                    <h5 class="card-title text-capitalize fw-bold post-title-text">${post.title}</h5>
                    <p class="card-text post-body-text">${post.body}</p>
                </div>
            </div>
        </div>
    `).join(''); // Join the array into a single HTML string

    // Inject into the DOM
    postsContainer.innerHTML = postsHTML;
}

// Function 2: Add a single new post to the TOP of the list
export function renderSinglePost(post) {
    const singlePostHTML = `
        <div class="col-md-6 mb-4" id="post-${post.id}">
            <div class="card custom-card post-card shadow-sm h-100 border-primary">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="badge bg-success">New! ID: ${post.id}</span>
                        <div>
                            <button class="btn btn-sm btn-outline-warning me-1" data-action="edit" data-id="${post.id}">Edit</button>
                            <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${post.id}">Delete</button>
                        </div>
                    </div>
                    <h5 class="card-title text-capitalize fw-bold post-title-text">${post.title}</h5>
                    <p class="card-text post-body-text">${post.body}</p>
                </div>
            </div>
        </div>
    `;

    // Insert the new post right at the beginning of the container
    postsContainer.insertAdjacentHTML('afterbegin', singlePostHTML);
}

// Function 3: Show temporary success/error messages
export function showAlert(message, type = 'success') {
    const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-sm" role="alert">
            <strong>${type === 'success' ? 'Success!' : 'Error!'}</strong> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHTML;

    // Auto-remove the alert after 3 seconds
    setTimeout(() => {
        alertContainer.innerHTML = '';
    }, 3000);
}