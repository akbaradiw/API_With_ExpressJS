const dbPool = require ('../config/database');

const getAllProducts = () => {
    const SQLQuery = 'SELECT * FROM products';
  
    return dbPool.execute(SQLQuery);
}

const createNewProducts = (body) => {
    const SQLQuery = `INSERT INTO products (name, type, quantity, price) 
    VALUES ('${body.name}' , '${body.type}', '${body.quantity}', '${body.price}')`;

        return dbPool.execute(SQLQuery);

}

const updateProducts = (body, idproducts) => {
    const SQLQuery = `UPDATE users SET name='${body.name}', type='${body.type}', quantity='${body.quantity}', price='${body.price}'
    WHERE idproducts=${idproducts}`

        return dbPool.execute(SQLQuery);

}

const deleteProducts = (idproducts) => {
    const SQLQuery = `DELETE FROM users WHERE idproducts=${idproducts}`;

    return dbPool.execute(SQLQuery);
}

module.exports = { getAllProducts, createNewProducts, updateProducts, deleteProducts}