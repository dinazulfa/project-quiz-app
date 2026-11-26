
import { useState } from "react";

function TambahSoal({ simpanSoal, kembali }) {
  const [pertanyaan, setPertanyaan] = useState("");
  const [jawabanA, setJawabanA] = useState("");
  const [jawabanB, setJawabanB] = useState("");
  const [jawabanC, setJawabanC] = useState("");
  const [jawabanD, setJawabanD] = useState("");
  const [jawabanBenar, setJawabanBenar] = useState("A");

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !pertanyaan.trim() ||
      !jawabanA.trim() ||
      !jawabanB.trim() ||
      !jawabanC.trim() ||
      !jawabanD.trim()
    ) {
      alert("Semua kolom harus diisi!");
      return;
    }

    simpanSoal({
      id: Date.now(),
      pertanyaan: pertanyaan.trim(),
      jawabanBenar,
      pilihan: {
        A: jawabanA.trim(),
        B: jawabanB.trim(),
        C: jawabanC.trim(),
        D: jawabanD.trim()
      }
    });

    alert("Soal berhasil ditambahkan!");

    setPertanyaan("");
    setJawabanA("");
    setJawabanB("");
    setJawabanC("");
    setJawabanD("");
    setJawabanBenar("A");
  }

  return (
    <div className="form-page">

      {/* Judul Halaman */}
      <div className="form-header">
        <div>
          <span className="form-label">PENGELOLAAN KUIS</span>
          <h1>Tambah Soal</h1>
          <p>
            Buat pertanyaan baru dan tentukan pilihan
            jawaban yang benar.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>

        {/* Bagian Pertanyaan */}
        <div className="form-section">

          <div className="section-heading">
            <span className="section-number">01</span>
            <div>
              <h2>Informasi Soal</h2>
              <p>Masukkan pertanyaan yang ingin dibuat.</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pertanyaan">
              Pertanyaan <span className="required">*</span>
            </label>

            <textarea
              id="pertanyaan"
              value={pertanyaan}
              onChange={(e) => setPertanyaan(e.target.value)}
              placeholder="Tuliskan pertanyaan di sini..."
              required
            />

            <small>
              Masukkan pertanyaan dengan jelas dan mudah dipahami.
            </small>
          </div>

        </div>

        {/* Bagian Pilihan Jawaban */}
        <div className="form-section">

          <div className="section-heading">
            <span className="section-number">02</span>
            <div>
              <h2>Pilihan Jawaban</h2>
              <p>Masukkan empat pilihan jawaban untuk soal.</p>
            </div>
          </div>

          <div className="answer-group">
            <label htmlFor="jawabanA">
              <span className="option-letter">A</span>
              Pilihan Jawaban A
              <span className="required">*</span>
            </label>
            <input
              id="jawabanA"
              type="text"
              value={jawabanA}
              onChange={(e) => setJawabanA(e.target.value)}
              placeholder="Masukkan pilihan jawaban A"
              required
            />
          </div>

          <div className="answer-group">
            <label htmlFor="jawabanB">
              <span className="option-letter">B</span>
              Pilihan Jawaban B
              <span className="required">*</span>
            </label>
            <input
              id="jawabanB"
              type="text"
              value={jawabanB}
              onChange={(e) => setJawabanB(e.target.value)}
              placeholder="Masukkan pilihan jawaban B"
              required
            />
          </div>

          <div className="answer-group">
            <label htmlFor="jawabanC">
              <span className="option-letter">C</span>
              Pilihan Jawaban C
              <span className="required">*</span>
            </label>
            <input
              id="jawabanC"
              type="text"
              value={jawabanC}
              onChange={(e) => setJawabanC(e.target.value)}
              placeholder="Masukkan pilihan jawaban C"
              required
            />
          </div>

          <div className="answer-group">
            <label htmlFor="jawabanD">
              <span className="option-letter">D</span>
              Pilihan Jawaban D
              <span className="required">*</span>
            </label>
            <input
              id="jawabanD"
              type="text"
              value={jawabanD}
              onChange={(e) => setJawabanD(e.target.value)}
              placeholder="Masukkan pilihan jawaban D"
              required
            />
          </div>

        </div>

        {/* Bagian Jawaban Benar */}
        <div className="correct-answer-section">

          <div className="section-heading">
            <span className="section-number">03</span>
            <div>
              <h2>Kunci Jawaban</h2>
              <p>Pilih jawaban yang benar untuk pertanyaan ini.</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="jawabanBenar">
              Jawaban yang Benar
            </label>

            <select
              id="jawabanBenar"
              value={jawabanBenar}
              onChange={(e) => setJawabanBenar(e.target.value)}
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>

            <small>
              Pastikan pilihan yang dipilih sesuai dengan jawaban benar.
            </small>
          </div>

        </div>

        {/* Tombol Form */}
        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={kembali}
          >
            Kembali
          </button>

          <button type="submit" className="save-button">
            Simpan Soal
          </button>
        </div>

      </form>
    </div>
  );
}

export default TambahSoal;
