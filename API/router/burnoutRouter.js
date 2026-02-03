import express from 'express';
const router = express.Router();

import * as burnoutController from '../controller/burnoutController.js';

router.post("/calculate", burnoutController.save);
router.get("/fetch-burnout-history", burnoutController.burnoutHistory);
router.get("/burnout-analytics", burnoutController.burnoutAnalytics);

export default router;