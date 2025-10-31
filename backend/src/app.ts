//main entry point for the backend application

import express from 'express';
import cors from 'cors';
import { Router } from 'express';
import { setMvpRoutes } from './routes/userRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for all origins (for development)
app.use(cors());

// Middleware
app.use(express.json());

// Set up MVP routes
setMvpRoutes(app as unknown as Router);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});