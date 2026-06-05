import { useState } from 'react';
import { Book, CartItem, Review } from './types';
import { INITIAL_BOOKS } from './data';
import Navbar from './components/Navbar';
import ExplorerView from './components/ExplorerView';
import BookDetailView from './components/BookDetailView';
import ReaderView from './components/ReaderView';
import CartView from './components/CartView';
import ChatWidget from './components/ChatWidget';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [currentView, setView] = useState<'explorer' | 'detail' | 'reader' | 'cart'>('explorer');
  const [selectedBook, setSelectedBook] = useState<Book | null>(INITIAL_BOOKS[0]);
  const [activeReaderBookId, setActiveReaderBookId] = useState<string>('cuestion-de-limites');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Online Curating Chat Widget states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [prefilledBookTitle, setPrefilledBookTitle] = useState('');

  const handleOpenChatWithBook = (title?: string) => {
    if (title) {
      setPrefilledBookTitle(title);
    } else {
      setPrefilledBookTitle('');
    }
    setIsChatOpen(true);
    
    // Clear prefilled after opening so it does not trigger again unexpectedly
    setTimeout(() => {
      setPrefilledBookTitle('');
    }, 100);
  };

  // Cart helper functions
  const handleAddToCart = (book: Book, format: 'PDF' | 'EPUB' | 'Audiolibro') => {
    const id = book.id;
    const finalFormat = (format === 'PDF' || format === 'EPUB') ? 'PDF + EPUB' : format;
    const formatInfo = book.formats[0]; // Standard 30.00 MXN price
    
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prevCart,
        {
          id,
          bookId: book.id,
          book,
          format: finalFormat,
          quantity: 1,
          price: formatInfo.price
        }
      ];
    });

    // Show temporary overlay toast
    setToastMessage(`✓ Se añadió "${book.title}" (PDF + EPUB) al carrito.`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Turn book catalog bought state to true on successful checkout
  const handleCheckoutSuccess = () => {
    const bookIdsToUnlock = cart.map((item) => item.bookId);

    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        bookIdsToUnlock.includes(book.id) ? { ...book, isPurchased: true } : book
      )
    );

    // Default the unlocked reader book to the first purchased item in the cart
    if (bookIdsToUnlock.length > 0) {
      setActiveReaderBookId(bookIdsToUnlock[0]);
    }

    setCart([]);
    setView('reader');

    setToastMessage('🎉 ¡Compra procesada! Obras añadidas a tu biblioteca.');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  // Add customized client review to state
  const handleAddReview = (bookId: string, newReview: Review) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) => {
        if (book.id === bookId) {
          return {
            ...book,
            reviewCount: book.reviewCount + 1,
            // compute dynamic average rating changes
            rating: parseFloat(((book.rating * book.reviewCount + newReview.rating) / (book.reviewCount + 1)).toFixed(1)),
            reviews: [newReview, ...book.reviews]
          };
        }
        return book;
      })
    );

    // Sync selectedBook so page updates instantly
    if (selectedBook && selectedBook.id === bookId) {
      setSelectedBook((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          reviewCount: prev.reviewCount + 1,
          rating: parseFloat(((prev.rating * prev.reviewCount + newReview.rating) / (prev.reviewCount + 1)).toFixed(1)),
          reviews: [newReview, ...prev.reviews]
        };
      });
    }

    setToastMessage('★ Reseña enviada correctamente.');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  const selectBook = (book: Book) => {
    setSelectedBook(book);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickRead = (bookId: string) => {
    setActiveReaderBookId(bookId);
    setView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateBookPdfUrl = (bookId: string, pdfUrl: string) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === bookId ? { ...book, pdfUrl } : book
      )
    );
  };

  const purchasedBooks = books.filter((b) => b.isPurchased);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#041627] font-sans antialiased selection:bg-[#aeeecb] selection:text-[#316e52]">
      {/* Decorative top strip */}
      <div className="h-1 bg-gradient-to-r from-[#041627] via-[#2c694e] to-[#aeeecb]"></div>

      {/* Embedded Toast feedback overlay */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1a1c1b] text-white px-6 py-3.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-bounce">
          <Sparkles className="w-4 h-4 text-[#aeeecb]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar component */}
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        cartCount={cartCount} 
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          setView('explorer');
          // Smooth scroll to categories section after state change
          setTimeout(() => {
            const el = document.getElementById('seccion-categorias');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        }}
      />

      {/* Main Viewport Slot */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-24 min-h-[calc(100vh-5rem)]">
        {currentView === 'explorer' && (
          <ExplorerView
            books={books}
            onSelectBook={selectBook}
            onQuickRead={handleQuickRead}
            onAddToCart={handleAddToCart}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onOpenChat={handleOpenChatWithBook}
          />
        )}

        {currentView === 'detail' && selectedBook && (
          <BookDetailView
            book={selectedBook}
            allBooks={books}
            onSelectBook={selectBook}
            onAddToCart={handleAddToCart}
            onBuyNow={(book, format) => {
              handleAddToCart(book, format);
              setView('cart');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenReader={handleQuickRead}
            onAddReview={handleAddReview}
          />
        )}

        {currentView === 'reader' && (
          <ReaderView
            purchasedBooks={purchasedBooks}
            activeBookId={activeReaderBookId}
            setActiveBookId={setActiveReaderBookId}
            onExploreCatalog={() => setView('explorer')}
            onUpdateBookPdfUrl={handleUpdateBookPdfUrl}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            cartItems={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onCheckout={handleCheckoutSuccess}
            allBooks={books}
            onSelectBook={selectBook}
          />
        )}
      </main>

      {/* Footer block */}
      <footer className="bg-[#041627] text-[#efeeec] border-t border-emerald-950 mt-16 py-12 px-4 md:px-8 transition-colors select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <span className="text-lg font-serif font-bold text-[#faf9f7] tracking-tight">
              Libros al Aire
            </span>
            <p className="text-xs text-[#faf9f7]/70 leading-relaxed">
              La sofisticada biblioteca digital y lector de alta fidelidad. Tu pasaporte a un universo curado de saber, ética computacional y clásica.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#aeeecb] uppercase tracking-wider">Recursos</h4>
            <ul className="text-xs text-[#faf9f7]/75 space-y-2">
              <li className="hover:text-white cursor-pointer" onClick={() => setView('explorer')}>Catálogo</li>
              <li className="hover:text-white cursor-pointer" onClick={() => setView('reader')}>Descargas locales</li>
              <li className="hover:text-white cursor-pointer">Seguridad de Pago SSL</li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#aeeecb] uppercase tracking-wider">Legal</h4>
            <ul className="text-xs text-[#faf9f7]/75 space-y-2">
              <li className="hover:text-white cursor-pointer">Licencias Digitales</li>
              <li className="hover:text-white cursor-pointer">Términos del Servicio</li>
              <li className="hover:text-white cursor-pointer">Protección de Datos Privados</li>
            </ul>
          </div>
          <div className="space-y-3 border-t border-emerald-900/40 md:border-t-0 pt-6 md:pt-0">
            <h4 className="text-xs font-bold text-[#aeeecb] uppercase tracking-wider">Acerca de</h4>
            <p className="text-xs text-[#faf9f7]/70 leading-relaxed">
              Libros al Aire opera bajo el imperativo de la excelencia académica y de software. Todas las obras disponen de licencia internacional DRM-Free.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-emerald-900/40 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-400">
          <p>© 2026 Libros al Aire S.A. Todos los derechos reservados.</p>
          <p className="font-mono">BUILD ID: b0c1c462-6f9d-4e6e-87a0-d960ea174805</p>
        </div>
      </footer>

      {/* Global curating online chat widget */}
      <ChatWidget
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpen={() => setIsChatOpen(true)}
        initialBookTitle={prefilledBookTitle}
      />
    </div>
  );
}
