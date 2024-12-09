import cors from 'cors';
import mongoose from 'mongoose';
import express, { type Express } from 'express';
import session from "express-session";
import rateLimit from 'express-rate-limit';
import { Server } from 'http'; // Import the Server type from Node.js

const MONGO_URL: string = process.env.MONGO_DB_URL || 'mongodb://127.0.0.1:27017/fake_so';
// const MONGO_URL: string = "mongodb+srv://User1:CountryRoads123@fakeso.ycuyt.mongodb.net/?retryWrites=true&w=majority&appName=FakeSO";
// const MONGO_URL: string = "mongodb+srv://User1:CountryRoads123@fakeso.ycuyt.mongodb.net/fake_so?retryWrites=true&w=majority&appName=FakeSO";

const CLIENT_URL: string = process.env.CLIENT_URL || 'http://localhost:3000';
// const CLIENT_URL: string = "https://final-project-caroline-forrest-client.onrender.com";

const port: number = parseInt(process.env.PORT || '8000', 10);
// const port: number = 8000;

const secure = process.env.NODE_ENV !== undefined;
// const secure = "prod"

// Used for controller to know what the request should look like. Preventing use of any
declare module 'express-session' {
  interface SessionData {
    user?: { _id?: string, username: string};
    sensitive?: string;
  }
}

// Safely handle process.env.SAME_SITE with a default fallback
const sameSite = (["lax", "strict", "none"] as const).includes(process.env.SAME_SITE?.toLowerCase() as "lax" | "strict" | "none")
  ? (process.env.SAME_SITE!.toLowerCase() as "lax" | "strict" | "none") // Use non-null assertion after validation
  : "lax"; // Default to "lax" if undefined or invalid
// const sameSite = "none";


const limiter = rateLimit({
  windowMs: 5 * 1000, // 1 hour time window
  max: 100,
  message: "Too many requests from this IP, please try again later",
})

// mongoose.connect(MONGO_URL);
mongoose.connect(MONGO_URL).catch((err) => {
  console.error('Error connecting to MongoDB:', err.message);
  process.exit(1); // Exit if the connection fails
});

const app: Express = express();

/**
 * Middleware to allow cross-origin requests
 * from the client-side
 */
const corsOptions = {
  origin: [CLIENT_URL], // Frontend URL
  credentials: true,    // Allow cookies to be sent
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
  allowedHeaders: ['Content-Type', 'X-CSRF-Token'], // Headers allowed for CSRF
};

app.use(cors(corsOptions));
// app.use(
//   cors({
//     credentials: true,
//     origin: [CLIENT_URL],
//   })
// );

// Trust proxies if running in Render
app.set('trust proxy', 1); // Add this line here, immediately after initializing the app

const secret: string = process.argv[2];

app.use(limiter);

app.use(
  session({
    secret: `${secret}`,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
      secure: secure,       // Set based on environment
      sameSite: sameSite,   // Adjusted based on environment
    },
  })
)


/**
 * Middleware to parse incoming requests
 */
app.use(express.json());

app.get('/', (req, res) => {
  res.send('REST Service for Fake SO');
  res.end();
});

import answerController from './controller/answer';
import questionController from './controller/question';
import tagController from './controller/tag';
import userController from './controller/user';
import commentControler from './controller/comment';

app.use('/question', questionController);
app.use('/tag', tagController);
app.use('/answer', answerController);
app.use('/user', userController);
app.use('/comment', commentControler);


// Start the server and assign it to the 'server' variable
const server: Server = app.listen(port, () => {
  console.log(`Server starts at http://localhost:${port}`);
});

// const server: Server = app.listen(port, '0.0.0.0');

/**
 * Gracefully close the server and the database connection
 */
process.on('SIGINT', () => {
  server.close(() => {
    console.log('Server closed.');
  });
  mongoose.disconnect().then(() => {
    console.log('Database instance disconnected.');
    process.exit(0);
  }).catch((err) => {
    console.error('Error during disconnection:', err);
    process.exit(1);
  });
});


module.exports = server;
