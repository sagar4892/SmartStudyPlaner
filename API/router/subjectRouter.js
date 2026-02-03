import express from 'express';
const router = express.Router();

import * as subjectController from '../controller/subjectController.js';

router.post("/save", subjectController.save);
router.get("/fetch", subjectController.fetch);

export default router;