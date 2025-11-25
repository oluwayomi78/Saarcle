import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import dbConnect from '@/lib/db';
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

export async function GET() {
    return NextResponse.json({ message: "Signup API is working! Use POST to create an account." });
}
export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();
        const { name, email, password } = body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailregex.test(email)) {
            return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        const newUser = await User.create({ name, email, password: hashedPassword });
        return NextResponse.json({ success: true, data: newUser }, { status: 201 });

    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}