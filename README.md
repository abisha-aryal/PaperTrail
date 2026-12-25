# PaperTrail

**Past question papers, organised by semester and subject.**

### [Click here to open PaperTrail](https://abisha-aryal.github.io/PaperTrail/)

PaperTrail is a web application built for Engineering students at Pokhara University who want to spend less time searching for papers and more time preparing. 
Sign up, choose a semester and open a subject.

---

## Problem

Past question papers are usually scattered across group chats, drives and photocopies. Finding the right one before an exam takes time. 
PaperTrail gives students a single place to open them.

## Features

- Secure sign up and login with Supabase Authentication
- Protected home page for logged-in users
- Semester-wise subjects loaded from the database
- Past question papers in PDF format
- Simple, responsive interface

## Tech Stack

| Layer          | Technology             |
|----------------|------------------------|
| Frontend       | HTML, CSS, JavaScript  |
| Authentication | Supabase Auth          |
| Database       | Supabase (PostgreSQL)  |
| File storage   | Supabase Storage       |
| Hosting        | GitHub Pages           |

## Project Structure

```
PaperTrail/
├── index.html    Home page
├── login.html    Sign up and login page
├── style.css     Styling
├── script.js     Semesters, subjects and papers
├── auth.js       Sign up and login logic
├── session.js    Session check and logout
└── config.js     Supabase connection
```

## Database Design

**subjects**: `id`, `semester`, `name`

**papers**: `id`, `subject_id`, `year`, `file_path`

Each paper belongs to one subject. Row Level Security is enabled, and both tables are read-only for visitors.

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/abisha-aryal/PaperTrail.git
   ```
2. Open the folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.

To use your own backend, create a Supabase project with the tables above and add its URL and publishable key to `config.js`.

## Current Status

Version 1.0 is live, with Semester 3 papers.

## Roadmap

- Papers for all eight semesters
- Important topic ranking based on frequency, marks and recency
- Study assistant chatbot using n8n
- Contributor and administrator roles for uploading papers

## Author

**Abisha Aryal**  
Software Engineering, Everest Engineering College (Pokhara University)
