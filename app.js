const express = require('express')
const app = express()

const api = require('./api')
const middleware = require('./middleware')
const bodyParser = require('body-parser')

// Middleware
app.use(bodyParser.json())
app.use(middleware.handleErrors)

// Set the port
const port = process.env.PORT || 3000

// Product routes
app.get('/products', api.listProducts)
app.get('/products/:id', api.getProduct)
app.post('/products', api.createProduct)
app.put('/products/:id', api.editProduct)
app.delete('/products/:id', api.deleteProduct)

// Order routes
app.get('/orders', api.listOrders)
app.post('/orders', api.createOrder)
app.put('/orders/:id', api.editOrder)
app.delete('/orders/:id', api.deleteOrder)

// Start server (ONLY ONCE)
app.listen(port, () =>
  console.log(`Server listening on port ${port}`)
)
