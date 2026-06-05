import React, { useState } from 'react';
import { Book, Review } from '../types';
import { Star, ShoppingCart, BookOpen, Clock, Calendar, Hash, Bookmark, Share2, CreditCard } from 'lucide-react';

interface BookDetailViewProps {
  book: Book;
  allBooks: Book[];
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: 'PDF' | 'EPUB' | 'Audiolibro') => void;
  onBuyNow?: (book: Book, format: 'PDF' | 'EPUB' | 'Audiolibro') => void;
  onOpenReader: (bookId: string) => void;
  onAddReview: (bookId: string, review: Review) => void;
}

export default function BookDetailView({
  book,
  allBooks,
  onSelectBook,
  onAddToCart,
  onBuyNow,
  onOpenReader,
  onAddReview
}: BookDetailViewProps) {
  const [selectedFormat, setSelectedFormat] = useState<'PDF' | 'EPUB' | 'Audiolibro'>('PDF');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('Comprador verificado');

  // Find selected format metadata
  const activeFormatInfo = book.formats.find(f => f.type === selectedFormat) || book.formats[0];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName || !newReviewText) return;

    const initials = newReviewName
      .split(' ')
      .map(part => part.substring(0, 1).toUpperCase())
      .join('')
      .substring(0, 2) || 'AN';

    const review: Review = {
      id: `r_custom_${Date.now()}`,
      username: newReviewName,
      initials,
      verified: true,
      rating: newReviewRating,
      role: newReviewRole,
      text: newReviewText
    };

    onAddReview(book.id, review);

    // Reset Form
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewRating(5);
    setShowReviewModal(false);
  };

  // Get similar books (exclude current)
  const similarBooks = allBooks
    .filter(b => b.id !== book.id && (b.genre === book.genre || b.language === book.language))
    .slice(0, 5);

  return (
    <div className="space-y-16 pb-16">
      {/* Detail Core layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Book Cover Column */}
        <div className="md:col-span-5 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="aspect-[2/3] overflow-hidden rounded-xl book-shadow bg-[#efeeec] border border-gray-100 relative group">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>

            {/* Core checkout actions */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  if (onBuyNow) {
                    onBuyNow(book, selectedFormat);
                  } else {
                    onAddToCart(book, selectedFormat);
                  }
                }}
                className="w-full py-4 bg-[#041627] text-white hover:bg-slate-800 font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <CreditCard className="w-4.5 h-4.5 text-[#aeeecb]" />
                Comprar ahora — ${activeFormatInfo.price.toFixed(2)}
              </button>

              <button
                onClick={() => onAddToCart(book, selectedFormat)}
                className="w-full py-3 border border-[#c4c6cd] text-[#44474c] hover:bg-gray-50 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                <ShoppingCart className="w-4 h-4" />
                Añadir al carrito
              </button>

              <button
                onClick={() => onOpenReader(book.id)}
                className="w-full py-3 border border-[#041627] text-[#041627] hover:bg-[#041627] hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
              >
                <BookOpen className="w-4 h-4" />
                Leer muestra interactiva
              </button>
            </div>
          </div>
        </div>

        {/* Content detail panel */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-8">
          
          {/* Breadcrumbs Navigation */}
          <section className="space-y-2">
            <nav className="flex items-center gap-1.5 text-xs text-[#74777d]">
              <span className="hover:underline cursor-pointer" onClick={() => onSelectBook(allBooks[0])}>Inicio</span>
              <span>/</span>
              <span className="hover:underline">{book.genre}</span>
              <span>/</span>
              <span className="text-[#041627] font-medium">{book.title}</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-serif text-[#041627] font-bold tracking-tight">
              {book.title}
            </h1>
            <p className="text-base text-[#44474c]">
              Por <span className="text-[#041627] font-medium hover:underline cursor-pointer">{book.author}</span>
            </p>
          </section>

          {/* Core metadata stats */}
          <section className="flex items-center gap-6 py-4 border-y border-[#c4c6cd]">
            <div className="flex items-center gap-2">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => {
                  const ratingVal = i + 1;
                  return (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        book.rating >= ratingVal ? 'fill-current' : 'text-gray-300'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="text-sm font-bold text-[#041627]">{book.rating}</span>
              <span className="text-xs text-[#74777d]">({book.reviewCount} Reseñas)</span>
            </div>
            
            <div className="h-4 w-[1px] bg-[#c4c6cd]"></div>
            
            <p className="text-sm text-[#44474c]">
              <span className="font-bold text-[#041627]">Idioma:</span> {book.language}
            </p>
          </section>

          {/* Format Selection buttons */}
          <section className="space-y-3">
            <h3 className="text-sm font-bold text-[#041627] uppercase tracking-wider">Seleccionar formato</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {book.formats.map((fmt) => {
                const isActive = selectedFormat === fmt.type;
                return (
                  <button
                    key={fmt.type}
                    onClick={() => setSelectedFormat(fmt.type)}
                    className={`p-4 border rounded-xl text-left transition-all relative ${
                      isActive
                        ? 'border-[#2c694e] bg-[#aeeecb]/20 text-[#316e52] shadow-sm'
                        : 'border-[#c4c6cd] hover:border-[#2c694e] bg-white'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-[#041627] text-sm">{fmt.type}</span>
                      {isActive && <div className="w-2 h-2 rounded-full bg-[#2c694e]"></div>}
                    </div>
                    <p className="text-xs text-slate-500 font-medium leading-tight">{fmt.description}</p>
                    <p className="mt-3 font-extrabold text-[#041627] text-sm">${fmt.price.toFixed(2)}</p>
                  </button>
                );
              })}
            </div>

            {/* Informational Bundle Banner */}
            <div className="bg-[#aeeecb]/15 border border-[#aeeecb] rounded-xl p-4 text-xs text-[#2c694e] flex items-start gap-3 mt-4">
              <span className="text-base select-none">🎁</span>
              <div className="space-y-1">
                <p className="font-bold text-[#041627]">¡Pack Digital Completo (PDF + EPUB) Incluido!</p>
                <p className="text-[#44474c] leading-relaxed font-sans">
                  Cualquier opción que elijas tiene un precio único de <strong>$30.00 MXN</strong>. Al pagar un solo formato tendrás acceso completo para descargar <strong>tanto el PDF como el EPUB</strong>, ya que se encuentran juntos en la misma carpeta de Google Drive. ¡No necesitas pagar dos veces!
                </p>
              </div>
            </div>
          </section>

          {/* Synopsis text block */}
          <section className="space-y-3">
            <h3 className="text-xl font-serif text-[#041627] font-semibold">Sinopsis</h3>
            <div className="text-sm text-[#44474c] leading-relaxed space-y-4">
              {book.synopsis.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Publisher and numeric specs grid */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-[#efeeec] rounded-xl">
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#74777d] uppercase font-semibold">Editorial</span>
              <p className="text-sm font-bold text-[#041627]">{book.editorial}</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#74777d] uppercase font-semibold">Publicado</span>
              <p className="text-sm font-bold text-[#041627]">{book.publishedDate}</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#74777d] uppercase font-semibold">Páginas</span>
              <p className="text-sm font-bold text-[#041627]">{book.pages}</p>
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] text-[#74777d] uppercase font-semibold">ISBN</span>
              <p className="text-sm font-bold text-[#041627]">{book.isbn}</p>
            </div>
          </section>

          {/* Reviews list panel */}
          <section className="space-y-6">
            <div className="flex justify-between items-end border-b border-[#c4c6cd] pb-4">
              <h3 className="text-xl font-serif text-[#041627] font-semibold">Reseñas de usuarios</h3>
              <button
                onClick={() => setShowReviewModal(true)}
                className="text-[#2c694e] font-bold text-sm hover:underline"
              >
                Escribir reseña
              </button>
            </div>

            {/* List existing review entries */}
            {book.reviews.length > 0 ? (
              <div className="space-y-6">
                {book.reviews.map((rev) => (
                  <div key={rev.id} className="pb-6 border-b border-[#c4c6cd]/40 space-y-2">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#041627] text-white flex items-center justify-center font-bold text-xs">
                          {rev.initials}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#041627]">{rev.username}</p>
                          <p className="text-xs text-[#74777d]">{rev.role}</p>
                        </div>
                      </div>
                      <div className="flex text-amber-500 scale-90">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              rev.rating > i ? 'fill-current' : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#44474c] leading-relaxed pl-13">
                      {rev.text}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#74777d] italic py-4">Aún no hay reseñas para este libro. ¡Sé el primero en escribir una!</p>
            )}
          </section>

        </div>
      </div>

      {/* Similarity Related deck */}
      <section className="border-t border-[#c4c6cd] pt-12">
        <h3 className="text-2xl font-serif text-[#041627] font-semibold mb-6">
          Libros que también te podrían gustar
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {similarBooks.map((simBook) => (
            <div
              key={simBook.id}
              onClick={() => onSelectBook(simBook)}
              className="group cursor-pointer space-y-2"
            >
              <div className="aspect-[2/3] overflow-hidden rounded-lg book-shadow">
                <img
                  src={simBook.coverUrl}
                  alt={simBook.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h4 className="font-serif text-sm font-semibold text-[#041627] truncate group-hover:text-[#2c694e] transition-colors leading-tight">
                {simBook.title}
              </h4>
              <p className="text-xs text-[#74777d] truncate">{simBook.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Write a custom review dialog modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-[#041627]/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-xl border border-gray-100">
            <h3 className="text-xl font-serif font-bold text-[#041627]">Escribe tu experiencia literaria</h3>
            
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Tu nombre completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Julian de Thorne"
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2c694e]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Tu rol o etiqueta</label>
                <select
                  value={newReviewRole}
                  onChange={(e) => setNewReviewRole(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2c694e]"
                >
                  <option value="Comprador verificado">Comprador verificado</option>
                  <option value="Archivista digital">Archivista digital</option>
                  <option value="Investigador de Medios">Investigador de Medios</option>
                  <option value="Estudiante de Grado">Estudiante de Grado</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Calificación (Estrellas)</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      key={stars}
                      type="button"
                      onClick={() => setNewReviewRating(stars)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          newReviewRating >= stars ? 'text-amber-500 fill-amber-500' : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1">Tu opinión honesta</label>
                <textarea
                  required
                  rows={4}
                  placeholder="¿Qué te pareció el estilo tipográfico, las tesis del autor o las cualidades analíticas de la obra?"
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#2c694e] resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#2c694e] hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold"
                >
                  Publicar Reseña
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
