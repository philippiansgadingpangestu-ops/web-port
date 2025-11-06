import './App.css';

function App() {
  return (
    <div className="container">
      {/* Foto Profil */}
      <img
        src="https://via.placeholder.com/150"
        alt="Foto Profil"
        className="profile-img"
      />

      {/* Nama & Jabatan */}
      <h1>Gading Pratama</h1>
      <h3>Frontend Developer | React Enthusiast</h3>

      {/* Deskripsi */}
      <p className="description">
        Saya adalah pengembang web yang berfokus pada pembuatan antarmuka
        modern dan responsif menggunakan React. Saya senang belajar hal baru
        dan berkolaborasi dalam tim kreatif.
      </p>

      {/* Tombol */}
      <div className="buttons">
        <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn btn-dark">
          GitHub
        </a>
        <a href="mailto:gading@example.com" className="btn btn-blue">
          Hubungi Saya
        </a>
      </div>
    </div>
  );
}

export default App;
