import { getReply, autoRepliesFunction } from "../data/responses.js";

const userTimers = {};

export function initSocket(io) {
  io.on("connection", (socket) => {
    console.log("Клієнт підключився!");

    socket.on("join", (botName) => {
      const room = `${socket.id}_${botName}`;
      socket.join(room);

      socket.emit("joined", "З'єднання встановлено!");

      console.log("Клієнт приєднався до кімнати:", room);
    });

    socket.on("chatMessage", (msg, botName) => {
      if (!botName) return;
      console.log("Повідомлення від клієнта:", msg, botName);

      const reply = getReply(msg, botName.toString());
      const room = `${socket.id}_${botName}`;

      if (userTimers[room]) {
        clearTimeout(userTimers[room]);
      }

      userTimers[room] = setTimeout(() => {
        const autoReply = autoRepliesFunction(botName.toString());
        io.to(room).emit("botReply", {
          type: "botReply",
          message: autoReply,
          botName: botName,
        });

        delete userTimers[room];
      }, 300000);

      io.to(room).emit("botReply", {
        type: "typing",
        botName,
      });

      const minDelay = 700;
      const maxDelay = 5000;
      const randomDelay =
        Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;

      setTimeout(() => {
        io.to(room).emit("botReply", {
          type: "botReply",
          message: reply,
          botName: botName,
        });
      }, randomDelay);
    });

    socket.on("error", (err) => {
      console.error("Виникла помилка", err);
    });

    socket.on("disconnect", () => {
      console.log("Користувач вікдлючився:", socket.id);
    });
  });
}
