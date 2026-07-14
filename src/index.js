require('dotenv').config();
const express = require ('express');
const PORT = process.env.PORT || 5000;

const usersRoutes = require('./routes/users');
const productsRoutes = require('./routes/products');

const middlewareLogRequest = require('./middleware/logs')

const app = express();

app.use(middlewareLogRequest);
app.use(express.json());

app.use('/users', usersRoutes);
app.use('/products', productsRoutes);

app.listen(PORT, ()=> {console.log(`server berhasil dirunning di port ${PORT}`)})