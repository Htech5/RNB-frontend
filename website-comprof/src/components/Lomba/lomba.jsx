// lomba.jsx
import React, { useState } from "react";
import "./lomba.css";
import Footer from "../Footer/footer";
import backgroundImage from "../../assets/fotobg.png";

const Lomba = () => {
  const lombaItems = [
    {
      id: 1,
      title: "Lomba Karya Tulis Ilmiah Nasional",
      date: "12 September 2025",
      image:
        "https://images.unsplash.com/photo-1517840933442-d2d1a05edb75?w=900&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Competition UI/UX Mahasiswa Teknik",
      date: "29 August 2025",
      image:
        "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed7?w=900&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Lomba Inovasi Riset dan Teknologi",
      date: "10 July 2025",
      image:
        "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=900&h=600&fit=crop",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // biar nggak reload page
  };

  const normalizedQuery = searchTerm.toLowerCase().trim();

  const filteredItems = lombaItems.filter((item) => {
    if (!normalizedQuery) return true;
    return item.title.toLowerCase().includes(normalizedQuery);
  });

  return (
    <div className="lomba-page">
      {/* HERO */}
      <div
        className="lomba-hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="lomba-hero-overlay">
          <p className="lomba-hero-kicker">Peluang Kompetisi</p>
          <h1 className="lomba-hero-title">LOMBA</h1>
          <p className="lomba-hero-subtitle">
            Jelajahi berbagai kompetisi, karya tulis, dan lomba inovasi yang
            dapat mendukung prestasi akademik maupun pengembangan diri.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="lomba-main">
        <section className="lomba-content">
          {/* Search */}
          <form
            className="search-container"
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              type="text"
              placeholder="Cari lomba berdasarkan nama, kategori, atau penyelenggara"
              className="search-input"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <button className="search-button" type="submit">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <path d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" />
              </svg>
            </button>
          </form>

          {/* GRID */}
          <div className="lomba-grid">
            {/* Add Lomba Card */}
            <button type="button" className="add-lomba-box">
              <div className="add-inner">
                <span className="add-icon">+</span>
                <div className="add-text-block">
                  <h3 className="add-title">Tambah Lomba</h3>
                  <p className="add-subtitle">
                    Placeholder untuk menambahkan data lomba baru. Nantinya akan
                    terhubung dengan backend &amp; database.
                  </p>
                </div>
              </div>
            </button>

            {/* Example Lomba Cards (hasil filter) */}
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <article key={item.id} className="lomba-card">
                  <div className="lomba-card-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="lomba-card-image"
                    />
                  </div>
                  <div className="lomba-card-body">
                    <span className="lomba-tag">Lomba</span>
                    <h3 className="lomba-card-title">{item.title}</h3>
                    <p className="lomba-card-date">{item.date}</p>
                  </div>
                </article>
              ))
            ) : (
              <div className="lomba-empty-state">
                Tidak ada lomba yang cocok dengan kata kunci{" "}
                <strong>"{searchTerm}"</strong>.
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Lomba;
