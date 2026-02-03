import express from 'express';
const router = express.Router();

import * as timetableController from '../controller/timetableController.js';

router.post("/generate", timetableController.generateTimetable);
router.get("/fetch", timetableController.fetchTimetable);

export default router;