📚 Book Library React App

A simple React project that lets users search books from the OpenLibrary API, add them to a personal library, and manage them with custom fields like reading status, personal notes, and even edit the title.

🚀 Features

🔍 Search books by title/keyword (from OpenLibrary).

❤️ Add books to your favorites library.

📝 Set a reading status (Pendiente, Leyendo, Terminado).

💬 Write personal notes for each book.

✏️ Edit the saved book’s title.

🗑️ Remove books from favorites.

⚠️ Show a message if no books are saved.

🛠️ Tech Stack

React (with hooks)

JavaScript (ES6+)

OpenLibrary API

CSS

📂 Project Structure
src/
│── App.jsx
│── App.css
└── components/
    │── bookCard.jsx
    │── bookCardList.jsx

🔧 Installation

Clone this repo:

git clone https://github.com/yourusername/book-library-app.git


Navigate into the project:

cd book-library-app


Install dependencies:

npm install


Start the development server:

npm run dev

📑 Steps

Step 1
[![1](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0016.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxNi5qcGciLCJpYXQiOjE3NTczMDU5MDgsImV4cCI6MTc4ODg0MTkwOH0.RJQgG9uaUrRWCaqJO0EJzjofYAVgPsKTVXGicl9cS4Y)]
Step 2
  [![2](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0014.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxNC5qcGciLCJpYXQiOjE3NTczMDU5NzEsImV4cCI6MTc4ODg0MTk3MX0.Ylv5f9NEX2IN43O-EJ9zlNPEZhcuJVwodD5aS-VxdTg)]

Step 3
  [![3](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0015%20(1).jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxNSAoMSkuanBnIiwiaWF0IjoxNzU3MzA1OTk4LCJleHAiOjE3ODg4NDE5OTh9.78jsMDOvwczda9fXrapfhVAcyoCHkS9hnVhAC_XuNB8)]

Step 4
  [![4](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0019.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxOS5qcGciLCJpYXQiOjE3NTczMDYwMjIsImV4cCI6MTc4ODg0MjAyMn0.5yJiBrk2gs149zaGatKRzabwhGvSzwsrZbF92Q59kJU)]



Step 5
  [![5](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0017.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxNy5qcGciLCJpYXQiOjE3NTczMDYwNDksImV4cCI6MTc4ODg0MjA0OX0.gYgYbBm8aFuSrsZaa_8MFcWNVEm7_iMXhX2aud4VIzY)]

Step 6
[![6](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0020.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAyMC5qcGciLCJpYXQiOjE3NTczMDYwNzEsImV4cCI6MTc4ODg0MjA3MX0.ogbrzzKY6u4E3Ubzl2cJ4lGBaEWUi_CpKL9jP_T02AM)]



Step 7 
[![7](https://wxegdtvbnrjthkelfxhs.supabase.co/storage/v1/object/sign/new%20examn/IMG-20250907-WA0018.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yN2I3YTQ4ZC1jOWYzLTQ2YmMtOWUxYS1kMGJkZTkxYmE3OTEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJuZXcgZXhhbW4vSU1HLTIwMjUwOTA3LVdBMDAxOC5qcGciLCJpYXQiOjE3NTczMDYxMTIsImV4cCI6MTc4ODg0MjExMn0._Smq1__zZnCO4-lPBjMCY9oAPBXD3_WQKU85wuCaKO0)]


Step (more to comee...)
[![2](https://example.com/logo.png)]



  