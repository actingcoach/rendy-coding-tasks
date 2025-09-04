Rendy: Full-Stack Developer Live Coding Task
This is a live coding task designed to assess your ability to work across the full stack. The goal is to build a simple "Top 5 Rented Items" feature for our rental platform.

The repository is divided into two folders:

backend: A basic Node.js Express server.

frontend: A simple HTML/JavaScript frontend.

The Task:
Complete the following two parts to build the feature.

Part 1: Backend
Your task is to create a new API endpoint on the backend that returns a list of the top 5 most rented items.

Open and edit the backend/app.js file.

Inside the app.js file, create a new GET endpoint at /api/top-items.

Implement logic to sort the provided items array by rent_count in descending order.

Return only the top 5 items in the response.

Bonus: The endpoint should accept an optional category query parameter (e.g., ?category=tools) to filter the items before sorting.

To run the backend:

Navigate to the backend folder in your terminal.

Run node app.js.

The server will start on http://localhost:3000.

Part 2: Frontend
Your task is to connect the provided frontend to the backend you just built.

Open and edit the frontend/index.html file.

In the <script> section, write an async function to fetch data from your backend endpoint (http://localhost:3000/api/top-items).

Implement logic to dynamically render the fetched data into the div with the ID items-list. Each item should display its name, category, and rent_count.

Add click event listeners to the filter buttons (#tools-btn, #electronics-btn, etc.) to fetch data with the corresponding category filter.

To view the frontend:
Open the frontend/index.html file directly in your web browser. Make sure your backend server is running first!