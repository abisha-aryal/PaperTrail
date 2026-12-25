const authLink = document.getElementById('authLink');

db.auth.getSession().then(({ data }) => {
  if (!data.session) return;
  authLink.textContent = 'Log out';
  authLink.addEventListener('click', async event => {
    event.preventDefault();
    await db.auth.signOut();
    location.reload();
  });
});