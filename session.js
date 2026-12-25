document.body.hidden = true; // hide the home page while checking

db.auth.getSession().then(({ data }) => {
  if (!data.session) {
    location.replace('login.html'); // not logged in, so go to login
    return;
  }

  document.body.hidden = false; // logged in, so show the home page

  const authLink = document.getElementById('authLink');
  authLink.textContent = 'Log out';
  authLink.addEventListener('click', async event => {
    event.preventDefault();
    await db.auth.signOut();
    location.replace('login.html');
  });
});