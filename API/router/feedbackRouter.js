import express from 'express';
const router = express.Router();

import * as feedbackController from '../controller/feedbackController.js';

router.post("/save", feedbackController.save);

export default router;