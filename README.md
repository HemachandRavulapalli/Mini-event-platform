
<div align="center">

  <img src="client/public/logo.svg" alt="MiniEvent Platform Logo" width="120" />

  # Mini Event Platform
  
  **Connect. Celebrate. Experience.**
  
  A robust MERN stack application for creating, managing, and RSVPing to events with real-time capacity handling and AI-powered enhancements.

  ![License](https://img.shields.io/badge/License-MIT-blue.svg)
  ![Stack](https://img.shields.io/badge/Stack-MERN-green.svg)
  ![Status](https://img.shields.io/badge/Status-Complete-success.svg)
  ![Build](https://img.shields.io/badge/Build-Passing-brightgreen.svg)

  [Features](#features-✨) • [Tech Stack](#tech-stack-🛠️) • [Getting Started](#getting-started-🚀) • [Concurrency](#technical-deep-dive-concurrency-⚡) • [API](#api-documentation-📡)

</div>

---

## Overview 📖

This **Mini Event Platform** was built as a comprehensive technical assessment. It goes beyond basic CRUD to demonstrate mastery of complex backend logic and premium frontend design. 

The application solves the critical challenge of **"Overbooking"** in high-demand event scenarios (like concert ticket sales) using atomic database operations, ensuring data integrity even under heavy load.

## Features ✨

### 🎨 User Experience
- **Premium UI**: Modern "Glassmorphism" aesthetic with animated gradients and translucent cards.
- **Responsive Design**: Flawless experience on Mobile, Tablet, and Desktop.
- **Auth Wall**: Secure Landing page shielding the dashboard from unauthorized access.
- **Dashboard**: Interactive event feed with real-time **Search** and **Filtering**.

### ⚙️ Core Functionality
- **Authentication**: JWT-based stateless session management with bcrypt password hashing.
- **Event Management**: 
  - **Create**: Add events with image uploads (Base64 storage).
  - **Edit**: Owners can update details and images instantly.
  - **Delete**: Owners can remove events.
- **RSVP System**: One-click attending/cancelling with strict capacity limits.
- **User Dashboard**: Dedicated view for "My Hosted Events" vs "My RSVPs".

### 🤖 AI Integration (Bonus)
- **AI-Powered Descriptions**: Integrated with **Google Gemini API**.
- **Usage**: Click the "✨ AI Enhance" button in the event creator to auto-generate captivating descriptions based on your title.

---

## Tech Stack 🛠️

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=Vite&logoColor=white) | Fast, modern client-side framework |
| **Styling** | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | Custom variables, Glassmorphism design system |
| **Backend** | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white) | RESTful API architecture |
| **Database** | ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white) | Cloud NoSQL database with Mongoose ODM |
| **Auth** | ![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens) | Secure, stateless authentication |
| **AI** | ![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google%20gemini&logoColor=white) | Generative AI for content enhancement |

---

## Getting Started 🚀

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas Account (or local instance)
- Google Cloud API Key (for AI features)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/HemachandRavulapalli/Mini-event-platform.git
   cd Mini-event-platform
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in `server/`:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secure_random_string
   GEMINI_API_KEY=your_google_ai_key
   ```
   Start the server:
   ```bash
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd client
   npm install
   ```
   Start the client:
   ```bash
   npm run dev
   ```
   
4. **Access the App**
   Open http://localhost:5173 in your browser.

---

## Technical Deep Dive: Concurrency ⚡

A core requirement of this project was to handle **Race Conditions** where multiple users might try to RSVP for the last available spot simultaneously.

### The Problem
A standard "Read-Check-Write" approach is flawed:
1. User A reads capacity (1 spot left).
2. User B reads capacity (1 spot left).
3. User A updates (0 spots).
4. User B updates (-1 spots). **Overbooking!**

### The Solution: Atomic Updates
I implemented **MongoDB Atomic Operations** using `findOneAndUpdate` with specific query conditions. This moves the logic to the database engine, which guarantees atomicity.

**Code Implementation:**
```javascript
const event = await Event.findOneAndUpdate(
    { 
        _id: id, 
        // Condition: Current attendees count MUST be less than capacity
        $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] } 
    },
    { 
        // Action: Add user ID to array (using $addToSet to prevent duplicates)
        $addToSet: { attendees: userId } 
    },
    { new: true } // Return the updated document
);
```

### Verification
I verified this with a custom stress-test script (`server/tests/concurrency_test.js`) that spawns 5 parallel requests for a single spot. The system correctly allows only 1 winner every time.

---

## API Documentation 📡

### Auth
- `POST /api/users` - Register a new user
- `POST /api/users/login` - Login and receive JWT

### Events
- `GET /api/events` - Get all upcoming events
- `POST /api/events` - Create a new event (Auth required)
- `PUT /api/events/:id` - Update an event (Creator only)
- `DELETE /api/events/:id` - Delete an event (Creator only)
- `POST /api/events/:id/rsvp` - RSVP to an event
- `POST /api/events/:id/cancel` - Cancel RSVP

### AI
- `POST /api/ai/enhance` - Generate description from title

---

## Contributors 👨‍💻

**Hemachand Ravulapalli**  
Full Stack Developer

Built with ❤️ for the MERN Stack Internship Assessment.
