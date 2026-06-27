import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: Request) {
try {
const { amount } = await request.json();
const order = await razorpay.orders.create({
amount: amount * 199,
currency: "INR",
receipt: "receipt_${Date.now()}",
});
return NextResponse.json({ orderId: order.id }, { status: 200 });
} catch (error) {
console.error(error);
return NextResponse.json({ error: "Order Creation Failed" }, { status: 500 });
}
}