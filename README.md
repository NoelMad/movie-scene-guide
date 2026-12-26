# Movie Scene & Advisory Guide

A lightweight web application built with HTML, CSS, and JavaScript that lets users search movies and filter scenes by content advisories (such as nudity advisories).

## Screenshot

![Movie Scene & Advisory Guide Screenshot](images/screenshot.jpg)

## Features

- **Search by Title:** Quickly filter movies using the search bar.
- **Content Filtering:** Toggle between **All Scenes** and **Nudity Advisories Only**.
- **Timestamped Breakdown:** Displays scenes with timestamps, category badges, and brief descriptions.
- **Local JSON Data:** Easily add or edit movies in `movies.json` without needing a backend server.

## Project Structure

```text
movie-scene-guide/
├── index.html      # Main HTML structure
├── style.css       # Dark-theme styling and layout
├── app.js          # Search and filter logic
├── movies.json     # Movie scene and advisory data
├── images/
│   └── screenshot.png
└── README.md