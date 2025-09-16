import { client } from "@/lib/db";
import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
    const user = await currentUser()

    if (!user) {
        throw new Error("something went wrong")
    }

    let dbUser = await client.user.findUnique({
        where: {
            clerkId: user.id
        }
    })

    if (!dbUser) {
        dbUser = await client.user.create({
            data: {
                clerkId: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.emailAddresses[0].emailAddress,
                imageUrl: user.imageUrl
            }
        })
    }

    return NextResponse.redirect("http://localhost:3000/dashboard")
}