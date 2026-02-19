import fs from 'fs/promises'
import httpStatuses from '../config/httpStatuses.js'
import ordersStatuses from '../config/ordersStatus.js'

let data = JSON.parse(await fs.readFile('./src/dataAcsess/db.json', 'utf8'))

const { OK, CREATED, BAD_REQUEST, NOT_FOUND, INTERNAL_SERVER_ERROR } = httpStatuses


export const getAllOrdersService = (orderMin = 3300, orderMax = 1e6, orderStatus = 'all') => {
  const filteredDate = data.filter(order => {
    const { status, totalAmount } = order

    if ((status === orderStatus || orderStatus === 'all') && totalAmount > orderMin && totalAmount < orderMax) {
      return order
    }
  })

  return { httpStatus: OK, message: 'Orders found', data: filteredDate }
}

export const getOrderByIdService = (id) => {
  const order = data.find(order => order.id === id)

  if (order) {
    return { httpStatus: OK, message: 'Order found', data: order }
  }

  return { httpStatus: NOT_FOUND, message: 'Order not found', data: null }
}

export const createOrderService = (order) => {
  checkOrderValidity(order)

  const newOrder = {
    "id": `ord_${Math.random().toString().slice(2, 7)}`,
    "userId": `user_${Math.random().toString().slice(2, 5)}`,
    "items": order,
    "totalAmount": order.reduce((acc, item) => acc += item.price, 0),
    "status": "pending",
    "createdAt": new Date().toISOString()
  }
  data.push(newOrder)

  return { httpStatus: CREATED, message: 'Order created', data: newOrder }

}

export const updateOrderByIdService = (id, order) => {
  const { status, items } = order

  const orderIndex = data.findIndex(order => order.id === id)
  let orderDate = data[orderIndex]
  const orderDateStatusIndex = ordersStatuses
    .findIndex(item => orderDate.status === item.orderStatus)

  const updatedOrderStatusIndex = ordersStatuses.findIndex(item => item.orderStatus === status)

  if (updatedOrderStatusIndex < orderDateStatusIndex) {
    return { httpStatus: BAD_REQUEST, message: 'You cannot update the order status ', data: null }
  }

  orderDate.status = status
  orderDate.items = items
  orderDate.totalAmount = items.reduce((acc, item) => acc += item.price, 0)

  return { httpStatus: OK, message: 'Order updated', data: orderDate }
}

export const deleteOrderByIdService = (id) => {
  const orderIndex = data.findIndex(order => order.id === id && order.status === 'pending')
  const deletedOrderId = data[orderIndex].id

  if (orderIndex !== -1) {
    data.splice(orderIndex, 1)
    return { httpStatus: OK, message: `Order with id ${deletedOrderId}  is  deleted` }
  }

  return { httpStatus: NOT_FOUND, message: 'Order not found or not pending' }
}

function checkOrderValidity (order) {

  if (!Array.isArray(order) || order.length === 0) {
    return {
      httpStatus: BAD_REQUEST,
      message: 'Order must contain at least one item',
      data: null
    };
  }

  for (let i = 0; i < order.length; i++) {
    const item = order[i];


    if (item.quantity <= 0 || item.price <= 0) {
      return {
        httpStatus: BAD_REQUEST,
        message: `Invalid item at index ${i}: check quantity and price`,
        data: null
      };
    }
  }

  return {
    httpStatus: OK,
    message: 'Order is valid',
    data: null
  };
}
