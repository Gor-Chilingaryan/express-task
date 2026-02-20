import httpStatuses from '../config/httpStatuses.js'
import ordersStatuses from '../config/ordersStatus.js'
import ordersModel from '../models/ordersSchema.js'

const { OK, CREATED, BAD_REQUEST, NOT_FOUND, INTERNAL_SERVER_ERROR } = httpStatuses


export const getAllOrdersService = async (orderMin = 0, orderMax = 1e10, orderStatus = ordersStatuses) => {
  const filteredDate = await ordersModel.find(
    {
      status: {
        $in: orderStatus
      },
      totalAmount: { $gte: orderMin, $lte: orderMax }
    }
  ).exec()

  return { httpStatus: OK, message: 'Orders found', data: filteredDate }
}

export const getOrderByIdService = async (id) => {
  const order = await ordersModel.findById(id).exec()

  if (!order) {
    return { httpStatus: NOT_FOUND, message: 'Order not found', data: null }
  }

  return { httpStatus: OK, message: 'Order found', data: order }
}

export const createOrderService = async (order) => {
  if (!checkOrderValidity(order)) {
    return { httpStatus: BAD_REQUEST, message: 'Order is not valid', data: null }
  }

  const newOrder = {

    "userId": `user_${Math.random().toString().slice(2, 5)}`,
    "items": order,
    "totalAmount": order.reduce((acc, item) => acc += item.price, 0),
  }
  // data.push(newOrder)
  const ordersData = new ordersModel(newOrder)
  await ordersData.save()

  console.log('ordersDssssssssssssata', ordersData)
  return { httpStatus: CREATED, message: 'Order created', data: newOrder }

}

export const updateOrderByIdService = async (id, order) => {
  const { status, items } = order

  const newStatusIndex = ordersStatuses.indexOf(status);
  const totalAmount = items.reduce((acc, item) => acc + item.price, 0);
  const allowedPreviousStatuses = ordersStatuses.slice(0, newStatusIndex + 1);

  const updatedOrder = await ordersModel.findOneAndUpdate(
    {
      _id: id,
      status: { $in: allowedPreviousStatuses } 
    },
    {
      $set: {
        status: status,
        items: items,
        totalAmount: totalAmount
      }
    },
    { new: true } 
  );

  if (!updatedOrder) {
    return {
      httpStatus: 400, // BAD_REQUEST
      message: 'Order not found or you cannot downgrade the status',
      data: null
    };
  }

  return {
    httpStatus: 200, 
    message: 'Order updated',
    data: updatedOrder
  };
}

export const deleteOrderByIdService = async (id) => {
  const deletedOrder = await ordersModel.findById(id)

  if (!deletedOrder) {
    return {
      httpStatus: NOT_FOUND,
      message: 'Order not found or not pending'
    }
  }

  await ordersModel.deleteOne({ _id: id });
  return { httpStatus: OK, message: `Order   is  deleted` }


}

function checkOrderValidity(order) {
  if (!Array.isArray(order) || order.length === 0) {
    return false
  }

  for (let i = 0; i < order.length; i++) {
    const item = order[i];


    if (item.quantity <= 0 || item.price <= 0) {
      return false
    }
  }

  return true
}
