import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Student from "../../../models/student";

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const student = await Student.create(body);
    return NextResponse.json(
      { message: "Student saved", student },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to save student", error: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();
    const students = await Student.find().sort({ createdAt: -1 });
    return NextResponse.json(students);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch students", error: String(error) },
      { status: 500 }
    );
  }
}