// app/page.js
"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    nama: "",
    umur: "",
    kelas: "",
    jurusan: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  const kelasOptions = ["10A", "10B", "11A", "11B", "12A", "12B"];
  const jurusanOptions = [
    "TEKNIK PERMESINAN",
    "TEKNIK KENDARAAN RINGAN",
    "TEKNIK BODY KENDARAAN RINGAN",
    "TEKNIK ELEKTRONIKA",
    "TEKNIK INSTALASI TENAGA LISTRIK",
    "TEKNIK FABRIKASI LOGAM DAN MANUFAKTUR",
  ];

  // Fetch semua siswa
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/students");
      const data = await res.json();
      if (data.success) setStudents(data.data || []);
    } catch (err) {
      console.error("Fetch students error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Perubahan input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit (POST / PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi sederhana
    if (!form.nama.trim()) return alert("Nama wajib diisi");
    if (!form.umur) return alert("Umur wajib diisi");
    if (!form.kelas) return alert("Kelas wajib dipilih");
    if (!form.jurusan) return alert("Jurusan wajib dipilih");

    try {
      setLoading(true);
      // Pastikan umur dikirim sebagai number
      const payload = { ...form, umur: Number(form.umur) };
      const method = editingId ? "PUT" : "POST";
      const body = editingId ? { id: editingId, ...payload } : payload;

      const res = await fetch("/api/students", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!data.success) {
        return alert("Gagal menyimpan: " + (data.message || "Unknown"));
      }

      await fetchStudents();
      // reset form
      setForm({ nama: "", umur: "", kelas: "", jurusan: "" });
      setEditingId(null);
    } catch (err) {
      console.error("Submit error:", err);
      alert("Terjadi kesalahan saat menyimpan.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (student) => {
    setForm({
      nama: student.nama || "",
      umur: student.umur ?? "",
      kelas: student.kelas || "",
      jurusan: student.jurusan || "",
    });
    setEditingId(student._id);
    // scroll ke form
    const el = document.querySelector("#tambah");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    try {
      setLoading(true);
      const res = await fetch(`/api/students?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!data.success) return alert("Gagal menghapus: " + data.message);
      await fetchStudents();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Gagal menghapus data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div style={{ marginBottom: 18 }}>
        <h1>Manajemen Siswa</h1>
      </div>

      <div className="grid">
        {/* Form */}
        <div id="tambah" className="panel">
          <h2>{editingId ? "Edit Siswa" : "Tambah Siswa"}</h2>

          <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
            <div className="form-row">
              <label>Nama</label>
              <input
                name="nama"
                placeholder="Masukkan nama"
                value={form.nama}
                onChange={handleChange}
                type="text"
                required
              />
            </div>

            <div className="form-row">
              <label>Umur</label>
              <input
                name="umur"
                placeholder="Umur (tahun)"
                value={form.umur}
                onChange={handleChange}
                type="number"
                min="1"
                required
              />
            </div>

            <div className="form-row">
              <label>Kelas</label>
              <select name="kelas" value={form.kelas} onChange={handleChange} required>
                <option value="" disabled>
                  Pilih Kelas
                </option>
                {kelasOptions.map((k) => (
                  <option key={k} value={k}>
                    {k}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label>Jurusan</label>
              <select name="jurusan" value={form.jurusan} onChange={handleChange} required>
                <option value="" disabled>
                  Pilih Jurusan
                </option>
                {jurusanOptions.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <button className="btn primary" type="submit" disabled={loading}>
                {editingId ? "Update" : "Simpan"}
              </button>
              <button
                className="btn ghost"
                type="button"
                onClick={() => {
                  setForm({ nama: "", umur: "", kelas: "", jurusan: "" });
                  setEditingId(null);
                }}
                disabled={loading}
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Daftar */}
        <div className="panel" id="daftar">
          <h2>Daftar Siswa</h2>

          {loading && <div className="small" style={{ marginBottom: 8 }}>Loading...</div>}

          <div style={{ overflowX: "auto", marginTop: 8 }}>
            <table className="table" role="table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Umur</th>
                  <th>Kelas</th>
                  <th>Jurusan</th>
                  <th className="center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 && (
                  <tr>
                    <td colSpan="5" className="center small">Belum ada data</td>
                  </tr>
                )}
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.nama}</td>
                    <td>{s.umur}</td>
                    <td>{s.kelas}</td>
                    <td>{s.jurusan || "-"}</td>
                    <td>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn" onClick={() => handleEdit(s)}>Edit</button>
                        <button className="btn" onClick={() => handleDelete(s._id)}>Hapus</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
