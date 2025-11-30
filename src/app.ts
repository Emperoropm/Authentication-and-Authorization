import express from "express";
import AuthRouter from "./routes/auth.route";
import AssignmentRouter from "./routes/assignment.route";
import { errorHandler } from "./middleware/errorhandler";
const app = express();

app.use(express.json());

app.use("/auth",AuthRouter);
app.use("/assignments",AssignmentRouter);
app.use(errorHandler);

export default app;

