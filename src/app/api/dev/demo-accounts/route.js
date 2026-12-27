import { headers } from "next/headers";
import { auth, db } from "@/lib/auth";
import { demoAccounts } from "@/lib/demo-accounts";

export async function POST() {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }

  try {
    const users = db.collection("user");
    const requestHeaders = await headers();

    for (const account of demoAccounts) {
      let user = await users.findOne({ email: account.email });

      if (user) {
        if (user.role !== account.role) {
          return Response.json(
            { message: `Cannot use ${account.email}: it is not a demo account.` },
            { status: 409 }
          );
        }
        await users.updateOne(
          { email: account.email },
          { $set: { isDemo: true } }
        );
      } else {
        const result = await auth.api.signUpEmail({
          body: {
            name: account.name,
            email: account.email,
            password: account.password,
            role: account.role,
          },
          headers: requestHeaders,
        });

        if (!result.user?.id) {
          throw new Error(`Unable to create the ${account.label} demo account.`);
        }

        user = { id: result.user.id };
        await users.updateOne(
          { email: account.email },
          { $set: { role: account.role, isDemo: true } }
        );
      }

      if (account.role === "doctor") {
        await db.collection("doctor").updateOne(
          { userId: user.id },
          {
            $setOnInsert: {
              userId: user.id,
              doctorName: account.name,
              email: account.email,
              specialization: "General Medicine",
              qualifications: "MBBS",
              experience: 5,
              consultationFee: 500,
              hospitalName: "Demo Medical Center",
              verificationStatus: "verified",
              rating: 4.8,
              createdAt: new Date(),
            },
          },
          { upsert: true }
        );
      }
    }

    return Response.json({ message: "Demo accounts are ready." });
  } catch (error) {
    console.error("Demo account setup failed:", error);
    return Response.json(
      { message: error.message || "Could not set up demo accounts." },
      { status: 500 }
    );
  }
}
