import express from 'express';
import cors from 'cors';
import path from 'path';
const app = express();

// to load router configuretion connect rout files...
import userRouter from './router/userRouter.js';
import classRouter from './router/classRouter.js';
import subjectRouter from './router/subjectRouter.js';
import topicRouter from './router/topicRouter.js';
import studyplanRouter from './router/studyplanRouter.js';
import taskRouter from './router/taskRouter.js';
import habitRouter from './router/habitRouter.js';
import burnoutRouter from './router/burnoutRouter.js';
import timetableRouter from './router/timetableRouter.js';
import studentDashboardRouter from './router/studentDashboardRouter.js';
import feedbackRouter from './router/feedbackRouter.js';

// to load configuration cors...
app.use(cors());

// to load configuretions of body-parser...
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({extended:true}));

// to check upcomming requeest use application level middilware...
app.use("/user", userRouter);
app.use("/class", classRouter);
app.use("/subject", subjectRouter);
app.use("/topic", topicRouter);
app.use("/studyplan", studyplanRouter);
app.use("/task", taskRouter);
app.use("/habit", habitRouter);
app.use("/burnout", burnoutRouter);
app.use("/timetable", timetableRouter);
app.use("/student-dashboard", studentDashboardRouter);
app.use("/feedback", feedbackRouter);

app.listen(3001);
console.log("Server Listen at Port:http://localhost:3001");