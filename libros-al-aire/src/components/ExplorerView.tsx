import React, { useState, useRef } from 'react';
import { Book } from '../types';
import { Search, ChevronLeft, ChevronRight, ArrowRight, Sparkles, Shuffle, Dices } from 'lucide-react';
import FAQSection from './FAQSection';

interface ExplorerViewProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  onQuickRead: (bookId: string) => void;
  onAddToCart: (book: Book, format: 'PDF' | 'EPUB' | 'Audiolibro') => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  onOpenChat?: (bookTitle?: string) => void;
}

export default function ExplorerView({ 
  books, 
  onSelectBook, 
  onQuickRead, 
  onAddToCart,
  selectedCategory,
  setSelectedCategory,
  onOpenChat
}: ExplorerViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const [luckyBook, setLuckyBook] = useState<Book | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const handleShuffleLuckyBook = () => {
    if (books.length === 0) return;
    setIsShuffling(true);
    let counter = 0;
    const interval = setInterval(() => {
      const randomBook = books[Math.floor(Math.random() * books.length)];
      setLuckyBook(randomBook);
      counter++;
      if (counter > 8) {
        clearInterval(interval);
        setIsShuffling(false);
      }
    }, 100);
  };

  // Filter books by category or search term
  const filteredBooks = books.filter(book => {
    const matchesSearch = searchQuery
      ? book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.genre.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesCategory = selectedCategory
      ? book.genre.toLowerCase() === selectedCategory.toLowerCase()
      : true;

    return matchesSearch && matchesCategory;
  });

  const categories = ['Bienestar y Autoayuda', 'Negocios y Éxito', 'Salud y Nutrición', 'Ficción y Romance'];

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollOffset = direction === 'left' ? -280 : 280;
      carouselRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  // Find a feature book for the bento grid ("cuestion-de-limites" or fallback to first science/tech)
  const quantumQuantumBook = books.find(b => b.id === 'cuestion-de-limites') || books[0];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-[#f4f3f1] py-16 px-4 md:px-8 overflow-hidden rounded-2xl">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 relative z-10">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#041627] leading-tight tracking-tight">
              Tu puerta de entrada a un millón de mundos.
            </h1>
            <p className="text-lg text-[#44474c] max-w-lg leading-relaxed">
              Accede a un archivo curado de más de 1,000,000 de artículos académicos, clásicos atemporales y éxitos de ventas modernos en PDF de alta fidelidad.
            </p>
            
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-xl group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-[#74777d] group-focus-within:text-[#2c694e] transition-colors" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-12 pr-36 py-4 bg-white border border-[#c4c6cd] rounded-xl text-base focus:ring-2 focus:ring-[#2c694e] focus:border-[#2c694e] outline-none shadow-sm transition-all duration-300 placeholder:text-gray-400"
                placeholder="Buscar por título, autor o género..."
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-6 bg-[#2c694e] text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Buscar Libros
              </button>
            </form>

            {/* Quick Search Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#74777d] font-semibold">Tendencias:</span>
              <button 
                onClick={() => setSearchQuery('Cuántica')}
                className="text-xs text-[#2c694e] hover:underline font-semibold"
              >
                Computación Cuántica
              </button>
              <span className="text-gray-300">•</span>
              <button 
                onClick={() => setSearchQuery('Renacimiento')}
                className="text-xs text-[#2c694e] hover:underline font-semibold"
              >
                Estoicismo Digital
              </button>
              <span className="text-gray-300">•</span>
              <button 
                onClick={() => setSearchQuery('Diseño')}
                className="text-xs text-[#2c694e] hover:underline font-semibold"
              >
                Arquitectura Moderna
              </button>
            </div>
          </div>

          {/* Right Tablet / Cover visualization */}
          <div className="hidden md:flex justify-center relative select-none">
            <div className="w-64 h-80 bg-emerald-950/5 rounded-lg transform rotate-3 absolute -right-4 -top-4 opacity-30"></div>
            <div className="w-64 h-80 bg-[#aeeecb]/10 rounded-lg transform -rotate-6 absolute -left-4 top-4 opacity-30"></div>
            <div className="relative group cursor-pointer z-20" onClick={() => onSelectBook(books[0])}>
              <img
                className="w-64 h-88 object-cover rounded-lg book-shadow transition-transform duration-300 group-hover:scale-[1.02]"
                alt="Digital Library Reader"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7ALMRDqT9IkND7Ei5v4yBDgAUwUu0JAEpGrdw1TRJaefR7KEvmuCzQku5SCoBhuIscVboVv6jezkYtLr87khptzWgLBLLx7M2GIWtF3nYxwAOOPSeeiPP6KLq3VXdeG4_IWKSE_zy1tejlOMPB0NAwUTaeIJBZLOaDnRpYSy7XjIDIUeOvqdb5vrZyQ-HgnwPoW6zfBy98qWo60x57SaXu8SpD7QBaoCMaOxbcYA4_UPJJWlA8JroPhuED0um2V8FIJ24itExqUM"
              />
              <div className="absolute inset-0 bg-black/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/95 px-4 py-2 rounded-full text-xs font-semibold text-[#041627] shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#2c694e]" /> Explorar Detalle
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Los Más Vendidos Carousel */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-serif text-[#041627] font-semibold">Los más vendidos</h2>
            <p className="text-sm text-[#44474c] mt-1">Las mejores opciones de nuestra comunidad global.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollCarousel('left')}
              className="p-2 border border-[#c4c6cd] rounded-full hover:bg-[#efeeec] text-[#44474c] transition-colors"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollCarousel('right')}
              className="p-2 border border-[#c4c6cd] rounded-full hover:bg-[#efeeec] text-[#44474c] transition-colors"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Deck */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto snap-x scrollbar-none pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {books.slice(0, 8).map((book) => (
            <div
              key={book.id}
              className="flex-none w-48 snap-start group cursor-pointer"
              onClick={() => onSelectBook(book)}
            >
              <div className="relative h-64 overflow-hidden rounded-lg mb-3 shadow-sm hover:shadow-md transition-shadow">
                <img
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={book.coverUrl}
                  alt={book.title}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#faf9f7] text-[#041627] px-4 py-1.5 rounded-full text-xs font-medium shadow-md">
                    Ver Detalles
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-sm font-semibold text-[#041627] truncate group-hover:text-[#2c694e] transition-colors">
                {book.title}
              </h3>
              <p className="text-xs text-[#44474c] mt-0.5 truncate">{book.author}</p>
              <p className="text-[#2c694e] text-xs font-semibold mt-1">${book.formats[0]?.price || '14.99'}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Bento Grid Section */}
      <section className="bg-[#efeeec] p-8 rounded-2xl space-y-8">
        <h2 className="text-2xl font-serif text-[#041627] font-semibold">Recomendados para ti</h2>
        
        <div className="grid md:grid-cols-4 gap-6 min-h-[460px]">
          {/* Big Card - Basado en tu Historial */}
          <div className="md:col-span-2 md:row-span-2 bg-white rounded-xl p-8 flex flex-col justify-between border border-[#c4c6cd]">
            <div>
              <span className="inline-block px-3 py-1 bg-[#aeeecb] text-[#316e52] rounded-full text-xs font-semibold mb-4">
                Basado en tu Historial
              </span>
              <h3 className="text-xl font-serif text-[#041627] font-semibold">
                {quantumQuantumBook.title}
              </h3>
              <p className="text-[#44474c] text-sm leading-relaxed mt-2 line-clamp-2">
                {quantumQuantumBook.synopsis}
              </p>
            </div>
            
            <div className="flex items-center gap-6 mt-6">
              <img
                className="w-24 h-32 object-cover rounded shadow-md border border-gray-100"
                src={quantumQuantumBook.coverUrl}
                alt={quantumQuantumBook.title}
              />
              <div className="space-y-3">
                <p className="text-xs text-gray-500">Por {quantumQuantumBook.author}</p>
                <button
                  onClick={() => onQuickRead(quantumQuantumBook.id)}
                  className="bg-[#041627] text-white hover:bg-emerald-950 px-6 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  Leer Ahora
                </button>
              </div>
            </div>
          </div>

          {/* Daily Insight Quote (Large Colored Card) */}
          <div className="md:col-span-2 bg-[#041627] text-white rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <span className="absolute -right-6 -bottom-6 text-[140px] font-serif text-emerald-950/30 select-none">
              ”
            </span>
            <div className="relative z-10 space-y-4">
              <span className="text-[#aeeecb] uppercase tracking-widest text-[10px] font-bold block">Reflexión Bibliófila</span>
              <h4 className="text-xl font-serif font-semibold italic max-w-md text-[#faf9f7] leading-relaxed">
                "La biblioteca es un organismo en crecimiento y un templo donde la tinta física convive en armonía con la inmensidad del saber digital."
              </h4>
            </div>
            <p className="text-xs text-[#aeeecb] font-medium mt-4 z-10">— S.R. Ranganathan & Equipo Libros al Aire</p>
          </div>

          {/* Sorteador Dinámico: Descubridor de Lecturas */}
          <div className="bg-[#2c694e] text-white rounded-xl p-6 flex flex-col justify-between text-center overflow-hidden min-h-[220px] relative">
            <div className="absolute -right-4 -bottom-4 opacity-15 select-none pointer-events-none">
              <Dices className="w-24 h-24 text-white" />
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest text-[#aeeecb] font-semibold flex items-center gap-1">
                <Dices className="w-3.5 h-3.5" /> Descubridor de Lecturas
              </span>
              <h4 className="text-sm font-serif font-bold mt-1 text-[#faf9f7]">¿Qué leer hoy?</h4>
            </div>

            {luckyBook ? (
              <div className="relative z-10 my-3 flex gap-3 items-center text-left bg-emerald-950/40 p-2 rounded-lg border border-emerald-800 animate-slide-up">
                <img 
                  src={luckyBook.coverUrl} 
                  alt={luckyBook.title} 
                  className="w-10 h-14 object-cover rounded shadow border border-emerald-700/50 flex-shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs font-bold leading-tight truncate text-[#faf9f7]">{luckyBook.title}</h5>
                  <p className="text-[10px] text-[#aeeecb] truncate">Por {luckyBook.author}</p>
                  <button 
                    onClick={() => onSelectBook(luckyBook)}
                    className="text-[10px] font-bold text-[#faf9f7] hover:underline mt-1 flex items-center gap-1 text-emerald-300"
                  >
                    Ver detalles <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="my-4 py-3 flex flex-col items-center select-none">
                <p className="text-[10px] text-[#aeeecb] max-w-[150px] leading-tight">¿Tienes indecisión? Deja que el azar decida tu próxima aventura literaria.</p>
              </div>
            )}

            <div className="relative z-10">
              <button 
                onClick={handleShuffleLuckyBook}
                disabled={isShuffling}
                className="w-full bg-[#041627] text-[#aeeecb] hover:bg-emerald-950 hover:text-white px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-emerald-900 disabled:opacity-50"
              >
                <Shuffle className={`w-3.5 h-3.5 ${isShuffling ? 'animate-spin' : ''}`} />
                <span>{isShuffling ? 'Sorteando...' : luckyBook ? 'Volver a Sortear' : '¡Sorteo Sorpresa!'}</span>
              </button>
            </div>
          </div>

          {/* Brand New Release Miniature */}
          <div className="bg-[#faf9f7] border border-[#c4c6cd] rounded-xl p-5 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-amber-800 tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> RECIÉN LLEGADOS (2025+)
              </span>
              <div className="space-y-3">
                {books.filter(b => parseInt(b.publishedDate) >= 2025).map((book) => (
                  <div 
                    key={book.id} 
                    onClick={() => onSelectBook(book)}
                    className="group/item cursor-pointer flex gap-3 items-center p-1.5 rounded-lg hover:bg-gray-100/55 transition-colors"
                  >
                    <img 
                      src={book.coverUrl} 
                      alt={book.title} 
                      className="w-10 h-14 object-cover rounded shadow-xs border border-gray-200 flex-shrink-0" 
                    />
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-[#041627] truncate group-hover/item:text-[#2c694e] transition-colors leading-tight">
                        {book.title}
                      </h4>
                      <p className="text-[10px] text-[#74777d] truncate">Por {book.author}</p>
                      <span className="inline-block mt-1 text-[9px] font-mono bg-emerald-50 text-[#2c694e] border border-emerald-100 px-1.5 py-0.2 rounded-md">
                        {book.publishedDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[9px] text-gray-400 mt-2 italic leading-tight">Novedades editoriales de alta calidad.</p>
          </div>
        </div>
      </section>

      {/* Explore Category Filters */}
      <section id="seccion-categorias" className="space-y-8">
        <h2 className="text-2xl font-serif text-[#041627] font-semibold text-center">
          {selectedCategory ? `Explorando: ${selectedCategory}` : 'Explorar por categoría'}
        </h2>
        
        {/* Category Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(isSelected ? null : cat)}
                className={`flex flex-col items-center p-6 rounded-xl border transition-all text-center group ${
                  isSelected
                    ? 'border-[#2c694e] bg-[#aeeecb]/20 text-[#2c694e] shadow-sm'
                    : 'border-[#c4c6cd] hover:border-[#2c694e] hover:bg-[#faf9f7]'
                }`}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#faf9f7] border border-gray-200 text-[#44474c] group-hover:text-[#2c694e] transition-colors mb-3">
                  <span className="text-xs font-semibold">{cat.substring(0, 2).toUpperCase()}</span>
                </div>
                <span className="text-xs font-bold tracking-tight">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Display of filtered books */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 pt-6">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                onClick={() => onSelectBook(book)}
                className="group cursor-pointer flex flex-col space-y-2 hover:translate-y-[-2px] transition-transform"
              >
                <div className="aspect-[2/3] overflow-hidden rounded-lg book-shadow relative bg-white">
                  <img
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    src={book.coverUrl}
                    alt={book.title}
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm shadow px-2 py-0.5 rounded text-[10px] font-bold text-[#2c694e]">
                    {book.genre}
                  </div>
                </div>
                <h4 className="font-serif text-sm font-semibold text-[#041627] leading-tight truncate group-hover:text-[#2c694e]">
                  {book.title}
                </h4>
                <p className="text-xs text-[#74777d] truncate">{book.author}</p>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[#2c694e] font-bold">${book.formats[0]?.price.toFixed(2)}</span>
                  <span className="text-gray-400">★ {book.rating}</span>
                </div>
              </div>
            ))}
            
            {/* Elegant suggestion banner inside the book catalog grid list */}
            <div className="col-span-2 md:col-span-4 lg:col-span-5 mt-4 bg-gradient-to-r from-[#faf9f7] to-[#efeeec] border border-[#c4c6cd]/75 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs select-none">
              <div className="space-y-1 text-center md:text-left">
                <h4 className="font-serif font-bold text-sm text-[#041627] flex items-center justify-center md:justify-start gap-1.5 leading-tight">
                  <span>🕵️ ¿No encuentras el libro exacto que estás buscando?</span>
                </h4>
                <p className="text-[11px] text-[#44474c] leading-relaxed font-sans">
                  ¡Lo buscamos e integramos por ti! Solicítalo a través de nuestro <strong>Chat de Curación en Línea</strong> y lo subiremos al catálogo con el pack PDF + EPUB completo gratis.
                </p>
              </div>
              <button
                onClick={() => onOpenChat && onOpenChat(searchQuery)}
                className="px-5 py-2.5 bg-[#2c694e] text-white hover:bg-emerald-800 font-bold rounded-xl text-xs transition-all tracking-wide shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>💬 Chatear y Solicitar Libro</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-[#faf9f7] rounded-xl border border-dashed border-[#c4c6cd] flex flex-col items-center justify-center p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center border border-amber-200">
              <Search className="w-5 h-5 text-amber-600" />
            </div>
            <div className="space-y-1">
              <p className="text-[#041627] font-semibold text-sm">No encontramos libros que coincidan con tu búsqueda.</p>
              {searchQuery && (
                <p className="text-[#74777d] text-xs max-w-md mx-auto leading-relaxed">
                  Si deseas leer <strong>"{searchQuery}"</strong>, puedes solicitar la inclusión inmediata en nuestro catálogo a través de nuestro Chat de Curación en línea.
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
                className="px-4 py-2 border border-[#c4c6cd] text-xs font-bold text-[#44474c] hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
              >
                Resetear catálogo
              </button>
              <button
                onClick={() => onOpenChat && onOpenChat(searchQuery)}
                className="px-5 py-2 bg-[#2c694e] text-white hover:bg-emerald-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>💬 Solicitar "{searchQuery || 'libro'}" en Chat</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Frequently Asked Questions Center */}
      <FAQSection onOpenChat={onOpenChat || (() => {})} />

      {/* Corporate / Newsletter Segment */}
      <section className="mb-8">
        <div className="relative bg-[#041627] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#aeeecb] blur-[100px]"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#2c694e] blur-[100px]"></div>
          </div>
          
          <div className="relative z-10 flex-1 space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-serif font-bold text-white leading-tight">
              Mantente al día con los últimos lanzamientos.
            </h2>
            <p className="text-[#faf9f7]/85 text-sm max-w-lg leading-relaxed">
              Recibe actualizaciones semanales sobre las nuevas incorporaciones a nuestra colección. Más de 2,000 nuevos títulos añadidos cada lunes.
            </p>

            {newsletterSubscribed ? (
              <div className="inline-block py-2 px-4 bg-[#aeeecb]/20 border border-[#aeeecb] text-[#aeeecb] text-sm font-semibold rounded-lg">
                ✓ Te has suscrito correctamente. ¡Gracias por unirte a nuestro Club de Lectores!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 justify-center md:justify-start pt-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4 py-3 rounded-lg border border-gray-600 bg-white/10 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#aeeecb] min-w-[280px]"
                  placeholder="Introduce tu correo electrónico"
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-[#2c694e] text-white hover:bg-emerald-800 font-semibold rounded-lg text-sm transition-all"
                >
                  Suscribirse
                </button>
              </form>
            )}
          </div>

          {/* Right Floating Cover Visual */}
          <div className="relative z-10 w-full md:w-1/3 flex justify-center">
            <div className="relative">
              <img
                className="h-56 object-contain drop-shadow-2xl hover:scale-105 transition-transform"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABE3A7QbzByd3C7HZNX0rm1unh5UDkcaLD0tLrnu6CuojjyxlhSR4ByUIm5m1emjwFu3nIGxn3RWQ39sd49YcMzWygyOmxKBEczIwDHkFkuj17eiL8bdVIegA9uV8D3VqIbORDIA7vwrH4NEwg6T63RwUBB63q4rEfRaC0T1V0cd0dYhH7ZatggMJzjaDcFknjdhAAjzo6Vhm6mtPmjt-2rTHVyxd-hgWUST0mw9nlRD811dJkp1nn-KaHQrOj8siUdizIke32z9g"
                alt="Stacked dynamic cover flow"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
