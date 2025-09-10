import express, { urlencoded } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import dotenv from "dotenv"
import connectDB from "./utils/db.js";
import userRouter from "./routes/user.router.js";
import http from "http";
import { Server } from "socket.io";
import postRouter from "./routes/post.route.js";
import messagerouter from "./routes/message.route.js";



dotenv.config({});


const app = express();
const port =process.env.PORT ||8000;
const server =http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }
});

app.set("io",io);


//middlewarre
app.use(express.json());
app.use(cookieParser());
app.use(urlencoded({extended:true}));
//means it can handle nested object //(see example)

//CORS setup
const corsOption={
    origin:'http://localhost:5173',
    credentials:true
}
app.use(cors(corsOption));

app.use("/api/v1/user",userRouter);
app.use("/api/v1/message",messagerouter);
app.use("/api/v1/post",postRouter);



//testing
app.get('/',(req,res)=>{
    return res.status(200).json({
        message:"I'm coming from backend",
        success:true
    });
});


//Socket work
const onlineUsers = new Map();


io.on("connection", (socket) => {
  socket.on("register", (userId) => {
    socket.join(userId);
    onlineUsers.set(userId, socket.id);
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });

  socket.on("typing", ({ chatId, userId }) => {
    socket.to(chatId).emit("typing", { userId });
  });

  socket.on("stopTyping", ({ chatId, userId }) => {
    socket.to(chatId).emit("stopTyping", { userId });
  });

  socket.on("messageSeen", ({ messageId, userId }) => {
    socket.broadcast.emit("messageSeen", { messageId, userId });
  });

  socket.on("disconnect", () => {
    for (const [uid, sid] of onlineUsers) {
      if (sid === socket.id) {
        onlineUsers.delete(uid);
        break;
      }
    }
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
});


server.listen(port,()=>{
    connectDB();
    console.log(`server listen at port ${port}`)
})
