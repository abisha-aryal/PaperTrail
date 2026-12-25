# PaperTrail

PaperTrail is a web application that keeps past question papers in one place, organised by semester and subject. 
It is built for Software Engineering students at Pokhara University who want to spend less time searching for papers and more time preparing.

## Problem

Past question papers are usually scattered across group chats, drives and photocopies.
Finding the right one before an exam takes time. PaperTrail gives students a single place to open them.

## Features

- User sign up and login
- Protected home page for logged-in users
- Semester-wise list of subjects loaded from the database
- Past question papers in PDF format
- Simple, responsive interface

## Tech Stack

| Layer          | Technology             |
|----------------|------------------------|
| Frontend       | HTML, CSS, JavaScript  |
| Authentication | Supabase Auth          |
| Database       | Supabase (PostgreSQL)  |
| File storage   | Supabase Storage       |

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

Each paper belongs to one subject. Row Level Security is enabled, and visitors have read-only access to both tables.

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/abisha-aryal/PaperTrail.git
   ```
2. Open the folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html` and select **Open with Live Server**.
5. Sign up, then log in.

To use your own backend, create a Supabase project and add its URL and publishable key to `config.js`.

## Current Status

Semester 3 is available. Papers for other semesters and subjects are being added.

## Roadmap

- Papers for all eight semesters
- Important topic ranking based on frequency, marks and recency
- Study assistant chatbot using n8n
- Contributor and administrator roles for uploading papers

## Author

**Abisha Aryal**  
Software Engineering, Everest Engineering College (Pokhara University)
