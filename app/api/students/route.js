// app/api/students/route.js
import dbConnect from "@/lib/dbConnect";
import Student from "@/models/Student";
import { NextResponse } from "next/server";

// ✅ GET - Ambil semua siswa
export async function GET() {
  try {
    await dbConnect();
    // sort terbaru dulu
    const students = await Student.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: students });
  } catch (error) {
    console.error("GET /api/students error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ POST - Tambah siswa
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    // pastikan umur tersimpan sebagai number
    if (body.umur !== undefined) body.umur = Number(body.umur);

    const student = new Student(body);
    await student.save();
    return NextResponse.json({ success: true, data: student });
  } catch (error) {
    console.error("POST /api/students error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ PUT - Update siswa (terima id dari query ?id=... atau dari body.id)
export async function PUT(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const body = await req.json();

    const idFromQuery = searchParams.get("id");
    const id = body?.id || idFromQuery;

    if (!id) {
      return NextResponse.json({ success: false, message: "ID diperlukan" }, { status: 400 });
    }

    const updateData = { ...body };
    delete updateData.id;

    if (updateData.umur !== undefined) updateData.umur = Number(updateData.umur);

    const student = await Student.findByIdAndUpdate(id, updateData, { new: true });

    if (!student) {
      return NextResponse.json({ success: false, message: "Siswa tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: student });
  } catch (error) {
    console.error("PUT /api/students error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

// ✅ DELETE - Hapus siswa
export async function DELETE(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, message: "ID diperlukan" }, { status: 400 });
    }

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return NextResponse.json({ success: false, message: "Siswa tidak ditemukan" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Siswa berhasil dihapus" });
  } catch (error) {
    console.error("DELETE /api/students error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
