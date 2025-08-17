const { getOrdersAndAccountsStats } = require('../../Controllers/Features/AdminDashboard/OrdersStats');
const router = require('express').Router();

router.get('/getOrdersAndAccountsStats',getOrdersAndAccountsStats)

module.exports.AdminStatsRouter=router



