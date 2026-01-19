import React, { useState } from "react";
import "./beasiswa.css";
import Footer from "../Footer/footer";
import backgroundImage from "../../assets/fotobg.png";

const Beasiswa = () => {
  const beasiswaItems = [
    {
      id: 1,
      title: "Beasiswa Bakti BCA",
      date: "29 August 2025",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      title: "Beasiswa Riset Teknik Nasional",
      date: "10 July 2025",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      title: "Beasiswa Universitas Indonesia",
      date: "22 September 2025",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop",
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

  const filteredItems = beasiswaItems.filter((item) => {
    if (!normalizedQuery) return true;
    return item.title.toLowerCase().includes(normalizedQuery);
  });

  return (
    <div className="beasiswa-page">
      {/* HERO */}
      <div
        className="beasiswa-hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="beasiswa-hero-overlay">
          <p className="beasiswa-hero-kicker">Peluang Beasiswa</p>
          <h1 className="beasiswa-hero-title">BEASISWA</h1>
          <p className="beasiswa-hero-subtitle">
            Temukan berbagai beasiswa yang dapat mendukung pendidikan dan
            pengembangan diri Anda.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="beasiswa-main">
        <section className="beasiswa-content">
          {/* Search */}
          <form
            className="search-container"
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              type="text"
              placeholder="Cari beasiswa berdasarkan nama, kategori, atau penyelenggara"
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
          <div className="beasiswa-grid">
            {/* Add Beasiswa Card */}
            <button type="button" className="add-beasiswa-box">
              <div className="add-inner">
                <span className="add-icon">+</span>
                <div className="add-text-block">
                  <h3 className="add-title">Tambah Beasiswa</h3>
                  <p className="add-subtitle">
                    Placeholder untuk menambahkan data beasiswa baru. Nantinya
                    akan terhubung dengan backend &amp; database.
                  </p>
                </div>
              </div>
            </button>

            {/* Example Beasiswa Cards (hasil filter) */}
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <article key={item.id} className="beasiswa-card">
                  <div className="beasiswa-card-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="beasiswa-card-image"
                    />
                  </div>
                  <div className="beasiswa-card-body">
                    <span className="beasiswa-tag">Beasiswa</span>
                    <h3 className="beasiswa-card-title">{item.title}</h3>
                    <p className="beasiswa-card-date">{item.date}</p>
                  </div>
                </article>
              ))
            ) : (
              <div className="beasiswa-empty-state">
                Tidak ada beasiswa yang cocok dengan kata kunci{" "}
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

export default Beasiswa;
