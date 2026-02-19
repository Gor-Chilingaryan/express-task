import express from 'express'
import { deleteOrderById, getOrderById, getOrders, createOrder, updateOrderById } from '../controllers/orders.controller.js'

const router = express.Router()

router.get('/orders', getOrders)

router.get('/orders/:id', getOrderById)

router.post('/orders', createOrder)

router.put('/orders/:id', updateOrderById)

router.delete('/orders/:id', deleteOrderById)

export default router
