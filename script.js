const $ = id => document.getElementById(id);

function select(element) {
  [...element.parentElement.children].forEach(e => e.classList.remove('active'));
  element.classList.add('active');
}

async function showSubjects(semester) {
  $('subjects').innerHTML = '';
  $('papers').hidden = true;
  $('subjectTitle').textContent = 'Loading...';

  const { data, error } = await db.from('subjects')
    .select('id, name').eq('semester', semester).order('id');

  $('subjects').innerHTML = '';
  $('subjectTable').hidden = !data?.length;
  $('subjectTitle').textContent = error ? 'Could not load subjects'
    : data.length ? `Semester ${semester} subjects` : 'Coming soon';

  data?.forEach((subject, index) => {
    const row = $('subjects').insertRow();
    row.insertCell().textContent = index + 1;
    const button = document.createElement('button');
    button.textContent = subject.name;
    row.insertCell().appendChild(button);
    row.addEventListener('click', () => {
      select(row);
      showPapers(subject);
    });
  });
}

async function showPapers(subject) {
  const { data, error } = await db.from('papers')
    .select('year, file_path').eq('subject_id', subject.id);

  $('paperTitle').textContent = error ? 'Could not load papers'
    : data.length ? `${subject.name} papers` : 'No papers yet';
  $('paperList').innerHTML = '';

  data?.forEach(paper => {
    const row = $('paperList').insertRow();
    row.insertCell().textContent = paper.year;
    const link = document.createElement('a');
    link.textContent = 'View paper';
    link.target = '_blank';
    link.href = db.storage.from('papers').getPublicUrl(paper.file_path).data.publicUrl;
    row.insertCell().appendChild(link);
  });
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

// AI chat (n8n comes later)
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
  addMessage('The AI is not connected yet.', 'bot');
});