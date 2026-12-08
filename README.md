# TaskPulse — Smart To-Do & Alarm Web App

A zero-dependency, 100% browser-based To-Do List and Task Reminder web application built with **HTML5, CSS3, and Vanilla JavaScript**. Designed to run smoothly locally or directly on **GitHub Pages** with zero backend setup.

## Features

- **Sign In & Create Account**: Multi-user local authentication (`localStorage`) plus a one-click Guest Mode.
- **Dark & Light Mode**: Instant theme switcher saved across sessions.
- **Scheduled Tasks & Real-Time Alarms**: Assign exact dates and times (e.g., `6:00 PM`) to tasks.
- **English Voice & Desktop Notifications**: Announces *"Time is up! It is [Time]. Please complete your task: [Task]"* in English using Web Speech API alongside browser notifications.
- **20 Built-in Default Tunes**: Synthesized via the browser's Web Audio API—no external `.mp3` files required.
- **Local Music Upload**: Pick any audio/song file from your device storage to use as your custom alarm tone.
- **Multi-Language UI**: Switch the interface between **English**, **Telugu (తెలుగు)**, **Hindi (हिन्दी)**, and **Tamil (தமிழ்)**.

## Project Structure

```text
smart-todo-app/
├── index.html      # Main HTML layout (Auth screen, Dashboard, Alarm Modal)
├── style.css       # Responsive styling with Light/Dark CSS variables
├── tunes.js        # Web Audio API synthesizer with 20 default alarm tunes
├── app.js          # App logic, localStorage auth, scheduler, i18n & notifications
└── README.md       # Documentation & GitHub Pages setup guide
```

## How to Upload & Host on GitHub Pages (Zero Issues)

1. Extract this ZIP folder.
2. Create a new repository on [GitHub](https://github.com) (e.g., `taskpulse-todo`).
3. Upload all 5 files (`index.html`, `style.css`, `tunes.js`, `app.js`, `README.md`) directly to the root of your repository.
4. Go to **Repository Settings → Pages**.
5. Under **Build and deployment → Source**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
6. Your live site will be ready in ~1 minute at `https://<your-username>.github.io/taskpulse-todo/`.
