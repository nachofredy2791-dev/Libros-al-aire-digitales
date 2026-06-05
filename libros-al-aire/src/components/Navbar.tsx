import { useState, useRef, useEffect } from 'react';
import { ShoppingCart, User, BookOpen, ChevronDown } from 'lucide-react';

interface NavbarProps {
  currentView: 'explorer' | 'detail' | 'reader' | 'cart';
  setView: (view: 'explorer' | 'detail' | 'reader' | 'cart') => void;
  cartCount: number;
  onSelectCategory?: (category: string | null) => void;
}

export default function Navbar({ currentView, setView, cartCount, onSelectCategory }: NavbarProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const categoriesList = [
    'Bienestar y Autoayuda',
    'Negocios y Éxito',
    'Salud y Nutrición',
    'Ficción y Romance'
  ];

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#faf9f7] border-b border-[#c4c6cd] h-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-full">
        {/* Logo and Brand */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => {
            setView('explorer');
            if (onSelectCategory) onSelectCategory(null);
          }}
        >
          <div className="bg-[#041627] text-white p-2 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#aeeecb]" />
          </div>
          <span className="text-xl font-serif font-bold text-[#041627] tracking-tight">
            Libros al Aire
          </span>
        </div>

        {/* Categories/Navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => {
              setView('explorer');
              if (onSelectCategory) onSelectCategory(null);
            }}
            className={`text-sm font-medium tracking-wide transition-all ${
              currentView === 'explorer' && !showDropdown
                ? 'text-[#2c694e] border-b-2 border-[#2c694e] pb-1'
                : 'text-[#44474c] hover:text-[#2c694e]'
            }`}
          >
            Explorar
          </button>
          
          {/* Categorías interactive dropdown button */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className={`text-sm font-medium tracking-wide transition-all flex items-center gap-1 ${
                showDropdown ? 'text-[#2c694e]' : 'text-[#44474c] hover:text-[#2c694e]'
              }`}
            >
              <span>Categorías</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showDropdown && (
              <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-white border border-[#c4c6cd] shadow-xl py-3 z-50 animate-fade-in divide-y divide-gray-100">
                <div className="px-3 pb-1">
                  <button
                    onClick={() => {
                      if (onSelectCategory) onSelectCategory(null);
                      setShowDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-bold text-[#2c694e] hover:bg-emerald-50 rounded-lg transition-colors"
                  >
                    Ver todas las categorías
                  </button>
                </div>
                <div className="px-3 pt-2 space-y-1">
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        if (onSelectCategory) onSelectCategory(cat);
                        setShowDropdown(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-[#041627] hover:bg-gray-50 rounded-lg transition-colors font-medium hover:text-[#2c694e]"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setView('reader')}
            className={`text-sm font-medium tracking-wide transition-all ${
              currentView === 'reader'
                ? 'text-[#2c694e] border-b-2 border-[#2c694e] pb-1'
                : 'text-[#44474c] hover:text-[#2c694e]'
            }`}
          >
            Biblioteca
          </button>
        </nav>

        {/* Action icons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setView('cart')}
            className="p-2 hover:bg-[#efeeec] rounded-full transition-colors relative"
            aria-label="Carrito de compras"
          >
            <ShoppingCart className="w-5 h-5 text-[#44474c] hover:text-[#2c694e] transition-colors" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-[#2c694e] text-white text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-bold shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="flex items-center gap-1.5 p-1 px-3 rounded-full border border-[#c4c6cd] hover:bg-[#f4f3f1] transition-all"
            onClick={() => setView('reader')}
            aria-label="Perfil del usuario"
          >
            <User className="w-4 h-4 text-[#041627]" />
            <span className="text-xs font-semibold text-[#44474c] hidden sm:inline">Perfil</span>
          </button>
        </div>
      </div>
    </header>
  );
}
