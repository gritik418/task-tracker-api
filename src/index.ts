import "dotenv/config";
import cors from "cors";
import express from "express";
import connectToDB from "./database/index.js";
import taskRoutes from "./routes/task.routes.js";

const app = express();
const port = process.env.PORT || 8000;

connectToDB();

app.use(
  cors({
    origin: process.env.CLIENT_URL!,
  }),
);
app.use(express.json());

app.use("/api/tasks", taskRoutes);

app.listen(port, () => {
  console.log(`App served at port: ${port}`);
});
