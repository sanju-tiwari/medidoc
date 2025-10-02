import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";


export const CheckUser = async () => {
  try {
    const user = await currentUser();
    if (!user) {
      return null;
    }

    const loginUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
      include: {
        transactions: {
          where: {
            type: "CREDIT_PURCHASE",
            createdAt: {
              gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
            }
          },
          orderBy: {
            createdAt: "desc"
          },
          take: 1
        }
      }
    });

    if (loginUser) {
      return loginUser;
    }
    const name = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
    
    const newUser = await db.user.create({
      data: {
        name: name || "Unknown User",
        clerkUserId: user.id,
        imageUrl: user.imageUrl || null,
        email: user.emailAddresses[0]?.emailAddress, 
        transactions: {
          create: {
            type: "CREDIT_PURCHASE",
            packageId: "free_user",
            amount: 2,
          },
        },
      },
    });

    console.log("Created new user:", newUser);
    return newUser;
    
  } catch (error) {
    console.error("CheckUser error:", error);
    return null;
  }

};
