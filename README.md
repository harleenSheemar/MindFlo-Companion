#  MindFlo Companion

> AI-Powered Mental Health Prediction & Student Wellness Platform

MindFlo Companion is a full-stack intelligent mental health assessment platform designed to support early stress detection among students using Machine Learning and real-time analytics. The platform provides secure authentication, mental health risk prediction, appointment booking, prediction history tracking, and data-driven insights to promote emotional well-being and proactive intervention.

---

# Features

## Authentication & Security
- User Signup & Login
- JWT-based Authentication
- Protected Routes
- Secure User Sessions

## AI & Machine Learning
- Mental Health Risk Prediction
- Stress Level Classification
- ML Model Integration using Scikit-learn
- Prediction Confidence Analysis

##  Dashboard & Analytics
- Prediction History Tracking
- Real-Time Insights
- Student Mental Health Analytics
- Interactive User Experience

## Appointment Management
- Expert Appointment Booking
- Appointment History
- Mental Wellness Consultation Support

## Full Stack Functionality
- Responsive Frontend UI
- RESTful API Integration
- MongoDB Database Connectivity
- Backend Authentication Middleware

---

# Tech Stack

## Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

## Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication

## Machine Learning
- Python
- Scikit-learn
- Pandas
- NumPy

## Data Visualization
- Power BI

---

# Project Structure

```bash
MindFlo-Companion/
│
├── backend/                     # Backend server
│   ├── src/
│   │   ├── config/              # Database configuration
│   │   ├── controllers/         # API controllers
│   │   ├── middleware/          # Authentication middleware
│   │   ├── models/              # MongoDB models
│   │   ├── routes/              # API routes
│   │   ├── seeds/               # Seeder files
│   │   └── utils/               # Utility functions
│   │
│   └── package.json
│
├── public/                      # Static assets
├── src/                         # Frontend source code
├── notebooks/                   # ML notebooks
├── model/                       # Trained ML models
├── screenshots/                 # Project screenshots
│
├── README.md
├── package.json
└── vite.config.js

DEMO
https://drive.google.com/file/d/1uHOSqmrPvl2NXlp18VhISWYh4Gm5P-KF/view?usp=sharing