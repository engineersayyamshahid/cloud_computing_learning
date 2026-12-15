const topicButtons = document.querySelectorAll('.complete-btn');
const progressBar = document.getElementById('progress-bar');
const progressCount = document.getElementById('progress-count');
const progressPercent = document.getElementById('progress-percent');
const storageKey = 'cloudPathCompletedTopics';

function getCompletedTopics() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function updateProgress() {
  const completed = getCompletedTopics();
  const total = topicButtons.length;
  const percent = Math.round((completed.length / total) * 100);

  progressBar.style.width = `${percent}%`;
  progressCount.textContent = `${completed.length} of ${total} completed`;
  progressPercent.textContent = `${percent}%`;

  topicButtons.forEach((button) => {
    const isDone = completed.includes(button.dataset.topic);
    button.classList.toggle('done', isDone);
    button.textContent = isDone ? '✓ Completed — undo' : 'Mark as complete';
  });
}

topicButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const completed = getCompletedTopics();
    const topic = button.dataset.topic;
    const updated = completed.includes(topic)
      ? completed.filter((item) => item !== topic)
      : [...completed, topic];

    localStorage.setItem(storageKey, JSON.stringify(updated));
    updateProgress();
  });
});

updateProgress();
