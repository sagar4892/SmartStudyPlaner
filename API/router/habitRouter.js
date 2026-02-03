import express from 'express';
const router = express.Router();

import * as habitController from '../controller/habitController.js';

router.post("/save", habitController.addHabit);
router.get("/fetch/:studentId", habitController.getTodayHabit);
router.patch("/edit-habit", habitController.editHabit);
router.get("/fetch-history", habitController.habitHistory);
router.get("/habit-analytics", habitController.habitAnalytics);

export default router;