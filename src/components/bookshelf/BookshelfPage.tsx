import React from 'react';
import { BOOKS_REGISTRY } from '../../books/registry';
import type { BookManifest } from '../../types/book';
import './BookshelfPage.css';

interface BookshelfPageProps {
  onSelectBook: (slug: string) => void;
}

function MiniBookCover({ variant }: { variant: BookManifest['coverVariant'] }) {
  if (variant === 'ce-babies') {
    return (
      <div className="mini-cover mini-cover--babies" aria-hidden="true">
        <div className="mini-cover__spine" />
        <div className="mini-cover__title" lang="en">
          <span className="mini-cover__sky">COMPUTER</span>
          <span className="mini-cover__sky">ENGINEERING</span>
          <span className="mini-cover__red">FOR BABIES</span>
        </div>
        <svg className="mini-cover__circuit" viewBox="0 0 220 90">
          {/* Recessed Yellow Arcade Button */}
          <circle cx="38" cy="52" r="24" fill="#1b1614" />
          <circle cx="38" cy="52" r="21" fill="#3a2c14" />
          <circle cx="38" cy="50" r="18" fill="#eab308" />
          <path
            d="M 27 42 A 13 13 0 0 1 48 40"
            fill="none"
            stroke="#fef08a"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Double Inverter Schematic */}
          <line x1="62" y1="52" x2="76" y2="52" stroke="#18181b" strokeWidth="2.5" />
          <polygon
            points="76,37 76,67 102,52"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle
            cx="107"
            cy="52"
            r="4.2"
            fill="#F6F7F9"
            stroke="#18181b"
            strokeWidth="2.5"
          />
          <polyline
            points="111.5,52 121,52 121,40 131,40"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon
            points="131,25 131,55 157,40"
            fill="none"
            stroke="#18181b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle
            cx="162"
            cy="40"
            r="4.2"
            fill="#F6F7F9"
            stroke="#18181b"
            strokeWidth="2.5"
          />
          <line x1="166.5" y1="40" x2="186" y2="40" stroke="#18181b" strokeWidth="2.5" />
          {/* LED & Ground */}
          <circle cx="192" cy="40" r="8" fill="#18181c" />
          <circle cx="190" cy="38" r="2.2" fill="#52525b" />
          <line x1="192" y1="49" x2="192" y2="66" stroke="#18181b" strokeWidth="2.2" />
          <line x1="183" y1="66" x2="201" y2="66" stroke="#18181b" strokeWidth="2.2" />
          <line x1="186" y1="70.5" x2="198" y2="70.5" stroke="#18181b" strokeWidth="2.2" />
          <line x1="189" y1="75" x2="195" y2="75" stroke="#18181b" strokeWidth="2.2" />
        </svg>
        <div className="mini-cover__author" lang="en">
          Chase Roberts
        </div>
        <div className="mini-cover__page-edges" />
      </div>
    );
  }

  if (variant === 'ce-big-babies') {
    return (
      <div className="mini-cover mini-cover--big-babies" aria-hidden="true">
        <div className="mini-cover__spine" />
        <div className="mini-cover__title" lang="en">
          <span className="mini-cover__navy">COMPUTER</span>
          <span className="mini-cover__navy">ENGINEERING</span>
          <span className="mini-cover__teal">FOR BIG BABIES</span>
        </div>
        <svg className="mini-cover__circuit" viewBox="0 0 220 90">
          {[32, 74, 116].map((x, idx) => (
            <g key={x}>
              <rect
                x={x - 12}
                y="32"
                width="24"
                height="36"
                rx="4"
                fill="#1e293b"
                stroke="#475569"
                strokeWidth="2"
              />
              <rect
                x={x - 8}
                y={idx === 1 ? '36' : '48'}
                width="16"
                height="16"
                rx="2"
                fill={idx === 1 ? '#22cbe6' : '#94a3b8'}
              />
            </g>
          ))}
          <path
            d="M 134 50 H 178"
            stroke="#334155"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          <circle cx="188" cy="50" r="8" fill="#334155" />
        </svg>
        <div className="mini-cover__author" lang="en">
          Chase Roberts
        </div>
        <div className="mini-cover__page-edges" />
      </div>
    );
  }

  return (
    <div className="mini-cover mini-cover--alu" aria-hidden="true">
      <div className="mini-cover__spine" />
      <div className="mini-cover__title" lang="en">
        <span className="mini-cover__amber">BABY BUILDS</span>
        <span className="mini-cover__amber">AN 8-BIT</span>
        <span className="mini-cover__white">ALU LAB</span>
      </div>
      <svg className="mini-cover__circuit" viewBox="0 0 220 90">
        <polygon
          points="70,22 140,36 140,68 70,82 70,58 88,52 70,46"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <line x1="36" y1="36" x2="70" y2="36" stroke="#fbbf24" strokeWidth="2.5" />
        <line x1="36" y1="68" x2="70" y2="68" stroke="#fbbf24" strokeWidth="2.5" />
        <line x1="140" y1="52" x2="184" y2="52" stroke="#fbbf24" strokeWidth="2.5" />
        <circle cx="190" cy="52" r="7" fill="#fbbf24" opacity="0.55" />
      </svg>
      <div className="mini-cover__author" lang="en">
        STEM Interactive
      </div>
      <div className="mini-cover__page-edges" />
    </div>
  );
}

export const BookshelfPage: React.FC<BookshelfPageProps> = ({ onSelectBook }) => {
  return (
    <div className="bookshelf-shell">
      <header className="bookshelf-header">
        <div className="bookshelf-header__inner">
          <div className="bookshelf-brand">
            <span className="bookshelf-brand__badge">KỆ SÁCH TƯƠNG TÁC 3D</span>
            <h1 className="bookshelf-brand__title">
              Thư Viện Sách Điện Tử Vật Lý Cho Bé &amp; Kỹ Sư Nhí
            </h1>
            <p className="bookshelf-brand__subtitle">
              Chạm, nhấn giữ đa điểm hai ngón tay và lật từng trang bìa cứng để khám phá cách
              máy tính suy nghĩ qua nút bấm Arcade và đèn LED thực tế.
            </p>
          </div>

          <div className="bookshelf-tips" aria-label="Tính năng hỗ trợ">
            <span className="tip-pill">👆 Hỗ trợ 2 ngón Multi-touch</span>
            <span className="tip-pill">⌨️ Phím tắt [1] [2] &amp; [←] [→]</span>
            <span className="tip-pill">📱 Cài đặt Offline PWA (iOS/iPadOS)</span>
          </div>
        </div>
      </header>

      <main id="main-content" className="bookshelf-main" tabIndex={-1}>
        <section aria-labelledby="shelf-heading" className="shelf-section">
          <div className="shelf-section__head">
            <h2 id="shelf-heading" className="shelf-section__title">
              Danh mục sách trên kệ ({BOOKS_REGISTRY.filter((b) => b.status === 'available').length}{' '}
              sẵn sàng · {BOOKS_REGISTRY.filter((b) => b.status === 'coming-soon').length} sắp ra
              mắt)
            </h2>
          </div>

          <ul className="book-grid" role="list">
            {BOOKS_REGISTRY.map((book) => {
              const isAvailable = book.status === 'available';
              return (
                <li
                  key={book.slug}
                  className={`book-card ${isAvailable ? 'book-card--available' : 'book-card--locked'}`}
                >
                  <div className="book-card__stage">
                    <MiniBookCover variant={book.coverVariant} />
                    <div className="wooden-ledge" aria-hidden="true" />
                  </div>

                  <div className="book-card__body">
                    <div className="book-card__meta">
                      <span
                        className={`status-pill ${
                          isAvailable ? 'status-pill--ready' : 'status-pill--soon'
                        }`}
                      >
                        {isAvailable ? '● ' : '🔒 '}
                        {book.badgeText}
                      </span>
                      <span className="book-card__pages">{book.pageCountLabel}</span>
                    </div>

                    <h3 className="book-card__title" lang="en">
                      {book.title}
                    </h3>
                    <p className="book-card__author">
                      Tác giả: <span lang="en">{book.author}</span> · Ấn bản {book.year}
                    </p>
                    <p className="book-card__desc">{book.summaryVi}</p>

                    <div className="book-card__topics" aria-label="Các chủ đề trong sách">
                      {book.topics.map((topic) => (
                        <span key={topic} className="topic-chip" lang="en">
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="book-card__actions">
                      {isAvailable ? (
                        <button
                          type="button"
                          className="open-book-btn"
                          onClick={() => onSelectBook(book.slug)}
                        >
                          <span>Mở sách tương tác ngay</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="open-book-btn open-book-btn--disabled"
                          aria-disabled="true"
                          onClick={(e) => e.preventDefault()}
                        >
                          <span>Đang hoàn thiện bản mô phỏng</span>
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="bookshelf-footer">
        <p>
          Lấy cảm hứng từ tác phẩm gốc{' '}
          <strong lang="en">Computer Engineering for Babies</strong> của{' '}
          <span lang="en">Chase Roberts</span>. Thiết kế kiến trúc mở rộng nhiều đầu sách tương tác.
        </p>
      </footer>
    </div>
  );
};
