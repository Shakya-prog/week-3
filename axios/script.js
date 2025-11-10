// ------------------ CRUD using AXIOS ------------------
const axiosScript = async () => {
  try {
    // 1️⃣ GET - Read all posts
    const getResponse = await axios.get('https://jsonplaceholder.typicode.com/posts');
    console.log('GET - All Posts:', getResponse.data.slice(0, 3)); // show first 3 posts

    // 2️⃣ POST - Create a new post
    const postResponse = await axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'My New Post (Axios)',
      body: 'This is a test post created using Axios!',
      userId: 1
    });
    console.log('POST - Created Post:', postResponse.data);

    // 3️⃣ PUT - Update a post (replace existing data)
    const putResponse = await axios.put('https://jsonplaceholder.typicode.com/posts/1', {
      id: 1,
      title: 'Updated Post Title (Axios)',
      body: 'Updated content using PUT request.',
      userId: 1
    });
    console.log('PUT - Updated Post:', putResponse.data);

    // 4️⃣ DELETE - Remove a post
    const deleteResponse = await axios.delete('https://jsonplaceholder.typicode.com/posts/1');
    console.log('DELETE - Status:', deleteResponse.status); // should be 200
  } catch (error) {
    console.error('Axios Error:', error);
  }
};

// Call the function
axiosScript();
