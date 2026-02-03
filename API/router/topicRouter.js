import express from 'express';
const router = express.Router();

import * as topicController from '../controller/topicController.js';

router.post("/save", topicController.save);
router.get("/fetch", topicController.fetch);

export default router;