const { Notification } = require("../Models/Notification");

const notifyOrder = async (order) => {
    const { n_command, createdAt, supplements = [], materials = [], user, address, city, region, country, postal, phone } = order;


    try {
        const title = "Your Order is Successfully Added!";
        const content = `We are very honored to have your order. You ordered ${supplements.length} supplements and ${materials.length} materials. Here is your command number: ${n_command}`;

        const notification = new Notification({
            title,
            content,
            user: order.user,
            documment: `http://localhost:8000/public/orders/${order.n_command}.pdf`
        });

        await notification.save();

        console.log('Notification sent successfully.');
    } catch (error) {
        console.error('Error notifying user:', error);
    }
};

const ApproveOrderNotification = async (order) => {
    const { n_command, createdAt, supplements = [], materials = [], user, address, city, region, country, postal, phone } = order;

    console.log(supplements.length, materials.length, n_command, user._id)

    try {
        const title = "Your Order is Successfully Approved!";
        const content = `We are very honored to have your order. You ordered ${supplements.length} supplements and ${materials.length} materials. Here is your command number: ${n_command} is approved`;

        const notification = new Notification({
            title,
            content,
            user: user._id,
            document: `http://localhost:8000/orders/${n_command}.pdf`
        });

        await notification.save();

        console.log('Notification sent successfully.');
    } catch (error) {
        console.error('Error notifying user:', error);
    }
};
const getMyNotifications = async (req, res) => {
    const userId = req.user._id; 

    try {
        const notifs = await Notification.find({
            $or: [{ user: userId }, { user: null }]
        }).sort({ createdAt: -1 });

        res.status(200).json(notifs);
    } catch (err) {
        res.status(500).json({ error: err.message }); 
    }
};


const Markseen = async(req,res)=>{
    try {
        const {id} = req.params;
        const data = await Notification.findByIdAndUpdate({_id:id},{$set:{
            "seen":true
        }},{new:true})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json(error)
        
    }
}

module.exports = { notifyOrder, ApproveOrderNotification, getMyNotifications,Markseen };
