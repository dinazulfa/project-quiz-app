
import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import TambahSoal from "./pages/TambahSoal";
import "./App.css";

function App() {
  const [halaman, setHalaman] = useState("dashboard");

  // Mengambil data soal dari localStorage
  const [daftarSoal, setDaftarSoal] = useState(() => {
    const dataTersimpan = localStorage.getItem("daftarSoal");

    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  });

  // Menyimpan data soal setiap kali daftarSoal berubah
  useEffect(() => {
    localStorage.setItem(
      "daftarSoal",
      JSON.stringify(daftarSoal)
    );
  }, [daftarSoal]);

  function simpanSoal(soal) {
    setDaftarSoal((sebelumnya) => [...sebelumnya, soal]);
    setHalaman("dashboard");
  }

  return (
    <div className="app">

      <header className="navbar">
        <h2>Quiz Management</h2>
        <span>Admin</span>
      </header>

      <div className="main-layout">

        <aside className="sidebar">
          <h3>MENU UTAMA</h3>

          <button
            onClick={() => setHalaman("dashboard")}
            className={halaman === "dashboard" ? "active" : ""}
          >
            Dashboard
          </button>

          <button
            onClick={() => setHalaman("tambah")}
            className={halaman === "tambah" ? "active" : ""}
          >
            Tambah Soal
          </button>
        </aside>

        <main className="main-content">

          {halaman === "dashboard" ? (
            <Dashboard
              daftarSoal={daftarSoal}
              bukaTambahSoal={() => setHalaman("tambah")}
            />
          ) : (
            <TambahSoal
              simpanSoal={simpanSoal}
              kembali={() => setHalaman("dashboard")}
            />
          )}

        </main>
      </div>
    </div>
  );
}

export default App;
