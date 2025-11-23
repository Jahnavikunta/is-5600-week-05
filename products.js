const fs = require('fs').promises
const path = require('path')
const cuid = require('cuid')
const db = require('./db')

// Product model
const Product = db.model('Product', {
  _id: { type: String, default: cuid },
  description: { type: String },
  alt_description: { type: String },
  likes: { type: Number, required: true },
  urls: {
    regular: { type: String, required: true },
    small: { type: String, required: true },
    thumb: { type: String, required: true },
  },
  links: {
    self: { type: String, required: true },
    html: { type: String, required: true },
  },
  user: {
    id: { type: String, required: true },
    first_name: { type: String, required: true },
    last_name: { type: String },
    portfolio_url: { type: String },
    username: { type: String, required: true },
  },
  tags: [
    {
      title: { type: String, required: true },
    }
  ],
})

/**
 * List products
 */
async function list(options = {}) {
  const { offset = 0, limit = 25, tag } = options

  const query = tag
    ? { tags: { $elemMatch: { title: tag } } }
    : {}

  const products = await Product.find(query)
    .sort({ _id: 1 })
    .skip(Number(offset))
    .limit(Number(limit))

  return products
}

/**
 * Get a single product
 */
async function get(_id) {
  const product = await Product.findById(_id)
  return product
}

/**
 * Create a product
 */
async function create(fields) {
  const product = new Product(fields)
  await product.save()
  return product
}

/**
 * Edit a product
 */
async function edit(_id, change) {
  const product = await Product.findById(_id)
  if (!product) return null

  Object.assign(product, change)
  await product.save()

  return product
}

/**
 * Delete a product
 */
async function destroy(_id) {
  return await Product.deleteOne({ _id })
}

module.exports = {
  list,
  get,
  create,
  edit,
  destroy
}

