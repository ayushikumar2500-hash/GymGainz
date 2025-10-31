# Gym Progress Tracker Backend

## Overview
The Gym Progress Tracker is a full-stack application designed to help users track their gym progress. Users can create workout splits (e.g., legs, push, pull) and log exercises (e.g., leg press, calf raises) while keeping track of sets, reps, and weights for each exercise.

## Features
- User registration and authentication
- Ability to create and manage workout splits
- Logging of exercises with sets, reps, and weights
- Progress tracking over time

## Technologies Used
- Node.js
- Express.js
- TypeScript
- MongoDB (with Mongoose)
- JWT for authentication

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd gym-progress-tracker/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root of the backend directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   ```

4. Start the server:
   ```
   npm run start
   ```

### API Usage
- **POST /api/users**: Create a new user
- **POST /api/users/splits**: Add a new workout split for the user
- **POST /api/users/exercises**: Log a new exercise for a split
- **GET /api/users/progress**: Retrieve user's workout progress

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.