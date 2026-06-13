# AI & Robotics Summer Workshop

A responsive workshop landing page built using React.js, Tailwind CSS, Node.js, and Express.js.

## Live Demo

Frontend:
https://ai-robotics-workshop-alpha.vercel.app

Backend:
https://ai-robotics-workshop-674d.onrender.com

## Features

* Responsive Landing Page
* Hero Section
* Workshop Details
* Learning Outcomes
* FAQ Section
* Testimonials
* Registration Form
* Frontend Validation
* Loading State
* Express.js Backend API

## Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Axios
* Vite

### Backend

* Node.js
* Express.js
* CORS

## Project Structure

```text
Backend/
├── server.js
├── package.json

Frontend/
├── src/
│   ├── components/
│   ├── App.jsx
│   └── main.jsx
├── package.json
```

## API Endpoint

### POST /api/enquiry

Request:

```json
{
  "name": "Sahil",
  "email": "sahil@example.com",
  "phone": "9876543210"
}
```

Response:

```json
{
  "success": true,
  "message": "Registration Successful"
}
```

## Installation

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

### Backend

```bash
cd Backend
npm install
node server.js
```

## Future Improvements

* MongoDB Integration
* Admin Dashboard
* Email Notifications
* Enhanced Animations
* Improved Accessibility

## Author

Sahil Dhumal
