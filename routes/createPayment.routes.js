const router = require("express").Router()
const auth = require("../middlewares/auth.middleware")
const asyncHandler = require("../middlewares/asyncHandler")
const paymentCtrl = require("../controllers/payment.controller")

router.post("/create-payment", auth, asyncHandler(paymentCtrl.createCollect))
router.get("/payments/status/:collect_request_id", auth, asyncHandler(paymentCtrl.getPaymentStatus));

module.exports = router
