// ------------------ CRUD using FETCH ------------------
const fetchScript = async () => {
  try {
    // 1️⃣ GET - Read all posts
    const getResponse = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await getResponse.json();
    console.log('GET - All Posts:', posts.slice(0, 3)); // show first 3 posts

    // 2️⃣ POST - Create a new post
    const postResponse = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'My New Post (Fetch)',
        body: 'This is a test post created using Fetch!',
        userId: 1
      })
    });
    const newPost = await postResponse.json();
    console.log('POST - Created Post:', newPost);

    // 3️⃣ PUT - Update a post
    const putResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: 1,
        title: 'Updated Post Title (Fetch)',
        body: 'Updated content using Fetch PUT request.',
        userId: 1
      })
    });
    const updatedPost = await putResponse.json();
    console.log('PUT - Updated Post:', updatedPost);

    // 4️⃣ DELETE - Remove a post
    const deleteResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
      method: 'DELETE'
    });
    console.log('DELETE - Status:', deleteResponse.status); // should be 200
  } catch (error) {
    console.error('Fetch Error:', error);
  }
};

// Call the function
fetchScript();
