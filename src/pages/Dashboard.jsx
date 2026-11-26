
import { useState } from "react";

function Dashboard({ daftarSoal, bukaTambahSoal }) {
  const [soalAktif, setSoalAktif] = useState(null);
  const [jawabanDipilih, setJawabanDipilih] = useState("");
  const [hasilPeriksa, setHasilPeriksa] = useState(null);

  function bukaCobaSoal(soal) {
    setSoalAktif(soal);
    setJawabanDipilih("");
    setHasilPeriksa(null);
  }

 function periksaJawaban() {
  if (!jawabanDipilih) {
    alert("Silakan pilih jawaban terlebih dahulu!");
    return;
  }

  console.log("Jawaban yang dipilih:", jawabanDipilih);
  console.log("Kunci jawaban:", soalAktif.jawabanBenar);

  const benar =
    jawabanDipilih.trim().toUpperCase() ===
    soalAktif.jawabanBenar.trim().toUpperCase();

  setHasilPeriksa(benar);
}
  function tutupCobaSoal() {
    setSoalAktif(null);
    setJawabanDipilih("");
    setHasilPeriksa(null);
  }

  return (
    <div className="dashboard">

      {/* Judul Dashboard */}
      <div className="page-heading">
        <div className="heading-text">
          <span className="heading-label">HALAMAN UTAMA</span>
          <h1>Dashboard</h1>
          <p>
            Selamat datang di Quiz Management.
            Kelola soal kuis dengan mudah di sini.
          </p>
        </div>

        <button
          className="add-button"
          onClick={bukaTambahSoal}
        >
          + Tambah Soal
        </button>
      </div>

      {/* Kartu Statistik */}
      <div className="cards">

        <div className="card">
          <div className="card-top">
            <span className="card-icon blue">Q</span>
            <span className="card-label">DATA SOAL</span>
          </div>
          <h2>{daftarSoal.length}</h2>
          <p>Total soal yang telah dibuat</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span className="card-icon purple">A</span>
            <span className="card-label">PILIHAN JAWABAN</span>
          </div>
          <h2>4</h2>
          <p>Pilihan jawaban setiap soal</p>
        </div>

        <div className="card">
          <div className="card-top">
            <span className="card-icon green">✓</span>
            <span className="card-label">STATUS APLIKASI</span>
          </div>
          <h2 className="status-active">Aktif</h2>
          <p>Aplikasi siap digunakan</p>
        </div>

      </div>

      {/* Daftar Soal */}
      <div className="content-box">

        <div className="content-heading">
          <div>
            <h2>Daftar Soal</h2>
            <p>Daftar pertanyaan yang sudah ditambahkan</p>
          </div>

          <span className="question-count">
            {daftarSoal.length} Soal
          </span>
        </div>

        {daftarSoal.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">?</div>
            <h3>Belum Ada Soal</h3>
            <p>
              Silakan tambahkan soal pertama
              melalui tombol Tambah Soal.
            </p>
            <button
              className="add-button"
              onClick={bukaTambahSoal}
            >
              + Buat Soal
            </button>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="question-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Pertanyaan</th>
                  <th>Jawaban Benar</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {daftarSoal.map((soal, index) => (
                  <tr key={soal.id}>
                    <td>{index + 1}</td>

                    <td className="question-text">
                      {soal.pertanyaan}
                    </td>

                    <td>
                      <span className="answer-badge">
                        {soal.jawabanBenar}
                      </span>
                    </td>

                    <td>
                      <button
                        className="try-button"
                        onClick={() => bukaCobaSoal(soal)}
                      >
                        Coba Jawab
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Bagian Mencoba Soal */}
      {soalAktif && (
        <div className="try-question-box">

          <div className="try-heading">
            <div>
              <span className="heading-label">LATIHAN SOAL</span>
              <h2>Coba Jawab Pertanyaan</h2>
            </div>

            <button
              className="close-try-button"
              onClick={tutupCobaSoal}
            >
              ✕
            </button>
          </div>

          <div className="try-question-content">

            <h3>{soalAktif.pertanyaan}</h3>

            <div className="try-options">
              {Object.entries(soalAktif.pilihan).map(
                ([huruf, isi]) => (
                  <label
                    key={huruf}
                    className={`try-option ${
                      hasilPeriksa !== null &&
                      huruf === soalAktif.jawabanBenar
                        ? "try-correct"
                        : ""
                    } ${
                      hasilPeriksa === false &&
                      jawabanDipilih === huruf
                        ? "try-wrong"
                        : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="jawaban-kuis"
                      value={huruf}
                      checked={jawabanDipilih === huruf}
                      disabled={hasilPeriksa !== null}
                      onChange={() => {
                        setJawabanDipilih(huruf);
                        setHasilPeriksa(null);
                      }}
                    />

                    <span className="try-letter">
                      {huruf}
                    </span>

                    <span>{isi}</span>
                  </label>
                )
              )}
            </div>

            {hasilPeriksa === null ? (
              <button
                className="check-answer-button"
                onClick={periksaJawaban}
              >
                Periksa Jawaban
              </button>
            ) : (
              <div
                className={`try-feedback ${
                  hasilPeriksa
                    ? "try-feedback-correct"
                    : "try-feedback-wrong"
                }`}
              >
                <h3>
                  {hasilPeriksa
                    ? "✓ Jawaban Kamu Benar!"
                    : "✗ Jawaban Kamu Salah!"}
                </h3>

                {!hasilPeriksa && (
                  <p>
                    Jawaban kamu: {jawabanDipilih}
                    <br />
                    Jawaban yang benar: {soalAktif.jawabanBenar}
                    {" - "}
                    {soalAktif.pilihan[soalAktif.jawabanBenar]}
                  </p>
                )}
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default Dashboard;
