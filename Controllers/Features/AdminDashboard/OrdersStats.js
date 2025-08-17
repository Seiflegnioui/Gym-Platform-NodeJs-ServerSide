const { Order } = require("../../../Models/Orders");
const { User } = require("../../../Models/User");

const getOrdersAndAccountsStats = async (req, res) => {
    const { date } = req.query;

    try {
        const dateRegex = /^(0[1-9]|1[0-2])\/(2023|20[2-2][3-9]|20[3-9][0-9]|20[2][4-9])$/;
        
        if (!dateRegex.test(date)) {
            return res.status(400).json({ error: "Invalid date format. Use MM/YYYY from 01/2023 to 12/currentYear." });
        }
        let [month, year] = date.split('/').map(Number);
        monthJsForm = month - 1

        let startOfMonth = monthJsForm === 0
            ? new Date(year - 1, 11, 1) 
            : new Date(year,monthJsForm - 1, 1);  
        let endOfMonth = new Date(year, monthJsForm, 0);  

        const thisMonthOrders = await Order.countDocuments({
            createdAt: { $gte: startOfMonth, $lte: endOfMonth }
        });
        const thisMonthUsers = await User.countDocuments({
            createdAt: { $gte: startOfMonth, $lte: endOfMonth }
        });

     
        let MonthPrev = startOfMonth.getMonth(); 
        let YearPrev = startOfMonth.getFullYear(); 
        
        let startOfPreviousMonth = MonthPrev === 0 ? new Date(YearPrev - 1, 11, 1)  : new Date(YearPrev,MonthPrev - 1 , 1) 
        let endOfPreviousMonth = startOfMonth;

        const previousMonthOrders = await Order.countDocuments({
            createdAt: { $gte: startOfPreviousMonth, $lte: endOfPreviousMonth }
        });
        const previousMonthUsers = await User.countDocuments({
            createdAt: { $gte: startOfPreviousMonth, $lte: endOfPreviousMonth }
        });

        const MonthBeforePrev = startOfPreviousMonth.getMonth(); 
        const YearBeforePrev = startOfPreviousMonth.getFullYear(); 

        let startOfBeforePreviousMonth =  MonthBeforePrev === 0 ? new Date(YearBeforePrev, 11, 1)  :  new Date(YearBeforePrev, MonthBeforePrev - 2, 1);
        let endOfBeforePreviousMonth = startOfPreviousMonth;

        const beforePreviousMonthOrders = await Order.countDocuments({
            createdAt: { $gte: startOfBeforePreviousMonth, $lte: endOfBeforePreviousMonth }
        });
        const beforePreviousMonthUsers = await User.countDocuments({
            createdAt: { $gte: startOfBeforePreviousMonth, $lte: endOfBeforePreviousMonth }
        });

        // Return the statistics
        res.json([
            ["Year/Month", "Orders", "User Accounts"],
            [`${YearBeforePrev}/${MonthBeforePrev + 1}`, beforePreviousMonthOrders, beforePreviousMonthUsers], // Fix for 0-based months
            [`${YearPrev}/${MonthPrev + 1}`, previousMonthOrders, previousMonthUsers],  // Fix for 0-based months
            [`${year}/${month}`, thisMonthOrders, thisMonthUsers]
        ]);

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error });
    }
};

module.exports = { getOrdersAndAccountsStats };
