import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8088 });
let UserCount = 0;
interface User {
  socket: WebSocket;
  room: string;
}
let allsockets: User[] = [];
wss.on("connection", (socket) => {
  socket.on("message", (message: string) => {
    let parsedMessage = JSON.parse(message);
    if (parsedMessage.type === "join") {
      console.log("a user joined room", parsedMessage.payload.roomId);
      allsockets.push({
        socket: socket,
        room: parsedMessage.payload.roomId,
      });
    }
    if (parsedMessage.type === "chat") {
      console.log("a user is chatting in room ", parsedMessage.payload.roomId);
      const currentUserRoom = allsockets.find((x) => x.socket == socket)?.room;
      const usersInRoom = allsockets.filter(
        (user) => user.room == currentUserRoom,
      );
      usersInRoom.forEach((user) => {
        if (user.socket !== socket) {
          user.socket.send(parsedMessage.payload.message);
        }
      });
    }
  });
  socket.on("close", () => {
    allsockets = allsockets.filter((user) => user.socket !== socket);
  });
});
