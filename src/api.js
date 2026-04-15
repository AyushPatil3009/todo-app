// src/api.js

const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

//  GET: Fetch existing posts from the API
export async function getPosts() {
    try {
        const response = await fetch(BASE_URL);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch posts. Status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // High-level logic: JSONPlaceholder returns 100 posts. 
        // For a clean dashboard UI, let's just return the first 6.
        console.log(data.slice(0, 6));// Debugging: Check the sliced data

        //for last index
        console.log(data.slice(-1));// Debugging: Check the last item in the data array
        return data.slice(0, 6); 
        
    } catch (error) {
        console.error("GET API Error:", error.message);
        throw error; // Rethrow so app.js can catch it and update the UI
    }
}

// POST: Send new data to the API
export async function createPost(postData) {
    try {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            body: JSON.stringify(postData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (!response.ok) {
            throw new Error(`Failed to create post. Status: ${response.status}`);
        }

        const newPostResponse = await response.json();
        return newPostResponse;

    } catch (error) {
        console.error("POST API Error:", error.message);
        throw error;
    }
}

// GET by ID: Fetch a single post for our search feature
export async function getPostById(id) {
    try {
        // Notice how we append the ID to the URL (e.g., /posts/5)
        const response = await fetch(`${BASE_URL}/${id}`);
        
        if (!response.ok) {
            throw new Error(`Post with ID ${id} not found. Status: ${response.status}`);
        }
        
        const data = await response.json();
        return data; 
        
    } catch (error) {
        console.error("Search API Error:", error.message);
        throw error;
    }
}

// 🟡 PUT: Update an existing post
export async function updatePost(id, updatedData) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updatedData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (!response.ok) throw new Error(`Failed to update post ${id}`);
        return await response.json();
    } catch (error) {
        console.error("PUT API Error:", error.message);
        throw error;
    }
}

// 🔴 DELETE: Remove a post
export async function deletePost(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) throw new Error(`Failed to delete post ${id}`);
        
        // JSONPlaceholder returns an empty object on successful delete, 
        // so returning true just lets our app know it worked.
        return true; 
    } catch (error) {
        console.error("DELETE API Error:", error.message);
        throw error;
    }
}