University Landing Pages – Full Project Documentation
Project Overview

This project is a complete implementation of two single-page landing pages for private universities.
It includes dynamic content, API integration, responsive UI design, and a lead submission workflow using Pipedream.
The entire project is built using modern frontend technologies such as React, Vite, TailwindCSS, and additional libraries from your package.json.

This assessment project demonstrates your skills in building scalable, modular, and API-driven front-end applications.

Features Implemented
1. Two University Landing Pages

Each landing page includes:

University overview

Courses offered

Fee details

Placement information

Campus facilities

Hero section with CTA buttons

Dynamic “Check Course-wise Fees” modal

React components for reusability

2. Lead Form

The form captures:

Full Name

Email

Phone Number

State

Course Interested

Intake Year

Consent Checkbox

On submission:

Form data is POSTed to a Pipedream API endpoint

A success or error message is shown without page refresh

3. API Integration

Includes two types of APIs:

Simple JSON responses

Nested JSON responses for dynamic data like course fees, facilities, etc.

4. Responsive Design

The UI is responsive on:

Desktop

Tablet

Mobile devices

Using TailwindCSS with fluid layouts and utility classes.

Technology Stack (from package.json)
Core Stack

React 19.2.0 – Main UI library

Vite 7.2.2 – Fast build tool and development server

React Router DOM – Routing between pages

TailwindCSS 4.1.9 – Modern CSS framework for styling

Next 16.0.3 – Used for structured component rendering (optional usage)

UI Enhancements

Lucide React – Icon library for modern UI icons

Class Variance Authority / clsx – Conditional styling helpers

Tailwind Merge – Prevent Tailwind style conflicts

Build & Preprocessors

Includes support for multiple preprocessors:

Sass

Less

Stylus

SugarSS

Development Tools

TypeScript

PostCSS

@vitejs/plugin-react

Folder Structure

A typical structure of the project:

project/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── api/
│   └── styles/
│
├── index.html
├── package.json
├── vite.config.js
├── tsconfig.json
├── postcss.config.mjs
└── README.md

Installation Guide
Step 1: Clone the Repository
git clone <your-repository-url>

Step 2: Navigate into the project folder
cd university-landing-pages

Step 3: Install dependencies
npm install

Step 4: Start the development server
npm run dev

Step 5: Build for production
npm run build

Step 6: Preview the production build
npm run preview

API Endpoints

Add your API URLs here once deployed:

Example:

/api/university
/api/courses
/api/fees

Deployment

This project can be deployed on:

Vercel

Netlify

GitHub Pages

Render

Steps for deployment:

Build the project

Upload the dist/ folder to your hosting platform

Ensure SSL (HTTPS) is active

Update the README with live URLs

Submission Requirements

Landing Page 1 URL

Landing Page 2 URL

API URLs

Google Drive link containing all project files

README.md file

Notes

Node modules are not committed to GitHub

TailwindCSS is configured using PostCSS

The project is compatible with Windows, macOS, and Linux environments

Uses ES modules (type: "module" in package.json)

Author

This project is developed as part of a Web Development Internship Assessment.

I can also add:

Screenshots sec
