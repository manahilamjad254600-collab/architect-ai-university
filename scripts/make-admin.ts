import { prisma } from "../src/lib/prisma";

async function main() {
  const email = "manahilamjad254600@gmail.com";

  const user = await prisma.user.update({
    where: {
      email: email,
    },
    data: {
      role: "ADMIN",
    },
  });

  console.log("Admin created:", user.email);
}

main()
  .catch((error) => {
    console.error("ERROR:", error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });