import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8088 });
let UserCount = 0;
let allsockets: WebSocket[] = [];
wss.on("connection", (socket) => {
  allsockets.push(socket);
  // console.log("user connected!")
  UserCount = UserCount + 1;
  console.log("user connected #", UserCount);
  socket.on("message", async (message) => {
    console.log("user message is ", message.toString());
    allsockets.forEach((socket) => {
      socket.send(message.toString());
    });
  });
  socket.on("disconnect", () => {
    allsockets = allsockets.filter((x) => x != socket);
  });
});
