import { NextResponse } from "next/server";
import { denyUnlessAdmin } from "@/lib/auth";
import prisma from "@/lib/db";

// GET: Fetch all messages (Admin)
export async function GET() {
    const denied = await denyUnlessAdmin();
    if (denied) return denied;
    try {
        const messages = await prisma.message.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(messages);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
    }
}

// POST: Save a new message (Public)
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const name = String(body.name ?? "").trim();
        const email = String(body.email ?? "").trim();
        const message = String(body.message ?? "").trim();

        // Hidden field that only bots fill in.
        if (body.website) return NextResponse.json({ success: true });

        if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
            return NextResponse.json({ error: "Enter your name, a valid email and a message." }, { status: 400 });
        }
        if (name.length > 100 || email.length > 200 || message.length > 4000) {
            return NextResponse.json({ error: "That message is too long. Keep it under 4,000 characters." }, { status: 400 });
        }

        await prisma.message.create({ data: { name, email, message } });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
    }
}

// DELETE: Remove a message (Admin)
export async function DELETE(request: Request) {
    const denied = await denyUnlessAdmin();
    if (denied) return denied;
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

        await prisma.message.delete({ where: { id } });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
    }
}