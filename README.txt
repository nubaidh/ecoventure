ECOVENTURE TOURS - FULL STACK PWA (COMP50017)
---------------------------------------------

1. PROJECT OVERVIEW
This project is a complete web solution for "EcoVenture Tours". It consists of a React Single Page Application (SPA), a Progressive Web Application (PWA), and a REST API integrated with a PostgreSQL database.

2. FEATURES IMPLEMENTED
- Task 1: Component-based SPA using React and Vite. Includes custom Tailwind colors and fonts.
- Task 2: PWA with offline caching, manifest, and service worker. Mobile capabilities include Dark Mode and Geolocation.
- Task 3: Node.js/Express API with GET and POST endpoints. Integration with a live PostgreSQL database.

3. DATABASE SETUP (PostgreSQL)
- Create a database named: ecoventure
- Run the following SQL command to create the table:

  CREATE TABLE tours (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    description TEXT,
    slots INTEGER NOT NULL,
    image TEXT
  );

4. HOW TO RUN THE PROJECT
- Backend:
  1. Navigate to the '/backend' folder.
  2. Run 'npm install'.
  3. Run 'npm run dev'. (Starts on http://localhost:5001)

- Frontend:
  1. Navigate to the '/frontend' folder.
  2. Run 'npm install'.
  3. Run 'npm run dev' for development or 'npm run build' then 'npm run preview' to test PWA features.

5. TESTING INSTRUCTIONS
- Use the Search Bar on the "All Tours" page to filter by name or category.
- Click "Find Tours Near Me" to demonstrate Geolocation interaction.
- Use Postman to test POST /tours to add new data to the database.