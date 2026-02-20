import {
  getAllOrdersService,
  getOrderByIdService,
  deleteOrderByIdService,
  createOrderService,
  updateOrderByIdService
} from '../services/orders.service.js'

export const getOrders = async (req, res) => {
  const { httpStatus, message, data } = await getAllOrdersService()

  res.status(httpStatus).json({ message, data })
}

export const getOrderById = async (req, res) => {
  const { httpStatus, message, data } = await getOrderByIdService(req.params.id)

  res.status(httpStatus).json({ message, data })
}

export const createOrder = async (req, res) => {
  const { httpStatus, message, data } = await createOrderService(req.body)

  res.status(httpStatus).json({ message, data })
}

export const updateOrderById = async (req, res) => {
  const { httpStatus, message, data } = await updateOrderByIdService(req.params.id, req.body)

  res.status(httpStatus).json({ message, data })
}

export const deleteOrderById = async (req, res) => {
  const { httpStatus, message } = await deleteOrderByIdService(req.params.id)


  res.status(httpStatus).json({ message })
}
