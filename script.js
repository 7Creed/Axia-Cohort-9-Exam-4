// Counter Logic
let count = 0;

const counterDisplay = document.getElementById('counter');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');

increaseBtn.addEventListener('click', () => {
  count++;
  counterDisplay.textContent = count;
});

decreaseBtn.addEventListener('click', () => {
  if (count > 0) {
    count--;
    counterDisplay.textContent = count;
  }
});

resetBtn.addEventListener('click', () => {
  count = 0;
  counterDisplay.textContent = count;
});

// Fetch Users
const loadUsersBtn = document.getElementById('loadUsers');
const usersContainer = document.getElementById('usersContainer');

loadUsersBtn.addEventListener('click', async () => {
  usersContainer.innerHTML = 'Loading...';
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();

    usersContainer.innerHTML = '';

    users.forEach((user) => {
      const userCard = document.createElement('div');
      userCard.classList.add('user-card');

      userCard.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Phone:</strong> ${user.phone}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      `;

      usersContainer.appendChild(userCard);
    });
  } catch (error) {
    usersContainer.innerHTML = 'Failed to load users.';
  }
});

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
    icon.style.color = 'white';
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
});
