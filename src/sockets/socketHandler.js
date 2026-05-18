module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("User Connected");

    socket.on("join-room", (roomId) => {

      socket.join(roomId);

      console.log(`User joined room: ${roomId}`);

    });

    socket.on("send-message", (data) => {

      io.to(data.roomId).emit("receive-message", data);

    });

    socket.on("typing", (data) => {

      socket.to(data.roomId).emit("user-typing", data);

    });

    socket.on("disconnect", () => {

      console.log("User Disconnected");

    });

  });

};