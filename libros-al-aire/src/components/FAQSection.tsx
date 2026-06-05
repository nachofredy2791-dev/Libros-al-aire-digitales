import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Calendar, Search, Sparkles, MessageCircle, Laptop, ShieldCheck, DownloadCloud } from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'formatos' | 'descargas' | 'pagos' | 'dispositivos' | 'soporte';
  icon: React.ReactNode;
}

interface FAQSectionProps {
  onOpenChat: (text?: string) => void;
}

export default function FAQSection({ onOpenChat }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>('faq-2'); // default open question is the download one for visibility
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: '¿En qué formato están disponibles los libros?',
      category: 'formatos',
      icon: <Sparkles className="w-4 h-4 text-[#2c694e]" />,
      answer: 'Todos nuestros libros están disponibles en los dos formatos digitales estrella: PDF (perfecto para leer con maquetación fija y en pantallas grandes) y EPUB (diseño fluido y optimizado para ajustar el tamaño del texto en lectores electrónicos y móviles). Al adquirir cualquier libro, te llevas ambos formatos incluidos en un solo pack digital.'
    },
    {
      id: 'faq-2',
      question: '¿Cómo realizo la descarga de los libros comprados?',
      category: 'descargas',
      icon: <DownloadCloud className="w-4 h-4 text-[#2c694e]" />,
      answer: '¡Es extremadamente sencillo y seguro! El proceso se realiza a través de Google Drive:\n\n1. Una vez completado tu pago único de $30 MXN, obtendrás acceso inmediato al enlace del lector.\n2. Se abrirá la carpeta oficial en Google Drive que alberga tanto el archivo PDF de alta definición como el archivo EPUB adaptable.\n3. Puedes leerlos directamente en la nube o presionar el botón "Descargar" para guardarlos de manera local en tu dispositivo.\n\nUna vez que los descargas, los libros son completamente tuyos. Los tendrás guardados para siempre en tus dispositivos personales, listos para releerlos cuando quieras, incluso si no tienes acceso a internet, sin restricciones de caducidad ni cuotas mensuales.'
    },
    {
      id: 'faq-3',
      question: '¿Qué métodos de pago aceptan?',
      category: 'pagos',
      icon: <ShieldCheck className="w-4 h-4 text-[#2c694e]" />,
      answer: 'Protegemos tu transacción con los más altos estándares de cifrado. Aceptamos pagos con Tarjetas de Crédito y Débito (Visa, Mastercard, American Express), saldo de PayPal y pasarelas de pago seguro directo que incluyen transferencias SPEI o depósitos rápidos autorizados en tiendas OXXO.'
    },
    {
      id: 'faq-4',
      question: '¿Puedo leer los libros en cualquier dispositivo?',
      category: 'dispositivos',
      icon: <Laptop className="w-4 h-4 text-[#2c694e]" />,
      answer: 'Sí, absolutamente. Al ser archivos en formatos estándar y libres de molestos cierres DRM forzados, son compatibles con el 100% de tus dispositivos. Puedes usarlos en e-readers dedicados (Kindle, Kobo, Tolino), smartphones (iOS y Android mediante Apple Books, Google Play Books o Lithium), tablets, iPads, computadoras Mac, Windows y Linux.'
    },
    {
      id: 'faq-5',
      question: '¿Hay algún costo adicional por la descarga?',
      category: 'descargas',
      icon: <Calendar className="w-4 h-4 text-[#2c694e]" />,
      answer: 'No, bajo ninguna circunstancia. El precio de $30.00 MXN es un coste único, neto y definitivo. No existen cargos ocultos, membresías mensuales obligatorias, ni comisiones extras por volver a descargar el archivo de la carpeta de Google Drive si lo pierdes.'
    },
    {
      id: 'faq-6',
      question: '¿Qué hago si tengo problemas al descargar los libros?',
      category: 'soporte',
      icon: <HelpCircle className="w-4 h-4 text-[#2c694e]" />,
      answer: 'No te preocupes, nunca estarás solo. En la esquina inferior derecha de la pantalla tienes disponible nuestro botón de Chat de Curación en Línea en tiempo real. Escríbenos inmediatamente y un agente humano del equipo de soporte te guiará paso a paso, te enviará un enlace alternativo de descarga o te asistirá con gusto para resolver cualquier duda al instante.'
    }
  ];

  const categories = [
    { value: 'todos', label: 'Ver Todo' },
    { value: 'formatos', label: 'Formatos' },
    { value: 'descargas', label: 'Descargas' },
    { value: 'pagos', label: 'Pagos' },
    { value: 'dispositivos', label: 'Dispositivos' },
    { value: 'soporte', label: 'Soporte Técnico' }
  ];

  // Filtering logic
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'todos' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="seccion-faqs" className="my-16 select-none max-w-4xl mx-auto px-4">
      {/* Decorative Badge */}
      <div className="flex justify-center mb-3">
        <span className="bg-[#aeeecb]/20 border border-[#2c694e]/30 text-[#2c694e] text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1.5 tracking-wider uppercase">
          <HelpCircle className="w-3.5 h-3.5" /> Centro de Ayuda
        </span>
      </div>

      <div className="text-center space-y-3 mb-10">
        <h2 className="text-3xl font-serif font-bold text-[#041627] tracking-tight">
          Preguntas y Respuestas Frecuentes
        </h2>
        <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
          Resolvemos tus dudas de inmediato sobre nuestro catálogo, formatos digitales, métodos de facturación y descargas seguras desde Google Drive.
        </p>
      </div>

      {/* Interactive Controls (Search & Category Chips) */}
      <div className="bg-white border border-[#c4c6cd]/60 rounded-2xl p-5 mb-8 space-y-4 shadow-sm">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="¿Tienes alguna duda específica? Escribe tu consulta aquí..."
            className="w-full text-xs pl-10 pr-4 py-3 border border-[#c4c6cd] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2c694e] bg-[#faf9f7] text-[#041627]"
          />
        </div>

        {/* Category Pickers */}
        <div className="flex flex-wrap gap-2 pt-1.5">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`text-xs px-3.5 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-[#2c694e] text-white'
                  : 'bg-[#faf9f7] text-[#44474c] border border-gray-200 hover:bg-[#efeeec]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List container */}
      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className={`bg-white border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? 'border-[#2c694e] ring-1 ring-[#2c694e] shadow-md' 
                    : 'border-[#c4c6cd]/60 hover:border-gray-400/80 shadow-xs'
                }`}
              >
                {/* Accordion Trigger Header Button */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left transition-colors cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <span className={`p-2 rounded-xl shrink-0 transition-colors ${
                      isOpen ? 'bg-[#aeeecb]/20 text-[#2c694e]' : 'bg-[#faf9f7] text-gray-400'
                    }`}>
                      {faq.icon}
                    </span>
                    <span className="text-sm font-bold text-[#041627] leading-tight font-serif">
                      {faq.question}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                    className={`p-1.5 rounded-lg ${isOpen ? 'text-[#2c694e] bg-[#aeeecb]/15' : 'text-gray-400'}`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                {/* Collapsible content section */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-0 border-t border-gray-100 mt-0.5">
                        <div className="text-xs text-[#44474c] leading-relaxed whitespace-pre-line font-sans pt-4">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="text-center py-10 bg-[#faf9f7] rounded-2xl border border-dashed border-[#c4c6cd] p-6 space-y-3">
            <p className="text-xs text-[#74777d]">No se encontraron respuestas para tu búsqueda.</p>
            <button
              onClick={() => {
                setSelectedCategory('todos');
                setSearchTerm('');
              }}
              className="text-xs font-bold text-[#2c694e] underline cursor-pointer"
            >
              Mostrar todas las preguntas
            </button>
          </div>
        )}
      </div>

      {/* Support Call-to-action bottom panel */}
      <div className="bg-[#041627] rounded-2xl p-6 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#aeeecb] blur-3xl"></div>
        </div>
        <div className="space-y-1.5 relative z-10">
          <h4 className="text-sm font-serif font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
            <span>👋 ¿Sigues con dudas en mente?</span>
          </h4>
          <p className="text-[10px] text-gray-400 font-sans tracking-wide max-w-md">
            Nuestro equipo de moderación y soporte técnico está conectado las 24 horas para ayudarte a descargar o resolver problemas.
          </p>
        </div>
        <button
          onClick={() => onOpenChat()}
          className="px-5 py-2.5 bg-[#2c694e] text-white hover:bg-emerald-800 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 shrink-0 cursor-pointer relative z-10"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Preguntar por Chat en Vivo</span>
        </button>
      </div>
    </section>
  );
}
