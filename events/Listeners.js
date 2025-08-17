const { ShopingCard } = require("../Models/ShopingCard");
const EventEmitter = require('events')

const emitter = new EventEmitter()

emitter.on("DELETE_CARD",async(id)=>{
    try {
        await ShopingCard.findByIdAndDelete({_id:id});
        console.log("delete_card...")
    } catch (error) {
        console.log('error on delteion')
    }
})
module.exports.emitter = emitter
