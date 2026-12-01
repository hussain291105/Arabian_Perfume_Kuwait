import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { products } from "@/data/products";

type CreateOrderRequest = {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  items: {
    productId: number;
    quantity: number;
  }[];
};

export async function POST(request: Request) {
  try {
    // 1. Authenticate the user
    const session = await auth();

    if (!session?.user?.google_id || !session.user.email) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in first." },
        { status: 401 }
      );
    }

    // 2. Parse request body safely
    let body: CreateOrderRequest;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    // 3. Validate customer details
    const requiredFields = [
      body.customerName,
      body.customerPhone,
      body.shippingAddress,
      body.shippingCity,
      body.shippingPostalCode,
    ];

    if (
      requiredFields.some(
        (field) => typeof field !== "string" || !field.trim()
      )
    ) {
      return NextResponse.json(
        { error: "Please provide all required customer and shipping details." },
        { status: 400 }
      );
    }

    // 4. Validate order items
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: "Your order must contain at least one product." },
        { status: 400 }
      );
    }

    // Prevent duplicate product entries
    const productIds = body.items.map((item) => item.productId);

    if (new Set(productIds).size !== productIds.length) {
      return NextResponse.json(
        { error: "Duplicate products are not allowed in the order." },
        { status: 400 }
      );
    }

    // 5. Validate products and calculate prices server-side
    const orderItems = [];

    for (const item of body.items) {
      if (
        !item ||
        !Number.isInteger(item.productId) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 100
      ) {
        return NextResponse.json(
          { error: "Invalid product or quantity." },
          { status: 400 }
        );
      }

      const product = products.find((p) => p.id === item.productId);

      if (!product) {
        return NextResponse.json(
          { error: `Invalid product ID: ${item.productId}` },
          { status: 400 }
        );
      }

      orderItems.push({
        productId: String(product.id),
        productName: product.name,
        productImage: product.image,
        price: product.price,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
      });
    }

    // 6. Calculate subtotal using trusted product prices
    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.lineTotal,
      0
    );

    // 7. Generate a unique order number
    const orderNumber = `AP-${randomUUID()
      .replace(/-/g, "")
      .slice(0, 12)
      .toUpperCase()}`;

    // 8. Save order and items
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userGoogleId: session.user.google_id,
        userEmail: session.user.email,
        customerName: body.customerName.trim(),
        customerPhone: body.customerPhone.trim(),
        shippingAddress: body.shippingAddress.trim(),
        shippingCity: body.shippingCity.trim(),
        shippingPostalCode: body.shippingPostalCode.trim(),
        subtotal,
        total: subtotal,
        currency: "INR",

        // Dummy checkout only — not a real payment gateway
        paymentMethod: "DUMMY",
        paymentStatus: "PAID",
        orderStatus: "PROCESSING",

        items: {
          create: orderItems,
        },
      },
      include: {
        items: true,
      },
    });

    // 9. Return the created order
    return NextResponse.json(
      {
        success: true,
        order: {
          id: order.id,
          orderNumber: order.orderNumber,
          total: order.total,
          currency: order.currency,
          paymentStatus: order.paymentStatus,
          orderStatus: order.orderStatus,
          createdAt: order.createdAt,
          items: order.items,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order creation error:", error);

    return NextResponse.json(
      { error: "Failed to create order." },
      { status: 500 }
    );
  }
}