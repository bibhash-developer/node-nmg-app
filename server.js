import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cluster from 'cluster';
import os from 'os';
import fs from 'fs';
import path from 'path';
import apiRoutes from './app/routes/api.js';
import connectDB from "./app/models/database.js";

const numCPUs = os.cpus().length;
const PORT = process.env.PORT || 8081;

const app = express();

connectDB();  // <-- MUST BE CALLED BEFORE ROUTES

const corsOption = {
  origin: 'http://localhost:3000',
  credentials: true
};
app.use(cors(corsOption));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/public', express.static(path.join(process.cwd(), 'public')));

apiRoutes(app);

app.listen(PORT, () => {
  console.log(`Worker ${process.pid} running at http://localhost:${PORT}`);
});