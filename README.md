# MajorProject -  AIR BNB site 

Live URL: https://major-project-0ppd.onrender.com/

A full-stack web application developed as a capstone project to demonstrate professional web development practices, including modular architecture and production deployment.

## Tech Stack

Frontend:
- HTMl,CSS,JS
- Bootstrap  

Backend:
- Node.js
- Express.js
- MongoDB  
- MVC Architecture

Deployment:
- Render
- 
## Architecture

The project follows the Model-View-Controller (MVC) pattern to separate data logic, user interface, and request handling.

- Models: Handles data schemas and database queries.
- Views: Handles the presentation layer and UI rendering.
- Controllers: Contains the business logic and coordinates between models and views.

Technical Implementation:
- Modular Routing: Routes are separated into different files for better organization.
- Middleware: Used for  authentication and error handeling.
- Responsive Design: Optimized for mobile and desktop views.

## Features

- Dynamic product catalog rendered from the database.
- [Feature 2: e.g., User login and registration]
- [Feature 3: e.g., Product search and filtering]
- [Feature 4: e.g., Admin panel for managing inventory]

## Local Setup

1. Clone the repo:
   git clone https://github.com/sandeshbodekar/MajorProject.git

2. Install dependencies:
   npm install

3. Setup environment variables:
   Create a .env file with:
   PORT=3000
   DATABASE_URL=your_connection_string
   SESSION_SECRET=your_secret

4. Run the app:
   npm start

## Future Improvements
- Add Redis caching for performance.
- Integrate a payment gateway.
- Move to a decoupled frontend for better client-side routing.

## License
MIT
