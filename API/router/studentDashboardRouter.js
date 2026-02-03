import express from 'express';
const router = express.Router();

import * as studentDashboardController from '../controller/studentDashboardController.js';

router.get("/fetch", studentDashboardController.getDashboardData);

export default router;