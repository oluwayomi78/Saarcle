import { NextResponse } from 'next/server';

// Handle GET requests (e.g., fetch user data)
export async function GET() {
    return NextResponse.json({ message: "This is the Users API endpoint" });
}

// Handle POST requests (e.g., submitting the login form)
export async function POST(request) {
    try {
        // 1. Get data sent from the frontend
        const body = await request.json();
        const { email, password } = body;

        // 2. Add your logic here (Check Database, Validate Password)
        // For now, let's just mock it:
        if (email === "admin@saarcle.com" && password === "123456") {
            return NextResponse.json({ success: true, user: "Admin" }, { status: 200 });
        }

        return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });

    } catch {
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
    }
}