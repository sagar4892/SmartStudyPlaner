import express from 'express';
const router = express.Router();

import * as classController from '../controller/classController.js';

router.post("/save", classController.save);
router.get("/fetch", classController.fetch);

export default router;