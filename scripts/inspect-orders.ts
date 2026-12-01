import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const email = "hussain.f.rang29@gmail.com";

  const orderNumbers = [
    "AP-7AB3EE975A6B",
    "AP-5823B42DDF1F",
  ];

  // Verify the exact target records before deletion
  const orders = await prisma.order.findMany({
    where: {
      userEmail: email,
      orderNumber: {
        in: orderNumbers,
      },
    },
    include: {
      items: true,
    },
  });

  console.log("\n=== ORDERS TO BE DELETED ===\n");

  for (const order of orders) {
    console.log(`${order.orderNumber}`);
    console.log(`Email: ${order.userEmail}`);
    console.log(`Amount: ₹${order.total}`);
    console.log(`Product: ${order.items.map((item) => item.productName).join(", ")}`);
    console.log("---");
  }

  // Safety check: abort unless both exact records are present
  if (
    orders.length !== 2 ||
    orders.some((order) => order.userEmail !== email) ||
    orders.some((order) => !orderNumbers.includes(order.orderNumber))
  ) {
    throw new Error("Safety check failed. No orders were deleted.");
  }

  const rl = createInterface({ input: stdin, output: stdout });

  const confirmation = await rl.question(
    '\nType DELETE THESE 2 ORDERS to permanently remove them: '
  );

  rl.close();

  if (confirmation !== "DELETE THESE 2 ORDERS") {
    console.log("\nDeletion cancelled. No records were deleted.");
    return;
  }

  // Delete only the two verified order records
  const result = await prisma.order.deleteMany({
    where: {
      userEmail: email,
      orderNumber: {
        in: orderNumbers,
      },
    },
  });

  console.log(`\nDeleted ${result.count} order records.`);

  // Verify deletion
  const remaining = await prisma.order.findMany({
    where: {
      userEmail: email,
      orderNumber: {
        in: orderNumbers,
      },
    },
  });

  console.log(`Remaining matching orders: ${remaining.length}`);

  if (remaining.length === 0) {
    console.log("SUCCESS: Both orders have been removed from order history.");
  } else {
    console.log("WARNING: Some matching records remain.");
  }
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });