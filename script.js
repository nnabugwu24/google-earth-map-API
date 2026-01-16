// Get the container elent where posts will be displayed
const postsContainer = document.getElementById('posts');
//use the Fetch APIto get data from the JSONPlaceholder API
fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json()) //convert the response to JSON format
  .then(posts => {
    //loop through each post and display it on the page
    posts.forEach(post =>{
        const postDiv = document.createElement('div');
        postDiv.innerHTML =
        `<h2> ${post.title} </h2>
        <p> ${post.body} </p>`;
        //Append the new div to the container
        postsContainer.appendChild(postDiv);

    })
  })
  .catch(error => console.error('Error fetching posts:'.error));