# Online Learning Platform

## Overview
This project is an online learning platform that allows users to enroll in courses, track their progress, and manage their accounts. The application is built using a React frontend and an Express backend, with a MySQL database managed through Prisma.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- MySQL (version 5.7 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd 0nline-Learning-Platform
   ```

2. Navigate to the server directory and install dependencies:
   ```
   cd server
   npm install
   ```

3. Navigate to the frontend directory and install dependencies:
   ```
   cd ../frontend
   npm install
   ```

4. Set up the database:
   - Create a MySQL database for the application.
   - Update the `.env` file in the `server/database` directory with your MySQL connection details.

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the frontend:
   ```
   cd ../frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000` to access the application.

## Project Structure

- **frontend/**: Contains the React application.
- **server/**: Contains the Express backend, including routes, controllers, and database configuration.
- **.github/**: Contains GitHub-related files.

## Features
- User authentication (login, registration, password reset)
- Course management (view, enroll, and track progress)
- Admin dashboard for managing users and courses

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.