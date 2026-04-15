// src/app.js
import { getPosts, createPost, getPostById, updatePost, deletePost } from './api.js';
// ... other imports stay the same
import { renderPosts, renderSinglePost, showAlert } from './ui.js';

// DOM Elements
const form = document.getElementById('create-post-form');
const titleInput = document.getElementById('post-title');
const bodyInput = document.getElementById('post-body');

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-id');
const clearSearchBtn = document.getElementById('clear-search');


// --- 1. GET Logic: Runs when the page loads ---
async function loadDashboard() {
    try {
        const posts = await getPosts(); // Get data from API
        renderPosts(posts);             // Send data to UI
    } catch (error) {
        showAlert('Could not load posts from the server.', 'danger');
    }
}

// --- 2. POST Logic: Runs when form is submitted ---
form.addEventListener('submit', async (event) => {
    // Prevent the page from reloading on form submit
    event.preventDefault(); 

    // Create the data object to send
    const newPostData = {
        title: titleInput.value,
        body: bodyInput.value,
        userId: 1, // Required by JSONPlaceholder
    };

    try {
        // Change button text to show loading state
        const submitBtn = form.querySelector('button');
        submitBtn.innerText = 'Publishing...';
        submitBtn.disabled = true;

        // Send data to API
        const createdPost = await createPost(newPostData);

        // Update UI
        renderSinglePost(createdPost);
        showAlert('Your post was published successfully!', 'success');

        // Reset the form
        form.reset();

    } catch (error) {
        showAlert('Failed to publish post. Please try again.', 'danger');
    } finally {
        // Reset button state whether it succeeded or failed
        const submitBtn = form.querySelector('button');
        submitBtn.innerText = 'Publish Post';
        submitBtn.disabled = false;
    }
});


// --- 3. SEARCH Logic: Runs when search form is submitted ---
searchForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 
    const searchId = searchInput.value;

    try {
        // Show a temporary loading state in the UI
        document.getElementById('posts-container').innerHTML = `
            <div class="col-12 text-center text-primary mt-4">
                <div class="spinner-border" role="status"></div>
                <p>Searching for Post ${searchId}...</p>
            </div>
        `;

        // Fetch the specific post
        const post = await getPostById(searchId);

        // DRY Principle: Wrap the single object in an array so our existing function can map over it!
        renderPosts([post]);
        
        showAlert(`Showing result for Post ID: ${searchId}`, 'success');

    } catch (error) {
        // If the ID isn't found, show an error message in the container
        document.getElementById('posts-container').innerHTML = `
            <div class="col-12 text-center text-danger mt-4 border border-danger p-4 rounded bg-white shadow-sm">
                <h5>❌ Post Not Found</h5>
                <p>We couldn't find a post with ID ${searchId}.</p>
            </div>
        `;
        showAlert(`Could not find Post ${searchId}.`, 'danger');
    }
});

// --- 4. CLEAR SEARCH Logic: Resets the board ---
clearSearchBtn.addEventListener('click', () => {
    searchInput.value = ''; // Clear the input field
    loadDashboard();        // Re-fetch the default 6 posts
});



// --- 5. EDIT & DELETE Logic (Event Delegation) ---
const postsContainer = document.getElementById('posts-container');
const editForm = document.getElementById('edit-post-form');

// Initialize the Bootstrap Modal so JS can control it
const editModal = new bootstrap.Modal(document.getElementById('editModal'));

postsContainer.addEventListener('click', async (event) => {
    // Check if the clicked element has a data-action attribute
    const action = event.target.getAttribute('data-action');
    const postId = event.target.getAttribute('data-id');

    if (!action) return; // If they clicked empty space in the card, do nothing

    // Handle DELETE
    if (action === 'delete') {
        // Industry standard: Always ask for confirmation before deleting!
        const isConfirmed = confirm(`Are you sure you want to delete Post ${postId}?`);
        
        if (isConfirmed) {
            try {
                // Change button text to show loading
                event.target.innerText = '...'; 
                await deletePost(postId);
                
                // Remove the card from the UI dynamically
                document.getElementById(`post-${postId}`).remove();
                showAlert(`Post ${postId} deleted.`, 'success');
            } catch (error) {
                showAlert(`Failed to delete Post ${postId}.`, 'danger');
            }
        }
    }

    // 🟡 Handle EDIT (Open Modal)
    if (action === 'edit') {
        // 1. Grab the current text from the card
        const card = document.getElementById(`post-${postId}`);
        const currentTitle = card.querySelector('.post-title-text').innerText;
        const currentBody = card.querySelector('.post-body-text').innerText;

        // 2. Populate the Modal inputs with the current data
        document.getElementById('edit-post-id').value = postId;
        document.getElementById('edit-post-title').value = currentTitle;
        document.getElementById('edit-post-body').value = currentBody;

        // 3. Show the Modal
        editModal.show();
    }
});

// --- 6. SAVE EDIT Logic (When Modal Form is Submitted) ---
editForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const postId = document.getElementById('edit-post-id').value;
    const updatedData = {
        id: postId,
        title: document.getElementById('edit-post-title').value,
        body: document.getElementById('edit-post-body').value,
        userId: 1
    };

    try {
        const submitBtn = editForm.querySelector('button');
        submitBtn.innerText = 'Saving...';

        // Send PUT request to API
        const savedPost = await updatePost(postId, updatedData);

        // Update the UI card with the new text
        const card = document.getElementById(`post-${postId}`);
        card.querySelector('.post-title-text').innerText = savedPost.title;
        card.querySelector('.post-body-text').innerText = savedPost.body;

        // Close Modal and show success
        editModal.hide();
        showAlert(`Post ${postId} updated!`, 'success');
    } catch (error) {
        showAlert(`Failed to update Post ${postId}.`, 'danger');
    } finally {
        editForm.querySelector('button').innerText = 'Save Changes';
    }
});

// Initialize the app
loadDashboard();



// // src/app.js
// import { getPosts, createPost } from './api.js';

// // An IIFE (Immediately Invoked Function Expression) to run our tests on page load
// (async function initApp() {
//     console.log("Initializing App...");

//     // 1. Test the GET Request
//     try {
//         console.log("Fetching posts...");
//         const posts = await getPosts();
//         console.log("✅ Successfully fetched posts:", posts);
//     } catch (error) {
//         console.log(" GET Test Failed.");
//     }

//     // 2. Test the POST Request
//     try {
//         console.log("Testing post creation...");
//         const newPost = {
//             title: 'My First API Post',
//             body: 'This is a test of the POST method.',
//             userId: 1,
//         };
        
//         const result = await createPost(newPost);
//         console.log("✅ Successfully created post (simulated ID generated):", result);
//     } catch (error) {
//         console.log("❌ POST Test Failed.");
//     }
// })();

