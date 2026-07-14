const ProductsModel = require('../models/products')

const getAllProducts = async (req, res) => {

    try {
    const [data] = await ProductsModel.getAllProducts();
    res.json({
        message: 'GET all Products success',
        data:data
    })
}   catch (error) {
    res.status(500).json({
        message: 'Server Error',
        serverMessage: error,
    })
}


}


const createNewProducts = async (req, res) => {
    console.log(req.body)
    const {body} = req;
    try {
        await UsersModel.createNewProducts(body);
        res.json({
        message: 'Create New Products success',
        data: req.body
    })
    } catch (error) {
        res.status(500).json({
        message: 'Server Error',
        serverMessage: error,
    }) 
    }

}

const updateProducts = async (req, res) => {
    const {idproducts} = req.params;
    const {body} = req;
    console.log('idproducts:', idproducts);
try {
    await ProductsModel.updateProducts(body, idproducts); 
    res.json({
        message: 'UPDATE products success' ,
        data: {
            idproducts: idproducts,
            ...body
        },
    })
} catch (error) {
    res.status(500).json({
        message: 'Server Error',
        serverMessage: error,
    }) 
}

}

const deleteProducts = async (req, res) => {
    const {idproducts} = req.params;

    try {
        await ProductsModel.deleteProducts(idproducts);
        res.json({
            message: 'DELETE products success',
            data:null
        })
    } catch (error) {
        res.status(500).json({
        message: 'Server Error',
        serverMessage: error,
    }) 
    }
}

module.exports = {
    getAllProducts,
    createNewProducts,
    updateProducts,
    deleteProducts
}