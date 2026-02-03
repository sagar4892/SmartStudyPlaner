import express from 'express';
const router = express.Router();

import * as taskController from '../controller/taskController.js';

router.post("/save", taskController.save);
router.get("/fetch", taskController.fetch);
router.patch("/update/:id", taskController.updateStatus);
router.get("/filter", taskController.fetchByCategory);

export default router;