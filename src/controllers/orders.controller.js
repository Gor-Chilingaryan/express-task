import {
  getAllOrdersService,
  getOrderByIdService,
  deleteOrderByIdService,
  createOrderService,
  updateOrderByIdService
} from '../services/orders.service.js'
import ordersStatuses from '../config/ordersStatus.js'

export const getOrders = (req, res) => {
  const { httpStatus, message, data } = getAllOrdersService()

  res.status(httpStatus).json({ message, data })
}

export const getOrderById = (req, res) => {
  const { httpStatus, message, data } = getOrderByIdService(req.params.id)

  res.status(httpStatus).json({ message, data })
}

export const createOrder = (req, res) => {
  const { httpStatus, message, data } = createOrderService(req.body)

  res.status(httpStatus).json({ message, data })
}

export const updateOrderById = (req, res) => {
  const { httpStatus, message, data } = updateOrderByIdService(req.params.id, req.body)

  res.status(httpStatus).json({ message, data })
}

export const deleteOrderById = (req, res) => {
  const { httpStatus, message } = deleteOrderByIdService(req.params.id)

  res.status(httpStatus).json({ message })
}

