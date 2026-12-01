import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    const data: Record<string, unknown> = {};

    const stringFields = [
      "name",
      "slug",
      "category",
      "family",
      "notes",
      "image",
    ];

    for (const field of stringFields) {
      if (field in body) {
        if (
          typeof body[field] !== "string" ||
          !body[field].trim()
        ) {
          return NextResponse.json(
            { error: `${field} must be a non-empty string.` },
            { status: 400 }
          );
        }

        data[field] =
          field === "slug"
            ? body[field].trim().toLowerCase()
            : body[field].trim();
      }
    }

    if ("occasions" in body) {
      if (
        !Array.isArray(body.occasions) ||
        !body.occasions.every(
          (occasion: unknown) =>
            typeof occasion === "string" &&
            occasion.trim()
        )
      ) {
        return NextResponse.json(
          { error: "Occasions must be an array of strings." },
          { status: 400 }
        );
      }

      data.occasions = JSON.stringify(
        body.occasions.map((occasion: string) =>
          occasion.trim()
        )
      );
    }

    if ("price" in body) {
      if (
        typeof body.price !== "number" ||
        !Number.isFinite(body.price) ||
        body.price <= 0
      ) {
        return NextResponse.json(
          { error: "Price must be a positive number." },
          { status: 400 }
        );
      }

      data.price = body.price;
    }

    if ("stock" in body) {
      if (
        !Number.isInteger(body.stock) ||
        body.stock < 0
      ) {
        return NextResponse.json(
          { error: "Stock must be a non-negative integer." },
          { status: 400 }
        );
      }

      data.stock = body.stock;
    }

    if ("reviews" in body) {
      if (
        !Number.isInteger(body.reviews) ||
        body.reviews < 0
      ) {
        return NextResponse.json(
          { error: "Reviews must be a non-negative integer." },
          { status: 400 }
        );
      }

      data.reviews = body.reviews;
    }

    if ("rating" in body) {
      if (
        typeof body.rating !== "string" ||
        !/^(?:[1-5](?:\.\d)?)$/.test(body.rating)
      ) {
        return NextResponse.json(
          { error: "Rating must be between 1.0 and 5.0." },
          { status: 400 }
        );
      }

      data.rating = body.rating;
    }

    if ("badge" in body) {
      if (
        body.badge !== null &&
        typeof body.badge !== "string"
      ) {
        return NextResponse.json(
          { error: "Badge must be a string or null." },
          { status: 400 }
        );
      }

      data.badge =
        typeof body.badge === "string"
          ? body.badge.trim() || null
          : null;
    }

    if ("isActive" in body) {
      if (typeof body.isActive !== "boolean") {
        return NextResponse.json(
          { error: "isActive must be a boolean." },
          { status: 400 }
        );
      }

      data.isActive = body.isActive;
    }

    if ("isBestSeller" in body) {
      if (typeof body.isBestSeller !== "boolean") {
        return NextResponse.json(
          { error: "isBestSeller must be a boolean." },
          { status: 400 }
        );
      }

      data.isBestSeller = body.isBestSeller;
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data,
    });

    return NextResponse.json({
      success: true,
      product: {
        ...updatedProduct,
        occasions: JSON.parse(updatedProduct.occasions) as string[],
      },
    });
  } catch (error) {
    console.error("Product update error:", error);

    return NextResponse.json(
      { error: "Failed to update product. The slug may already exist." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    if (!(await isAdmin())) {
      return NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    const existingProduct = await prisma.product.findUnique({
      where: { id },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("Product deletion error:", error);

    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}