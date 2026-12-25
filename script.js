// Add subjects for other semesters here
const subjectsBySemester = {
  3: ['Data Structures and Algorithms', 'Database Management System',
      'Calculus II', 'Probability and Statistics', 'Java']
};

const $ = id => document.getElementById(id);

function select(element) {
  [...element.parentElement.children].forEach(e => e.classList.remove('active'));
  element.classList.add('active');
}

function showSubjects(semester) {
  const subjects = subjectsBySemester[semester] || [];
  $('subjects').innerHTML = '';
  $('papers').hidden = true;
  $('subjectTable').hidden = subjects.length === 0;
  $('subjectTitle').textContent = subjects.length
    ? `Semester ${semester} subjects`
    : `Semester ${semester} subjects are coming soon`;

  subjects.forEach((subject, index) => {
    const row = $('subjects').insertRow();
    row.insertCell().textContent = index + 1;
    const button = document.createElement('button');
    button.textContent = subject;
    row.insertCell().appendChild(button);
    row.addEventListener('click', () => {
      select(row);
      showPapers(subject);
    });
  });
}

function showPapers(subject) {
  $('paperTitle').textContent = `${subject} papers`;
  // Replace # with your PDF links
  $('paperList').innerHTML = [2025, 2024, 2023]
    .map(year => `<tr><td>${year}</td><td><a href="#">View paper</a></td></tr>`)
    .join('');
  $('papers').hidden = false;
}

for (let i = 1; i <= 8; i++) {
  const button = document.createElement('button');
  button.textContent = `Sem ${i}`;
  button.addEventListener('click', () => {
    select(button);
    showSubjects(i);
  });
  $('semesters').appendChild(button);
}
$('semesters').children[2].click();

// AI chat
document.querySelectorAll('[data-open-chat]').forEach(button => {
  button.addEventListener('click', () => $('chat').hidden = false);
});
$('closeChat').addEventListener('click', () => $('chat').hidden = true);

function addMessage(text, type) {
  const message = document.createElement('p');
  message.className = type;
  message.textContent = text;
  $('messages').appendChild(message);
  $('messages').scrollTop = $('messages').scrollHeight;
}

$('chatForm').addEventListener('submit', event => {
  event.preventDefault();
  const question = $('chatInput').value.trim();
  if (!question) return;
  addMessage(question, 'user');
  $('chatInput').value = '';
  // Connect your AI backend here
  addMessage('The AI is not connected yet.', 'bot');
});