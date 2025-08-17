const { emitter } = require("../events/Listeners")
const { ShopingCard } = require("../Models/ShopingCard")
const { Order } = require("../Models/Orders")
const { notifyOrder,ApproveOrderNotification } = require("./NotificationController")
const { Supupdate } = require("./SupController")
const { Supplements } = require("../Models/Suplements")
const PDF = require('html-pdf')
const path = require("path")
const OrderPDF = require("./Features/PDFGenerators/OrderPDF")
const { Material } = require("../Models/Material")
const { getIo, getNotifIO, getNotifSocket } = require("../NotifSocket")

const OrderIndex = async (req, res) => {
    try {
        const orders = await Order.find({approved:false}).populate('user')
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json(error)
    }

}

const myOrders = async (req, res) => {
    try {
        const orders = await Order.find({user:req.user.id}).populate('user')
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json(error)
    }

}

const OrderDelete = async (id) => {
    try {
        const orders = await Order.findByIdAndDelete({ _id: id })
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json(error)
    }

}

const OrderApproved = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { $set: { approved: req.body.approved } },
            { new: true }
        ).populate("user");
        const {supplements = [], materials=[] } = order

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (!req.body.approved) {
            try {
                await OrderDelete(order._id);
            } catch (error) {
                return res.status(500).json({ error: 'Failed to delete order' });
            }
        } else {
            const pdfpath = path.resolve(__dirname, '..', 'public', 'orders');
            const pdfFilePath = path.join(pdfpath, `${order.n_command}.pdf`);

            console.log(pdfFilePath);

            PDF.create(OrderPDF(order), {}).toFile(pdfFilePath, (err) => {
                if (err) {
                    console.error('Error creating PDF:', err);
                    throw err;
                } else {
                    console.log('PDF created successfully:');
                }
            });
            if (supplements.length !== 0) {
                for (const sup of supplements) {
                    try {
                        await Supplements.updateOne(
                            { _id: sup._id },
                            { $inc: { qty: -sup.qty } },
                        );
                    } catch (error) {
                        return res.status(500).json({ error: `Failed to update supplement ${sup._id}` });
                    }
                }
            }
            if (materials.length !== 0) {
                for (const mat of materials) {
                    try {
                        await Material.updateOne(
                            { _id: mat._id },
                            { $inc: { qty: -mat.qty } },
                        );
                    } catch (error) {
                        return res.status(500).json({ error: `Failed to update material ${mat._id}` });
                    }
                }
            }
        }
        console.log("order added!")
        await ApproveOrderNotification(order);
        console.log("notification added!")
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};


const OrderPost = async (req, res) => {
    try {

        const card= await ShopingCard.findOne({ user: req.user._id });
        if (!card) {
            res.status(403).send("No Shopping Card found for this user");
            return;
        }


        const n_command = new Date().getTime().toString()
        const order = await new Order({
            n_command,
            supplements:card.supplements,
            materials:card.materials,
            city: req.body.city,
            country: req.body.country,
            region: req.body.region,
            postal: req.body.postal,
            phone: req.body.phone,
            user: req.user._id,
            address: req.body.address,
        }).save()

        emitter.emit("DELETE_CARD", card._id);
        await notifyOrder(order)
        res.status(200).json(card.supplements)

    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
}



module.exports = { OrderIndex, OrderPost, OrderApproved,myOrders }