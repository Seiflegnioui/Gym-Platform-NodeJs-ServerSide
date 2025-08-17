let io;
let socket;

const setNotifIO = (ioInstance) => {
    io = ioInstance;
};

const setNotifSocket = (SocketInstance) => {
    socket = SocketInstance;
};

const getNotifIO = () => {
    if (!io) {
        throw new Error('Socket.IO instance is not initialized');
    }
    return io;
};

const getNotifSocket = () => {
    if (!socket) {
        throw new Error('Socket instance is not initialized');
    }
    return socket;
};

module.exports = {
    setNotifIO,
    getNotifIO,
    setNotifSocket,
    getNotifSocket
};
