const addTaskBtn = document.getElementById('addTaskBtn');
const tasksContainer = document.getElementById('tasksContainer');
const completedContainer = document.getElementById('completedContainer');

let tasks = [];
const colors = ['#1abc9c','#e67e22','#9b59b6','#f1c40f','#2980b9','#8e44ad'];

function randomColor() { return colors[Math.floor(Math.random() * colors.length)]; }

function updateCountdowns() {
  const now = new Date();
  tasks.forEach(task => {
    const timeLeft = task.deadline - now;
    const totalTime = task.deadline - task.created;
    const percentLeft = Math.max(0, (timeLeft / totalTime) * 100);

    const progressFill = task.card.querySelector('.progress-fill');
    if (timeLeft <= 0) {
      task.card.querySelector('.task-countdown').textContent = 'Deadline reached!';
      progressFill.style.width = '0%';
      progressFill.style.backgroundColor = '#e74c3c';
    } else {
      const days = Math.floor(timeLeft / (1000*60*60*24));
      const hours = Math.floor((timeLeft / (1000*60*60)) % 24);
      const minutes = Math.floor((timeLeft / (1000*60)) % 60);
      const seconds = Math.floor((timeLeft / 1000) % 60);

      task.card.querySelector('.task-countdown').textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s left`;

      progressFill.style.width = `${percentLeft}%`;
      if (percentLeft > 50) progressFill.style.backgroundColor = '#2ecc71';
      else if (percentLeft > 20) progressFill.style.backgroundColor = '#f1c40f';
      else progressFill.style.backgroundColor = '#e74c3c';
    }
  });
}

function addTask(title, deadline) {
  const card = document.createElement('div');
  card.className = 'task-card';
  card.style.borderLeftColor = randomColor();

  const info = document.createElement('div');
  info.className = 'task-info';

  const taskTitle = document.createElement('div');
  taskTitle.className = 'task-title';
  taskTitle.textContent = title;

  const taskCountdown = document.createElement('div');
  taskCountdown.className = 'task-countdown';

  const progressBar = document.createElement('div');
  progressBar.className = 'progress-bar';
  const progressFill = document.createElement('div');
  progressFill.className = 'progress-fill';
  progressBar.appendChild(progressFill);

  info.appendChild(taskTitle);
  info.appendChild(taskCountdown);
  info.appendChild(progressBar);

  const btnContainer = document.createElement('div');
  btnContainer.className = 'btn-container';

  const completeBtn = document.createElement('button');
  completeBtn.className = 'complete-btn';
  completeBtn.textContent = 'Complete';
  completeBtn.onclick = () => completeTask(card);

  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = 'Remove';
  removeBtn.onclick = () => removeTask(card);

  btnContainer.appendChild(completeBtn);
  btnContainer.appendChild(removeBtn);

  card.appendChild(info);
  card.appendChild(btnContainer);
  tasksContainer.appendChild(card);

  tasks.push({ title, deadline, created: new Date(), card });
  updateCountdowns();
}

function completeTask(card) {
  card.style.backgroundColor = '#f8f8f8';
  card.style.borderLeftColor = '#95a5a6';
  completedContainer.appendChild(card);
  tasks = tasks.filter(t => t.card !== card);
  card.querySelector('.task-countdown').textContent = 'Completed!';
  card.querySelector('.complete-btn').style.display = 'none';
  card.querySelector('.progress-fill').style.width = '100%';
  card.querySelector('.progress-fill').style.backgroundColor = '#95a5a6';
}

function removeTask(card) {
  if (card.parentElement) card.parentElement.removeChild(card);
  tasks = tasks.filter(t => t.card !== card);
}

addTaskBtn.addEventListener('click', () => {
  const title = document.getElementById('taskTitle').value.trim();
  const deadlineInput = document.getElementById('taskDeadline').value;
  const deadline = new Date(deadlineInput);

  if (!title) { alert('Please enter a task title.'); return; }
  if (isNaN(deadline)) { alert('Please enter a valid deadline.'); return; }

  addTask(title, deadline);
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDeadline').value = '';
});

setInterval(updateCountdowns, 1000);