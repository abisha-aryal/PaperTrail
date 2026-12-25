const $ = id => document.getElementById(id);
const details = () => ({ email: $('email').value.trim(), password: $('password').value });

$('authForm').addEventListener('submit', async event => {
  event.preventDefault();
  const { error } = await db.auth.signInWithPassword(details());
  if (error) $('status').textContent = error.message;
  else location.href = 'index.html';
});

$('signupButton').addEventListener('click', async () => {
  if (!$('authForm').reportValidity()) return;
  const { data, error } = await db.auth.signUp(details());
  if (error) $('status').textContent = error.message;
  else if (data.session) location.href = 'index.html';
  else $('status').textContent = 'Check your email to confirm.';
});