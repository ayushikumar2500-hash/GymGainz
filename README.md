# Gym Progress Tracker

## Overview
The Gym Progress Tracker is a full-stack application designed to help users track their gym progress. Users can create workout splits (e.g., legs, push, pull) and log exercises (e.g., leg press, calf raises) while keeping track of the number of sets, reps, and weight for each exercise.

## Features
- User authentication and management
- Ability to create and manage workout splits
- Logging of exercises with detailed metrics (sets, reps, weight)
- User-friendly interface for tracking progress

## Technologies Used
- **Backend**: Node.js, Express, TypeScript, Mongoose
- **Frontend**: React, TypeScript
- **Database**: MongoDB

## Project Structure
```
gym-progress-tracker
├── backend
│   ├── src
│   │   ├── app.ts
│   │   ├── controllers
│   │   │   └── userController.ts
│   │   ├── models
│   │   │   └── userModel.ts
│   │   ├── routes
│   │   │   └── userRoutes.ts
│   │   └── types
│   │       └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── ExerciseForm.tsx
│   │   │   ├── SplitForm.tsx
│   │   │   └── ProgressTracker.tsx
│   │   ├── pages
│   │   │   ├── HomePage.tsx
│   │   │   └── DashboardPage.tsx
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── public
│   │   └── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── README.md
└── .gitignore
```

## Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm run start
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the application:
   ```
   npm run start
   ```

## API Usage
The backend API provides endpoints for user management, splits, and exercise tracking. Refer to the backend README for detailed API documentation.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.