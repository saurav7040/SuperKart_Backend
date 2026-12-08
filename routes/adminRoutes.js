const express = require("express");
const router = express.Router();
const adminAuthMiddleware = require("../middleware/adminAuthMiddleware");
const adminController = require("../controllers/adminController");

// Public Admin Auth Routes
router.post("/auth/login", adminController.adminLogin);

// Protected Admin Routes (Requires Admin JWT Token)
router.use(adminAuthMiddleware);

router.get("/auth/me", adminController.getAdminMe);
router.post("/auth/change-password", adminController.changeAdminPassword);
router.get("/dashboard", adminController.getAdminDashboard);
router.get("/users", adminController.getAdminUsers);
router.patch("/users/:id/status", adminController.updateUserStatus);
router.get("/products", adminController.createAdminProduct);
router.post("/products", adminController.createAdminProduct);
router.put("/products/:id", adminController.updateAdminProduct);
router.delete("/products/:id", adminController.deleteAdminProduct);
router.patch("/products/:id/status", adminController.updateProductStatus);

// Admin Banner Management Routes
router.get("/banners", adminController.getAdminBanners);
router.post("/banners", adminController.createAdminBanner);
router.delete("/banners/:id", adminController.deleteAdminBanner);

// Admin Contest Management & Multi-Winner Draw Routes
router.get("/contests", adminController.getAdminContests);
router.post("/contests", adminController.createAdminContest);
router.put("/contests/:id/extend", adminController.extendAdminContest);
router.delete("/contests/:id", adminController.deleteAdminContest);
router.get("/contests/:id/participants", adminController.getContestParticipants);
router.put("/contests/:id/max-winners", adminController.updateContestMaxWinners);
router.post("/contests/:id/trigger-draw", adminController.triggerContestDraw);

router.get("/orders", adminController.getAdminOrders);
router.get("/referrals", adminController.getAdminReferrals);
router.post("/referrals/payout", adminController.manualPayoutReferral);

// System Settings Routes
router.get("/settings", adminController.getAdminSettings);
router.put("/settings", adminController.updateAdminSettings);

module.exports = router;
