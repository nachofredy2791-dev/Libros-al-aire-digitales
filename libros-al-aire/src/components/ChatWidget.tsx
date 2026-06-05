import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageCircle, 
  X, 
  Send, 
  BookOpen, 
  PlusCircle, 
  CheckCircle2, 
  Clock, 
  Search, 
  FolderHeart, 
  User, 
  ChevronRight, 
  HelpCircle,
  Sparkles,
  Inbox
} from 'lucide-react';

interface BookRequest {
  id: string;
  title: string;
  author: string;
  requestDate: string;
  status: 'pending' | 'searching' | 'available' | 'rejected';
  format: string;
  notes?: string;
  driveUrl?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  isSystem?: boolean;
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  initialBookTitle?: string;
}

export default function ChatWidget({ isOpen, onClose, onOpen, initialBookTitle }: ChatWidgetProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'requests'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'agent',
      text: '¡Hola! 📚 Bienvenido al chat de soporte y curación de Libros al Aire.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
    {
      id: 'welcome-2',
      sender: 'agent',
      text: '¿No encuentras el libro que estás buscando? Escríbenos el título y el autor, y nuestro equipo de curadores lo buscará de inmediato para añadirlo al catálogo en formatos PDF y EPUB juntos.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [requestTitle, setRequestTitle] = useState('');
  const [requestAuthor, setRequestAuthor] = useState('');
  const [showRequestForm, setShowRequestForm] = useState(false);
  
  // Book requests state with pre-populated dummy list
  const [requests, setRequests] = useState<BookRequest[]>([
    {
      id: 'req-demo-1',
      title: 'Burlar al Diablo',
      author: 'Napoleon Hill',
      requestDate: '01/06/2026',
      status: 'available',
      format: 'PDF + EPUB (Pack)',
      notes: '¡Ya está disponible en la Biblioteca y Lector Digital!',
      driveUrl: 'https://drive.google.com/drive/u/3/folders/10jGcrZR2gw8KF28kCima2NTDJSdWyRwN'
    },
    {
      id: 'req-demo-2',
      title: 'Hábitos Atómicos',
      author: 'James Clear',
      requestDate: '03/06/2026',
      status: 'searching',
      format: 'PDF + EPUB (Pack)',
      notes: 'Buscando el archivo en alta resolución con formato fluido.'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load requested books from localStorage on mount
  useEffect(() => {
    const savedRequests = localStorage.getItem('libros_aire_book_requests');
    if (savedRequests) {
      try {
        setRequests(JSON.parse(savedRequests));
      } catch (err) {
        console.error("Error loading book requests", err);
      }
    }

    const savedMessages = localStorage.getItem('libros_aire_chat_messages');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (err) {
        console.error("Error loading chat messages", err);
      }
    }
  }, []);

  // Save changes to localStorage
  const saveRequests = (newRequests: BookRequest[]) => {
    setRequests(newRequests);
    localStorage.setItem('libros_aire_book_requests', JSON.stringify(newRequests));
  };

  const saveMessages = (newMessages: Message[]) => {
    setMessages(newMessages);
    localStorage.setItem('libros_aire_chat_messages', JSON.stringify(newMessages));
  };

  // Scroll to bottom on message updates
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, showRequestForm]);

  // Handle triggered book title from outside
  useEffect(() => {
    if (initialBookTitle) {
      onOpen();
      setRequestTitle(initialBookTitle);
      setShowRequestForm(true);
      setActiveTab('chat');
    }
  }, [initialBookTitle]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    saveMessages(updatedMessages);
    setInputText('');

    // Simulated response logic
    setTimeout(() => {
      let botResponse = "He recibido tu mensaje. Si quieres solicitar un título específico, por favor presiona el botón '📝 Formulario de Solicitud' arriba para capturar los datos ordenadamente y así nuestro sistema de descargas pueda procesarlo de inmediato.";
      
      const lowerInput = inputText.toLowerCase();
      if (lowerInput.includes('hola') || lowerInput.includes('buenos dias') || lowerInput.includes('buenas tardes')) {
        botResponse = "¡Hola! ¿Cómo estás? Soy Sofía. Cuéntame, ¿qué libro estás buscando o en qué te puedo asistir hoy?";
      } else if (lowerInput.includes('gracias') || lowerInput.includes('excelente')) {
        botResponse = "¡De nada! Es un placer ayudarte. Recuerda que trabajamos las 24 horas para tener las mejores versiones de tus libros favoritos.";
      }

      const botMsg: Message = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'agent',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      saveMessages([...updatedMessages, botMsg]);
    }, 1000);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestTitle.trim() || !requestAuthor.trim()) return;

    // Create user action message inside chat log
    const userMsg: Message = {
      id: 'msg-req-' + Date.now(),
      sender: 'user',
      text: `Solicitud de libro:\nTítulo: ${requestTitle}\nAutor: ${requestAuthor}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newRequest: BookRequest = {
      id: 'req-' + Date.now(),
      title: requestTitle,
      author: requestAuthor,
      requestDate: new Date().toLocaleDateString('es-MX'),
      status: 'pending',
      format: 'PDF + EPUB (Pack)',
      notes: 'Tu solicitud ha sido enviada al equipo de moderación.'
    };

    const updatedRequests = [newRequest, ...requests];
    saveRequests(updatedRequests);

    const updatedMessages = [...messages, userMsg];
    saveMessages(updatedMessages);

    // Clear form and show the submission animation/confirmation
    setRequestTitle('');
    setRequestAuthor('');
    setShowRequestForm(false);

    // Dynamic response from agent
    setTimeout(() => {
      const agentMsg: Message = {
        id: 'msg-req-reply-' + Date.now(),
        sender: 'agent',
        text: `¡Perfecto! Acabo de registrar tu solicitud para el libro "${newRequest.title}" de "${newRequest.author}" en nuestro panel. 🔍📖\n\nHe añadido el seguimiento a tu sección de "Mis Solicitudes" para que puedas ver el progreso. Nuestro equipo buscará la mejor versión original sin DRM y la subirá en menos de 24 horas a nuestra base de datos. ¡Te avisaremos por este chat en cuanto esté listo!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      saveMessages([...updatedMessages, agentMsg]);
      
      // Fast automated simulation: transition status to 'searching' after 5 seconds to show it's active!
      setTimeout(() => {
        const refreshedRequests = [...updatedRequests];
        const self = refreshedRequests.find(r => r.id === newRequest.id);
        if (self) {
          self.status = 'searching';
          self.notes = 'Analizando catálogos para extraer la mejor edición original libre de DRM.';
          saveRequests(refreshedRequests);
        }
      }, 5000);

    }, 1200);
  };

  const clearChatHistory = () => {
    if (confirm('¿Deseas reiniciar el historial del chat?')) {
      const reset = [
        {
          id: 'welcome-1',
          sender: 'agent',
          text: '¡Hola! 📚 Bienvenido al chat de soporte y curación de Libros al Aire.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'welcome-2',
          sender: 'agent',
          text: '¿No encuentras el libro que estás buscando? Escríbenos el título y el autor, y nuestro equipo de curadores lo buscará de inmediato para añadirlo al catálogo en formatos PDF y EPUB juntos.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ] as Message[];
      saveMessages(reset);
    }
  };

  const getStatusBadge = (status: BookRequest['status']) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1 bg-[#aeeecb]/20 border border-[#2c694e]/30 text-[#2c694e] text-[10px] px-2 py-0.5 rounded-full font-bold">
            <CheckCircle2 className="w-3 h-3 text-[#2c694e]" /> Disponible
          </span>
        );
      case 'searching':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-50 border border-amber-300 text-amber-700 text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">
            <Search className="w-3 h-3 text-amber-600" /> Buscando...
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-300 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold">
            <Clock className="w-3 h-3 text-blue-600" /> Recibido
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-gray-50 border border-gray-300 text-gray-500 text-[10px] px-2 py-0.5 rounded-full font-bold">
            Cancelado
          </span>
        );
    }
  };

  return (
    <>
      {/* Floating Action Chat Button */}
      <div className="fixed bottom-6 right-6 z-40 select-none">
        <button
          id="btn-chat-flotante"
          onClick={() => {
            if (isOpen) onClose();
            else onOpen();
          }}
          className={`flex items-center justify-center p-4 bg-[#2c694e] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group relative ${
            isOpen ? 'bg-[#041627] rotate-90' : 'bg-[#2c694e] hover:bg-emerald-800'
          }`}
          aria-label="Abrir chat de soporte"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <>
              <MessageCircle className="w-6 h-6 text-white" />
              {/* Pulsing indicator of active online agent */}
              <span className="absolute top-1 right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
              </span>
            </>
          )}

          {/* Subtly animated help popover */}
          {!isOpen && (
            <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#041627] text-white text-xs px-3.5 py-1.5 rounded-xl shadow-lg opacity-0 md:group-hover:opacity-100 transition-opacity whitespace-nowrap font-serif pointer-events-none flex items-center gap-1.5 border border-emerald-950">
              ¿Quieres algún libro? ¡Pídelo aquí! <Sparkles className="w-3 h-3 text-[#aeeecb]" />
            </span>
          )}
        </button>
      </div>

      {/* Slide-out Chat Panel Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs md:bg-transparent pointer-events-auto md:pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="absolute bottom-24 right-4 md:right-8 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] bg-white rounded-2xl shadow-2xl border border-[#c4c6cd] flex flex-col pointer-events-auto overflow-hidden text-left"
            >
              {/* Header */}
              <div className="bg-[#041627] text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full bg-[#2c694e]/40 border border-emerald-600/40 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-[#aeeecb]" />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-[#041627]"></span>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-sm text-[#faf9f7] leading-tight">Mesa de Curación</h3>
                    <p className="text-[10px] text-[#aeeecb] font-mono flex items-center gap-1">
                      <span>Sofía en línea</span>
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={clearChatHistory}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                    title="Reiniciar chat"
                  >
                    <HelpCircle className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={onClose}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex bg-[#f4f3f1] border-b border-[#c4c6cd] p-1.5 gap-1.5 select-none">
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all ${
                    activeTab === 'chat'
                      ? 'bg-white text-[#2c694e] shadow-sm'
                      : 'text-[#44474c] hover:bg-[#efeeec]'
                  }`}
                >
                  💬 Chat en Línea
                </button>
                <button
                  onClick={() => setActiveTab('requests')}
                  className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    activeTab === 'requests'
                      ? 'bg-white text-[#2c694e] shadow-sm'
                      : 'text-[#44474c] hover:bg-[#efeeec]'
                  }`}
                >
                  <FolderHeart className="w-3.5 h-3.5" />
                  <span>Mis Solicitudes ({requests.length})</span>
                </button>
              </div>

              {/* Tab Conent Area */}
              <div className="flex-1 overflow-y-auto flex flex-col bg-[#faf9f7]">
                <AnimatePresence mode="wait">
                  {activeTab === 'chat' ? (
                    <motion.div 
                      key="chat-tab"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col p-4 space-y-4"
                    >
                      {/* Form request trigger banner at the top of chat log */}
                      {!showRequestForm && (
                        <div className="bg-[#2c694e]/10 border border-[#2c694e]/30 rounded-xl p-3 flex items-center justify-between">
                          <div className="space-y-0.5">
                            <h4 className="text-xs font-bold text-[#041627]">Pedir un libro nuevo</h4>
                            <p className="text-[10px] text-gray-500">Dinos cuál y te lo conseguimos gratis.</p>
                          </div>
                          <button
                            onClick={() => setShowRequestForm(true)}
                            className="bg-[#2c694e] text-white hover:bg-emerald-800 text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                          >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span>Rellenar Formulario</span>
                          </button>
                        </div>
                      )}

                      {/* Request submission form popup inside chat window */}
                      {showRequestForm && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-[#faf9f7] border border-[#c4c6cd] rounded-xl p-4 shadow-md space-y-3 relative overflow-hidden"
                        >
                          <div className="absolute top-0 inset-x-0 h-1 bg-[#2c694e]"></div>
                          <div className="flex justify-between items-center pb-1">
                            <h4 className="text-xs font-bold text-[#041627] flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-[#2c694e]" /> Solicitud express de libro
                            </h4>
                            <button 
                              type="button" 
                              onClick={() => setShowRequestForm(false)}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <form onSubmit={handleCreateRequest} className="space-y-3">
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Título del Libro *</label>
                              <input
                                type="text"
                                required
                                value={requestTitle}
                                onChange={(e) => setRequestTitle(e.target.value)}
                                placeholder="Ej: Hábitos Atómicos o Harry Potter..."
                                className="w-full text-xs px-3 py-2 border border-[#c4c6cd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c694e] bg-white text-[#041627]"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Autor / Escritor *</label>
                              <input
                                type="text"
                                required
                                value={requestAuthor}
                                onChange={(e) => setRequestAuthor(e.target.value)}
                                placeholder="Ej: James Clear o J.K. Rowling..."
                                className="w-full text-xs px-3 py-2 border border-[#c4c6cd] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2c694e] bg-white text-[#041627]"
                              />
                            </div>
                            <div className="flex gap-2 justify-end pt-1">
                              <button
                                type="button"
                                onClick={() => setShowRequestForm(false)}
                                className="px-3 py-1.5 text-[10px] font-bold text-gray-600 hover:bg-gray-100 rounded-lg"
                              >
                                Cancelar
                              </button>
                              <button
                                type="submit"
                                className="px-4 py-1.5 text-[10px] font-bold text-white bg-[#2c694e] hover:bg-emerald-800 rounded-lg flex items-center gap-1 transition-colors"
                              >
                                <Send className="w-3 h-3" />
                                Enviar Solicitud
                              </button>
                            </div>
                          </form>
                        </motion.div>
                      )}

                      {/* Conversation Log messages */}
                      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                        {messages.map((msg) => {
                          const isAgent = msg.sender === 'agent';
                          return (
                            <div
                              key={msg.id}
                              className={`flex items-start gap-2 ${isAgent ? 'justify-start' : 'justify-end'}`}
                            >
                              {isAgent && (
                                <div className="w-6 h-6 rounded-full bg-[#2c694e] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                                  S
                                </div>
                              )}
                              <div className="max-w-[80%] space-y-1">
                                <div
                                  className={`rounded-2xl px-3.5 py-2.5 text-xs whitespace-pre-wrap leading-relaxed ${
                                    isAgent
                                      ? 'bg-white border border-[#c4c6cd]/60 text-[#041627] rounded-tl-none font-sans'
                                      : 'bg-[#041627] text-white rounded-tr-none font-sans'
                                  }`}
                                >
                                  {msg.text}
                                </div>
                                <p className={`text-[9px] text-gray-400 ${!isAgent ? 'text-right' : ''}`}>{msg.timestamp}</p>
                              </div>
                            </div>
                          );
                        })}
                        <div ref={messagesEndRef} />
                      </div>

                      {/* Chat Input Bar */}
                      <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-[#c4c6cd]/50 select-none">
                        <input
                          type="text"
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          placeholder="Escribe tu mensaje..."
                          className="flex-1 text-xs px-3.5 py-2.5 border border-[#c4c6cd] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2c694e] bg-white text-[#041627]"
                        />
                        <button
                          type="submit"
                          disabled={!inputText.trim()}
                          className="p-2.5 bg-[#2c694e] disabled:opacity-40 text-white hover:bg-[#1a4430] rounded-xl transition-all duration-200"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="requests-tab"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 p-4 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-serif font-bold text-[#041627] flex items-center gap-1.5">
                          🎁 Historial de Libros Solicitados
                        </h4>
                        <button
                          onClick={() => {
                            setShowRequestForm(true);
                            setActiveTab('chat');
                          }}
                          className="text-[#2c694e] hover:text-emerald-800 text-[10px] font-bold flex items-center gap-0.5"
                        >
                          <PlusCircle className="w-3.5 h-3.5" /> Solicitar otro
                        </button>
                      </div>

                      {requests.length === 0 ? (
                        <div className="text-center py-12 flex flex-col items-center justify-center text-gray-400 space-y-2">
                          <Inbox className="w-10 h-10 text-gray-300" />
                          <p className="text-xs font-medium">Aún no has solicitado ningún libro.</p>
                          <p className="text-[10px] text-gray-400 max-w-xs leading-normal">
                            Si no encuentras lo que buscas en el catálogo, puedes pedirlo en cualquier momento.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 overflow-y-auto max-h-[440px] pr-1">
                          {requests.map((req) => (
                            <div 
                              key={req.id}
                              className="bg-white border border-[#c4c6cd] rounded-xl p-3.5 space-y-2.5 shadow-xs relative overflow-hidden flex flex-col justify-between"
                            >
                              <div className="space-y-0.5">
                                <div className="flex items-start justify-between">
                                  <h5 className="text-xs font-bold text-[#041627] leading-tight max-w-[70%]">{req.title}</h5>
                                  {getStatusBadge(req.status)}
                                </div>
                                <p className="text-[10px] text-gray-500">por {req.author}</p>
                              </div>

                              <div className="flex items-center justify-between text-[9px] pt-1 text-gray-400 border-t border-gray-100">
                                <span>Solicitado: {req.requestDate}</span>
                                <span className="font-mono text-[8px] bg-gray-50 px-1 py-0.5 rounded text-gray-500">{req.format}</span>
                              </div>

                              {req.notes && (
                                <div className="bg-gray-50 text-[10px] p-2.5 rounded-lg border border-gray-200/50 text-[#44474c] space-y-1 font-sans">
                                  <span className="font-bold text-[#041627] text-[9px] block">Detalle de estado:</span>
                                  <p className="leading-relaxed">{req.notes}</p>
                                  {req.status === 'available' && req.driveUrl && (
                                    <a 
                                      href={req.driveUrl}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold bg-[#2c694e] text-white px-3 py-1 rounded-md hover:bg-emerald-800 transition-colors cursor-pointer"
                                    >
                                      <span>Abrir en Google Drive 📂</span>
                                      <ChevronRight className="w-3.5 h-3.5" />
                                    </a>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Security Badge Footer */}
              <div className="bg-white px-4 py-2 border-t border-[#c4c6cd] text-[10px] text-gray-400 text-center flex items-center justify-center gap-1 select-none">
                <span className="text-emerald-600 font-bold">● Solicitudes Protegidas DRM-Free</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
