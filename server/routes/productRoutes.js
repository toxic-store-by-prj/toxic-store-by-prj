const express = require("express");

const router = express.Router();


// ======================================
// MIDDLEWARE
// ======================================

const upload = require("../middleware/upload");


// ======================================
// CONTROLLERS
// ======================================

const {

  getProducts,

  getProduct,

  addProduct,

  updateProduct,

  deleteProduct,

} = require("../controllers/productController");




// ======================================
// PRODUCT ROUTES
// ======================================


// GET ALL PRODUCTS
// GET /api/products

router.get(
  "/",
  getProducts
);




// GET SINGLE PRODUCT
// GET /api/products/:id

router.get(
  "/:id",
  getProduct
);




// CREATE PRODUCT
// POST /api/products
// Image Field Name: image

router.post(
  "/",
  upload.single("image"),
  addProduct
);




// UPDATE PRODUCT
// PUT /api/products/:id
// Image Field Name: image

router.put(
  "/:id",
  upload.single("image"),
  updateProduct
);




// DELETE PRODUCT
// DELETE /api/products/:id

router.delete(
  "/:id",
  deleteProduct
);



module.exports = router;