'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

interface ChatContext {
  step: string;
  selectedService?: string;
  selectedDate?: string;
  selectedTime?: string;
}

export default function DemoPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [context, setContext] = useState<ChatContext>({ step: 'initial' });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load messages from localStorage
    const savedMessages = localStorage.getItem('intimeMessages');
    const savedContext = localStorage.getItem('intimeContext');
    
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Show welcome message
      setTimeout(() => {
        const welcomeMessage: Message = {
          id: Date.now().toString(),
          text: 'გამარჯობა! 👋 კეთილი იყოს თქვენი მობრძანება INTIME SCHEDULER-ში!\n\nმე ნინო ვარ, თქვენი AI ასისტენტი და დაგეხმარებით ჯავშნის მოწყობაში 📅\n\nჩვენთან შეგიძლიათ დაჯავშნოთ:\n\n💇 თმის შეჭრა - 30 წუთი, 25₾\n💆 მასაჟი - 60 წუთი, 50₾\n💼 კონსულტაცია - 30 წუთი, 30₾\n\nრა სერვისით ვეხმაროთ? 😊',
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([welcomeMessage]);
      }, 500);
    }
    
    if (savedContext) {
      setContext(JSON.parse(savedContext));
    }
  }, []);

  useEffect(() => {
    // Save messages to localStorage
    if (messages.length > 0) {
      localStorage.setItem('intimeMessages', JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    // Save context to localStorage
    localStorage.setItem('intimeContext', JSON.stringify(context));
  }, [context]);

  useEffect(() => {
    // Auto-scroll to bottom
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(async () => {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: inputValue,
            context
          })
        });

        const data = await response.json();

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.message,
          sender: 'ai',
          timestamp: new Date().toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, aiMessage]);
        setContext(data.context);
        setIsTyping(false);
      } catch (error) {
        console.error('Error sending message:', error);
        setIsTyping(false);
      }
    }, 1500);
  };

  const handleReset = () => {
    localStorage.removeItem('intimeMessages');
    localStorage.removeItem('intimeContext');
    setMessages([]);
    setContext({ step: 'initial' });
    
    setTimeout(() => {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: 'გამარჯობა! 👋 კეთილი იყოს თქვენი მობრძანება INTIME SCHEDULER-ში!\n\nმე ნინო ვარ, თქვენი AI ასისტენტი და დაგეხმარებით ჯავშნის მოწყობაში 📅\n\nჩვენთან შეგიძლიათ დაჯავშნოთ:\n\n💇 თმის შეჭრა - 30 წუთი, 25₾\n💆 მასაჟი - 60 წუთი, 50₾\n💼 კონსულტაცია - 30 წუთი, 30₾\n\nრა სერვისით ვეხმაროთ? 😊',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('ka-GE', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([welcomeMessage]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      {/* Demo Banner */}
      <div className="bg-emerald-500 text-white py-2 px-4 text-center text-sm font-semibold">
        🎯 დემო რეჟიმი - ეს არის სიმულაცია რეალური AI ასისტენტის ქცევისა
      </div>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-40px)]">
        {/* Left Side - Instructions */}
        <div className="lg:w-[40%] bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
              <Link href="/">
                <button className="flex items-center gap-2 text-emerald-500 hover:text-emerald-600 transition-colors mb-6">
                  <ArrowLeft className="w-5 h-5" />
                  <span>უკან მთავარ გვერდზე</span>
                </button>
              </Link>
              <h1 className="text-3xl font-bold text-black mb-3 flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-emerald-500" />
                სცადეთ AI ასისტენტი
              </h1>
              <p className="text-gray-600">
                ეს არის INTIME Scheduler-ის AI ასისტენტი - ნინო. მას შეუძლია დაგეხმაროთ ჯავშნების მოწყობაში ქართულ ენაზე.
              </p>
            </div>

            {/* Demo Instructions */}
            <div className="mb-8 bg-gradient-to-br from-emerald-50 to-white p-6 rounded-xl border border-emerald-200">
              <h2 className="text-xl font-bold text-black mb-4">როგორ გამოვიყენოთ დემო:</h2>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-bold">1.</span>
                  <span>დაწერეთ "გამარჯობა" ან "ჯავშანი" დასაწყებად</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-bold">2.</span>
                  <span>AI-მ უნდა გაიგოს რა გინდათ ბუნებრივი ენით</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-bold">3.</span>
                  <span>სცადეთ სხვადასხვა ფრაზები ბუნებრივი საუბრისთვის</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 font-bold">4.</span>
                  <span>AI დაგეხმარებათ მთელ პროცესში</span>
                </li>
              </ul>
            </div>

            {/* Sample Prompts */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-black mb-4">მაგალითი ფრაზები:</h2>
              <div className="space-y-2">
                {[
                  'გამარჯობა, ჯავშანი მინდა',
                  'თმის შეჭრა რამდენი ღირს?',
                  'ხვალ რა დრო გაქვთ თავისუფალი?',
                  '25 დეკემბერს 14:00-ზე შეიძლება?',
                  'მასაჟი მინდა მომავალ კვირას'
                ].map((prompt, index) => (
                  <button
                    key={index}
                    onClick={() => setInputValue(prompt)}
                    className="w-full text-left p-3 bg-gray-50 hover:bg-emerald-50 rounded-lg text-gray-700 transition-all hover:scale-[1.02] border border-gray-200 hover:border-emerald-300"
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>

            {/* Demo Business Info */}
            <div className="mb-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
              <h2 className="text-xl font-bold text-black mb-4">დემო ბიზნესის ინფორმაცია:</h2>
              <div className="space-y-3 text-gray-700">
                <div>
                  <span className="font-semibold">სახელი:</span> INTIME SCHEDULER
                </div>
                <div>
                  <span className="font-semibold">სამუშაო საათები:</span> 09:00-18:00
                </div>
                <div>
                  <span className="font-semibold">მდებარეობა:</span> თბილისი, საქართველო
                </div>
              </div>
            </div>

            {/* Available Services */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-black mb-4">ხელმისაწვდომი სერვისები:</h2>
              <div className="space-y-3">
                {[
                  { name: 'თმის შეჭრა', duration: '30 წუთი', price: '25₾', icon: '💇' },
                  { name: 'მასაჟი', duration: '60 წუთი', price: '50₾', icon: '💆' },
                  { name: 'კონსულტაცია', duration: '30 წუთი', price: '30₾', icon: '💼' }
                ].map((service, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{service.icon}</span>
                      <div>
                        <div className="font-semibold text-black">{service.name}</div>
                        <div className="text-sm text-gray-600">{service.duration}</div>
                      </div>
                    </div>
                    <div className="text-emerald-500 font-bold">{service.price}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Assistant Info */}
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-xl text-white">
              <h2 className="text-xl font-bold mb-3">AI ასისტენტი:</h2>
              <div className="space-y-2">
                <div><span className="font-semibold">სახელი:</span> ნინო (Nino)</div>
                <div><span className="font-semibold">პიროვნება:</span> მეგობრული, პროფესიონალური, გულწრფელი</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Chat Interface */}
        <div className="lg:w-[60%] flex flex-col bg-white">
          {/* Chat Header */}
          <div className="bg-emerald-500 p-4 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-emerald-500 font-bold text-xl">ნ</span>
              </div>
              <div>
                <div className="text-white font-semibold">ნინო - AI ასისტენტი</div>
                <div className="text-emerald-100 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse"></span>
                  ონლაინ
                </div>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition-all"
              title="Reset Chat"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-br from-gray-50 to-white">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {message.sender === 'ai' && (
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">ნ</span>
                      </div>
                    )}
                    <div>
                      <div
                        className={`rounded-2xl p-4 ${
                          message.sender === 'user'
                            ? 'bg-emerald-500 text-white rounded-tr-sm'
                            : 'bg-white text-gray-800 rounded-tl-sm shadow-md border border-gray-200'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.text}</p>
                      </div>
                      <div
                        className={`text-xs text-gray-500 mt-1 ${
                          message.sender === 'user' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-3"
              >
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">ნ</span>
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm p-4 shadow-md border border-gray-200">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="დაწერეთ შეტყობინება..."
                className="flex-1 text-gray-800 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="bg-emerald-500 text-white p-3 rounded-lg hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              >
                <Send className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

