import React, { useMemo, useState } from "react";
import "./artikel.css";
import Footer from "../Footer/footer";
import backgroundImage from "../../assets/fotobg.png";

const Artikel = () => {
  // dummy data (nanti bisa diganti dari backend/api)
  const artikelItems = [
    {
      id: 1,
      title: "Teknik Menyusun Proposal PKM yang Lolos Pendanaan",
      date: "12 August 2025",
      image:
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop",
      category: "Artikel",
    },
    {
      id: 2,
      title: "Pengenalan Computer Vision untuk Deteksi Penyakit Tanaman",
      date: "03 July 2025",
      image:
        "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?w=400&h=400&fit=crop",
      category: "Artikel",
    },
    {
      id: 3,
      title: "Membangun REST API yang Rapi dengan Laravel",
      date: "22 September 2025",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=400&fit=crop",
      category: "Artikel",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // biar nggak reload
  };

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchTerm.toLowerCase().trim();
    return artikelItems.filter((item) => {
      if (!normalizedQuery) return true;
      return item.title.toLowerCase().includes(normalizedQuery);
    });
  }, [searchTerm]);

  return (
    <div className="artikel-page">
      {/* HERO */}
      <div
        className="artikel-hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="artikel-hero-overlay">
          <p className="artikel-hero-kicker">Wawasan & Informasi</p>
          <h1 className="artikel-hero-title">ARTIKEL</h1>
          <p className="artikel-hero-subtitle">
            Jelajahi artikel terbaru seputar teknologi, pendidikan, dan
            pengembangan diri.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="artikel-main">
        <section className="artikel-content">
          {/* Search */}
          <form
            className="search-container"
            onSubmit={handleSearchSubmit}
            role="search"
          >
            <input
              type="text"
              placeholder="Cari artikel berdasarkan judul, kategori, atau topik"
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
          <div className="artikel-grid">
            {/* Add Artikel Card */}
            <button type="button" className="add-artikel-box">
              <div className="add-inner">
                <span className="add-icon">+</span>
                <div className="add-text-block">
                  <h3 className="add-title">Tambah Artikel</h3>
                  <p className="add-subtitle">
                    Placeholder untuk menambahkan data artikel baru. Nantinya
                    akan terhubung dengan backend &amp; database.
                  </p>
                </div>
              </div>
            </button>

            {/* Cards (hasil filter) */}
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <article key={item.id} className="artikel-card">
                  <div className="artikel-card-image-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="artikel-card-image"
                    />
                  </div>

                  <div className="artikel-card-body">
                    <span className="artikel-tag">
                      {item.category || "Artikel"}
                    </span>
                    <h3 className="artikel-card-title">{item.title}</h3>
                    <p className="artikel-card-date">{item.date}</p>
                  </div>
                </article>
              ))
            ) : (
              <div className="artikel-empty-state">
                Tidak ada artikel yang cocok dengan kata kunci{" "}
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

export default Artikel;
