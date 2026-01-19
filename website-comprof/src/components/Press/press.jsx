import React, { useState } from "react";
import "./press.css";
import Footer from "../Footer/footer";
import backgroundImage from "../../assets/fotobg.png";

const Press = () => {
  const pressItems = [
    {
      id: 1,
      title: "Peluncuran Program Riset Nasional 2025",
      date: "29 August 2025",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Kolaborasi",
      date: "10 July 2025",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Konferensi Pers Capaian Prestasi Mahasiswa",
      date: "15 June 2025",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&h=600&fit=crop",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const normalizedQuery = searchTerm.toLowerCase().trim();

  const filteredItems = pressItems.filter((item) => {
    if (!normalizedQuery) return true;
    return item.title.toLowerCase().includes(normalizedQuery);
  });

  return (
    <div className="press-page">
      {/* HERO */}
      <div
        className="press-hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="press-hero-overlay">
          <p className="press-hero-kicker">Informasi Resmi</p>
          <h1 className="press-hero-title">PRESS RELEASE</h1>
          <p className="press-hero-subtitle">
            Rangkaian rilis resmi, pernyataan publik, dan dokumentasi kegiatan
            yang dirilis oleh organisasi.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="press-main">
        <section className="press-content">
          {/* SEARCH */}
          <form
            className="search-container"
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              type="text"
              placeholder="Cari press release berdasarkan judul atau kata kunci"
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
          <div className="press-grid">
            {/* Add Press Card */}
            <button type="button" className="add-press-box">
              <div className="add-inner">
                <span className="add-icon">+</span>
                <div className="add-text-block">
                  <h3 className="add-title">Tambah Press Release</h3>
                  <p className="add-subtitle">
                    Placeholder untuk menambahkan data press release baru.
                    Nantinya akan terhubung dengan backend &amp; database.
                  </p>
                </div>
              </div>
            </button>

            {/* LIST PRESS (hasil filter) */}
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <article key={item.id} className="press-card">
                  <div className="press-card-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="press-card-image"
                    />
                  </div>
                  <div className="press-card-body">
                    <span className="press-tag">Press Release</span>
                    <h3 className="press-card-title">{item.title}</h3>
                    <p className="press-card-date">{item.date}</p>
                  </div>
                </article>
              ))
            ) : (
              <div className="press-empty-state">
                Tidak ada press release yang cocok dengan kata kunci{" "}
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

export default Press;
