const express = require('express');
const cors = require('cors');
const path = require('path');
const { CoachRouter } = require('./Routes/Coachs');
const { UserRouter } = require('./Routes/User');
const { SupRouter } = require('./Routes/Supliments');
const { MaterialRouter } = require('./Routes/Material');
const { MaterialCatRouter } = require('./Routes/MaterialCategories');
const { CardRouter } = require('./Routes/Card');
const { OrderRouter } = require('./Routes/Order');
const { parsed } = require('dotenv').config();
const NotificationSocket = require('./NotificationSocket');
const { NotificationRouter } = require('./Routes/Notification');
const auth = require('./middlewares/AuthMiddleware');
const CustumLogger = require('./logs/CustumLogger');
const startup = require('./app/startup');
const { setNotifIO } = require('./NotifSocket');
const { PostRouter } = require('./Routes/Posts');
const { CommentsRouter } = require('./Routes/Comments');
const { AdminStatsRouter } = require('./Routes/Admin/Stats');
const { admin } = require('./middlewares/AdminMiddleware');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(cors({
    origin: parsed.APP_CLIENT_URI,
    exposedHeaders: 'Authorization',
}));

app.use("/coach", CoachRouter);
app.use("/admin/stats" ,AdminStatsRouter);

app.use("/comment", CommentsRouter);
app.use("/post", PostRouter);
app.use("/Auth", UserRouter);
app.use("/notifications", auth, NotificationRouter);
app.use("/suplements", SupRouter);
app.use('/materialcategory', MaterialCatRouter);
app.use('/material', MaterialRouter);
app.use('/card', CardRouter);
app.use('/order', OrderRouter);

startup(app).then(server => {
    const io = require("socket.io")(server, {
        cors: {
            origin: ["*"],
            methods: ["GET", "POST"],
            credentials: true

        }
    });


    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);
    
        socket.on('join_room', (userId) => {
            console.log(`User with ID ${userId} joined the room`);
            socket.join(userId);
        });

        socket.on('notify_user_approved_order', (userId) => {
            socket.to(userId).emit("new_notification")
            console.log("notification sent!")

        });
    
        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
    


});

process.on('uncaughtException', (ex) => {
    CustumLogger('UncaughtException', 'GlobalCode', ex, new Date());
});
