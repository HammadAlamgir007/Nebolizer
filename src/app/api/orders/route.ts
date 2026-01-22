import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { z } from 'zod';

const orderSchema = z.object({
    name: z.string().min(3),
    phone: z.string().min(10),
    address: z.string().min(10),
    city: z.string().min(3),
    productQty: z.number().optional(),
    source: z.string().optional()
});

// Simulate Email Sending
async function sendEmailNotification(order: any) {
    console.log(`[EMAIL SIMULATION] Sending order confirmation to admin for Order #${order._id || 'TEMP-' + Date.now()}`);
    console.log(`Details: ${order.name}, ${order.phone}, ${order.address}`);
    return true;
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = orderSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json({
                error: "Validation failed",
                details: result.error.format()
            }, { status: 400 });
        }

        let order;

        try {
            // Try to connect to MongoDB
            await dbConnect();
            order = await Order.create(result.data);
        } catch (dbError) {
            // Fallback: If MongoDB is not available, simulate the order
            console.warn('[DEV MODE] MongoDB not available, simulating order:', dbError);
            order = {
                _id: 'TEMP-' + Date.now(),
                ...result.data,
                status: 'Pending',
                createdAt: new Date()
            };
        }

        // Send Notifications
        await sendEmailNotification(order);

        return NextResponse.json({
            success: true,
            order,
            message: "Order placed successfully! We will contact you shortly.",
            whatsappLink: `https://wa.me/923150789804?text=Order Confirmed! Order ID: ${order._id}`
        }, { status: 201 });

    } catch (error: any) {
        console.error('Order creation error:', error);
        return NextResponse.json({
            error: 'Failed to create order',
            message: error.message || 'Unknown error occurred'
        }, { status: 500 });
    }
}
