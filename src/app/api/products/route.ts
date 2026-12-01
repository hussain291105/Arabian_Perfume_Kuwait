import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/admin";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const formattedProducts = products.map((product) => ({
      ...product,
      occasions: JSON.parse(product.occasions) as string[],
    }));

    return NextResponse.json(formattedProducts);
  } catch (error) {
    console.error("Products retrieval error:", error);

    return NextResponse.json(
      { error: "Failed to retrieve products." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // Admin authorization
    if (!(await isAdmin())) {
      return NextResponse.json(
        { error: "Forbidden. Admin access required." },
        { status: 403 }
      );
    }

    // Parse request body
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    // Validate required fields
    const requiredStringFields = [
      "name",
      "slug",
      "category",
      "family",
      "notes",
      "image",
    ];

    for (const field of requiredStringFields) {
      if (
        typeof body[field] !== "string" ||
        !body[field].trim()
      ) {
        return NextResponse.json(
          { error: `${field} is required.` },
          { status: 400 }
        );
      }
    }

    // Validate occasions
    if (
      !Array.isArray(body.occasions) ||
      !body.occasions.every(
        (occasion: unknown) =>
          typeof occasion === "string" && occasion.trim()
      )
    ) {
      return NextResponse.json(
        { error: "Occasions must be an array of strings." },
        { status: 400 }
      );
    }

    // Validate price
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

    // Validate stock
    const stock = body.stock ?? 0;

    if (!Number.isInteger(stock) || stock < 0) {
      return NextResponse.json(
        { error: "Stock must be a non-negative integer." },
        { status: 400 }
      );
    }

    // Validate reviews
    const reviews = body.reviews ?? 0;

    if (!Number.isInteger(reviews) || reviews < 0) {
      return NextResponse.json(
        { error: "Reviews must be a non-negative integer." },
        { status: 400 }
      );
    }

    // Validate optional rating
    const rating = body.rating ?? "5.0";

    if (
      typeof rating !== "string" ||
      !/^(?:[1-5](?:\.\d)?)$/.test(rating)
    ) {
      return NextResponse.json(
        { error: "Rating must be between 1.0 and 5.0." },
        { status: 400 }
      );
    }

    // Validate optional booleans
    const isActive = body.isActive ?? true;
    const isBestSeller = body.isBestSeller ?? false;

    if (
      typeof isActive !== "boolean" ||
      typeof isBestSeller !== "boolean"
    ) {
      return NextResponse.json(
        { error: "isActive and isBestSeller must be boolean values." },
        { status: 400 }
      );
    }

    // Validate optional badge
    const badge = body.badge ?? null;

    if (
      badge !== null &&
      typeof badge !== "string"
    ) {
      return NextResponse.json(
        { error: "Badge must be a string or null." },
        { status: 400 }
      );
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        name: body.name.trim(),
        slug: body.slug.trim().toLowerCase(),
        category: body.category.trim(),
        family: body.family.trim(),
        occasions: JSON.stringify(
          body.occasions.map((occasion: string) => occasion.trim())
        ),
        notes: body.notes.trim(),
        price: body.price,
        rating,
        reviews,
        badge: badge?.trim() || null,
        image: body.image.trim(),
        stock,
        isActive,
        isBestSeller,
      },
    });

    return NextResponse.json(
      {
        success: true,
        product: {
          ...product,
          occasions: JSON.parse(product.occasions) as string[],
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Product creation error:", error);

    return NextResponse.json(
      { error: "Failed to create product. The slug may already exist." },
      { status: 500 }
    );
  }
}