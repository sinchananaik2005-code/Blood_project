const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  getDonorListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
} = require("../controllers/adminController");
const adminMiddleware = require("../middlewares/adminMiddleware");

//ROUTER OBJECT
const router = express.Router();

//ROUTES

//GET || DONOR LIST
router.get(
  "/donor-list",
  authMiddleware,
  adminMiddleware,
  getDonorListController,
);

//GET || HOSPITAL LIST
router.get(
  "/hospital-list",
  authMiddleware,
  adminMiddleware,
  getHospitalListController,
);

//GET || ORG LIST
router.get("/org-list", authMiddleware, adminMiddleware, getOrgListController);

//DELETE || DONOR
router.delete(
  "/delete-donor/:id",
  authMiddleware,
  adminMiddleware,
  deleteDonorController,
);

//EXPORT
module.exports = router;
