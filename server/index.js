import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import router from "./router.js";
import { initSocket } from "./socket/socketHandler.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
const PORT = 5000;

app.use("/api", router);

const server = app.listen(PORT, () =>
  console.log(`Server started on http://localhost:${PORT}`)
);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

initSocket(io);
