import mongoose, { Schema, model, models } from 'mongoose';

const OrderSchema = new Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    productQty: { type: Number, default: 1 },
    status: { type: String, default: 'Pending', enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'] },
    source: { type: String, default: 'Web' },
    createdAt: { type: Date, default: Date.now }
});

const Order = models.Order || model('Order', OrderSchema);

export default Order;
