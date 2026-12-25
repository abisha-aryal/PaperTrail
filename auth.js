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
  const { error } = await db.auth.signUp(details());
  $('status').textContent = error ? error.message : 'Check your email to confirm.';
});