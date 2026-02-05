import { prisma } from "@/lib/server/db";

export async function getMerchantCategory(merchant: string) {
  const key = `merchant:${merchant.toLowerCase()}`;
  const record = await prisma.memory.findUnique({ where: { key } });
  return record?.value ?? null;
}

export async function setMerchantCategory(merchant: string, category: string) {
  const key = `merchant:${merchant.toLowerCase()}`;
  await prisma.memory.upsert({
    where: { key },
    update: { value: category },
    create: { key, value: category }
  });
}

export async function getLastCategory() {
  const record = await prisma.memory.findUnique({ where: { key: "last_category" } });
  return record?.value ?? null;
}

export async function setLastCategory(category: string) {
  await prisma.memory.upsert({
    where: { key: "last_category" },
    update: { value: category },
    create: { key: "last_category", value: category }
  });
}
