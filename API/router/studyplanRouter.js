import express from 'express';
const router = express.Router();

import * as studyplanController from '../controller/studyplanController.js';

router.post("/save", studyplanController.save);
router.get("/fetch", studyplanController.fetchPlan);
router.get("/topics", studyplanController.fetchPlanTopics);

export default router;