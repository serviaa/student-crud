import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    nama: { type: String, required: true },
    kelas: { type: String, required: true },
    jurusan: { type: String, required: true },
    umur: { type: Number, required: true },
  },
  { timestamps: true }
);

// Hindari re-declare model saat hot reload
export default mongoose.models.Student || mongoose.model("Student", StudentSchema);
