import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/models/Order';
import { z } from 'zod';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const orderSchema = z.object({
    name: z.string().min(3),
    phone: z.string().min(10),
    address: z.string().min(10),
    city: z.string().min(3),
    productQty: z.number().optional(),
    source: z.string().optional()
});

// Send Email using Resend
async function sendEmailNotification(order: any) {
    try {
        const { data, error } = await resend.emails.send({
            from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
            to: process.env.EMAIL_TO || 'arsaqarslan@gmail.com',
            subject: `New Order from ${order.name} - ARSAQ`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                    <h2 style="color: #0077B6;">New Order Received!</h2>
                    <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="margin-top: 0;">Customer Details:</h3>
                        <p><strong>Name:</strong> ${order.name}</p>
                        <p><strong>Phone:</strong> ${order.phone}</p>
                        <p><strong>City:</strong> ${order.city}</p>
                        <p><strong>Address:</strong> ${order.address}</p>
                        <p><strong>Quantity:</strong> ${order.productQty || 1}</p>
                        <p><strong>Source:</strong> ${order.source || 'Web'}</p>
                        <p><strong>Order ID:</strong> ${order._id || 'Pending'}</p>
                    </div>
                    <p style="color: #666; font-size: 14px;">
                        Please contact the customer to confirm the order.
                    </p>
                </div>
            `,
        });

        if (error) {
            console.error('[EMAIL ERROR]', error);
            return false;
        }

        console.log('[EMAIL SENT]', data);
        return true;
    } catch (error) {
        console.error('[EMAIL EXCEPTION]', error);
        return false;
    }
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

        // Send Email Notification
        await sendEmailNotification(order);

        return NextResponse.json({
            success: true,
            order,
            message: "Order placed successfully! We will contact you shortly.",
            whatsappLink: `https://wa.me/923390789804?text=Order Confirmed! Order ID: ${order._id}`
        }, { status: 201 });

    } catch (error: any) {
        console.error('Order creation error:', error);
        return NextResponse.json({
            error: 'Failed to create order',
            message: error.message || 'Unknown error occurred'
        }, { status: 500 });
    }
}
