// Select form and container
const form = document.querySelector('.comment-form');
const container = document.querySelector('.comments-container');

// Listen for submit
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const genre = document.getElementById('genre').value;
  const text = document.getElementById('comment').value;

  // Create comment element
  const comment = document.createElement('div');
  comment.classList.add('comment');

  comment.innerHTML = `
    <div class="comment-author">${name}</div>
    <div class="comment-meta">
      ${genre ? `Genre: ${genre}` : ''}
    </div>
    <div class="comment-text">${text}</div>
  `;

  // Add comment at top
  container.prepend(comment);

  // Reset form
  form.reset();
});
