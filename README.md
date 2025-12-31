# Online Learning Platform

This project is an online learning platform built with a React frontend and an Express backend. It utilizes Prisma as an ORM to interact with a MySQL database, replacing the previous Mongoose/MongoDB setup.

## Project Structure

- **frontend/**: Contains the client-side application built with React.
- **server/**: Contains the server-side application built with Express.
  - **controllers/**: Logic for handling requests and responses.
  - **routes/**: Defines the API endpoints and links them to the controllers.
  - **database/**: Contains database-related files, including Prisma setup.
  - **middlewares/**: Middleware functions for authentication, error handling, and file uploads.
  - **prisma/**: Contains the Prisma schema and client initialization.

## Getting Started

### Prerequisites

- Node.js
- MySQL
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd online-learning-platform
   ```

2. Install server dependencies:
   ```
   cd server
   npm install
   ```

3. Install frontend dependencies:
   ```
   cd frontend
   npm install
   ```

4. Set up the MySQL database:
   - Create a new MySQL database for the application.
   - Update the `.env` file in the `server/database` directory with your MySQL connection details.

### Running the Application

1. Start the server:
   ```
   cd server
   npm start
   ```

2. Start the frontend:
   ```
   cd frontend
   npm run dev
   ```

### Usage

- Access the frontend application in your browser at `http://localhost:3000`.
- The API endpoints can be accessed at `http://localhost:5000/api`.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.