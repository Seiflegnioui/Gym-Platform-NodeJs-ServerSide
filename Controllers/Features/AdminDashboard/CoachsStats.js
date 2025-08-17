const { Coach } = require("../../../Models/Coachs");

const getCoachsStats = async()=>{
    const activeCoachs =  await Coach.find({$ne:{password:null}})
    const RequestedCoachs =  await Coach.find({$eq:{password:null}})
}