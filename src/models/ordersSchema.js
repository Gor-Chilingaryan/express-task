import mongoose from 'mongoose'

const ordersSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: [true, 'User id is required'],
    unique: true
  },
  items: {
    type: Array,
    required: false,
    unique: false,
    default: [],
    items: {
      type: Object,
      required: false,
      unique: false,
      default: {
        productName: String,
        quantity: Number,
        price: Number
      }
    }
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    unique: false,
    default: 0
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    unique: false,
    default: 'pending'
  }, createdAt: {
    type: String,
    required: [true, 'Created at is required'],
    unique: false,
    default: Date.now
  }
});

const ordersModel = mongoose.model('Orders', ordersSchema);

export default ordersModel;

// // Delete ONE specific index by its name
// The index name can be found in the error message (for example, "id_1")
// const MyModel = mongoose.model('Orders');
// MyModel.collection.dropIndex('id_1');
// console.log('Индекс id_1 удален');
