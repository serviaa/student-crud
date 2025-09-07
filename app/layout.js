// app/layout.js
import "./globals.css";

export const metadata = {
  title: "Manajemen Siswa",
  description: "CRUD Siswa - Minimalis Black & White",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <div className="brand">Sistem Siswa</div>
            <nav className="nav">
              <a href="#" className="nav-link">Home</a>
              <a href="#tambah" className="nav-link">Tambah</a>
            </nav>
          </div>
        </header>

        <main className="container main">{children}</main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <div>© {new Date().getFullYear()} Sistem Siswa</div>
            <div className="small">Dibuat dengan ♥</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
