const express = require('express');

const ProductsController = require('../controller/products.js');
const router = express.Router();

router.get('/' , ProductsController.getAllProducts);

router.post('/', ProductsController.createNewProducts);

router.patch('/:idproducts', ProductsController.updateProducts);

router.delete('/:idproducts', ProductsController.deleteProducts);

module.exports = router;