// const { setNotifSocket } = require("./NotifSocket");
// const { instrument } = require('@socket.io/admin-ui');

// module.exports = (namespace) => {
//     NotificationSocket = namespace;

//     // Optional: Add middleware for authentication or other purposes
//     // NotificationSocket.use((socket, next) => {
//     //     if (authenticated) {
//     //         next();
//     //     } else {
//     //         next(new Error("Unauthenticated"));
//     //     }
//     // });

//     instrument(NotificationSocket, { auth: false });

    
//     NotificationSocket.on('connection', (socket) => {
//         console.log('User connected:', socket.id);
//         setNotifSocket(socket);

//         socket.on('join-room',room =>{

//             socket.join(room)
//             console.log("joined room " + room);
            
//         })
//         socket.on('disconnect', () => {
//             console.log('User disconnected');
//         });
//     });
// };
