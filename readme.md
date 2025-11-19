Portfolio Web Application – COMP229 Assignment 03
Student: Mohamed Alwani
Course: Web Application Development
STudent # 301514253

Project Description

This project is a full-stack MERN application that provides an admin dashboard to manage:

Qualifications

Projects

Contact Messages

It also includes authentication (login + register) and protected routes.

Technologies Used
Frontend

React + Vite

React Router

Fetch API

CSS (inline styles + custom components)

Backend

Node.js

Express

MongoDB

Mongoose

JWT Authentication

bcryptjs

dotenv

nodemon

How to Run the Project
Backend
cd portfolio-backend
npm install
npm run dev

Runs on:
http://localhost:5001

Frontend
cd client
npm install
npm run dev

Runs on:
http://localhost:5173

API Summary
Authentication
Method Endpoint Description
POST /api/auth/register Register user
POST /api/auth/login Login user
Qualifications
Method Endpoint
GET /api/qualifications
POST /api/qualifications
PUT /api/qualifications/:id
DELETE /api/qualifications/:id
Projects
Method Endpoint
GET /api/projects
POST /api/projects
PUT /api/projects/:id
DELETE /api/projects/:id
Contact Messages
Method Endpoint
GET /api/contacts
POST /api/contacts
PUT /api/contacts/:id
DELETE /api/contacts/:id
Important Notes

Protected routes use JWT stored in localStorage.

Admin panel requires login to access Dashboard, Qualifications, Projects, and Contact pages.

CRUD features are fully functional and tested.

Screenshots

All screenshots requested by the assignment are included in the submission document.
