require("dotenv").config();
const express = require("express");
const app = express();
const connect = require("./src/config/connection");
const cookieParser = require("cookie-parser");
const router = require("./src/Router/UserRoute");
const { Chatgpt_Generator } = require("./src/services/geminy.io");
const Port = process.env.PORT || 8080;
//====middle-ware===
app.use(express.json());
app.use(cookieParser());
app.use("/", router);
//=====socket.io========
const { Server } = require("socket.io");
const { createServer } = require("http");

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  const chat_History = [];

  socket.on("ai-message", async (data) => {
    try {
      console.log("Received:", data);

      chat_History.push({
        role: "user",
        parts: [{ text: data }],
      });

      const response = await Chatgpt_Generator(chat_History);

      chat_History.push({
        role: "model",
        parts: [{ text: response }],
      });

      console.log("Sending AI response...");
      socket.emit("ai-response-diya", response);
    } catch (err) {
      console.error(err);
      socket.emit("ai-response-diya", "AI error occurred");
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

//======connect=========
connect().then(() =>
  httpServer.listen(Port, () => {
    console.log(`server connect successfully ${Port}`);
  }),
);
