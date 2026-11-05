'use client';

import { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Loader2,
  Bot,
  User,
  CheckCircle2,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [leadSuccess, setLeadSuccess] = useState(false);

  // STT (Speech-to-Text) state
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  // TTS (Text-to-Speech) state
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check Web Speech API support
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        setSpeechSupported(true);
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          if (transcript) {
            setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
          }
          setIsListening(false);
        };

        recognition.onerror = () => {
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  // Initialize or restore session ID
  useEffect(() => {
    let sid = localStorage.getItem('vf_chat_session_id');
    if (!sid) {
      sid = 'vf_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      localStorage.setItem('vf_chat_session_id', sid);
    }
    setSessionId(sid);

    // Initial greeting message
    setMessages([
      {
        id: '1',
        role: 'assistant',
        text: "Hey there! 👋 Welcome to VantaFrame Creative Studio.\n\nI'm your AI creative advisor. Whether you're looking for AI advertisements, commercial product videos, creator authority edits, or luxury real estate walkthroughs, I'm here to help.\n\nWhat kind of visual project are you planning?",
      },
    ]);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const toggleListening = () => {
    if (!speechSupported || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Speech recognition error:', err);
      }
    }
  };

  const handleSpeak = (msgId: string, text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (messageText?: string) => {
    const textToSend = (messageText || inputValue).trim();
    if (!textToSend || loading) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          sessionId,
        }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            text: data.reply,
          },
        ]);

        if (data.leadCaptured) {
          setLeadSuccess(true);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            text:
              data.reply ||
              "I apologize, but our creative engine had a brief hiccup. Please feel free to reach out via our contact form or ask another question!",
          },
        ]);
      }
    } catch (err) {
      console.error('ChatWidget request error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          text:
            "Connection interrupted. Please verify your connection or contact our team directly at studio@vantaframe.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'AI Advertisement Production',
    'Pricing & Packages',
    'Luxury Real Estate Property Tours',
    'Get a custom project quote',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl glass-card-elevated border border-white/20 shadow-xl animate-float-hero">
            <div className="w-5 h-5 rounded-full bg-[#8B35FF]/30 flex items-center justify-center text-[#A855F7]">
              <Sparkles className="w-3 h-3" />
            </div>
            <span className="text-xs font-semibold text-slate-200">Hi! 👋 How can I help you today?</span>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-[#8B35FF] via-[#6366F1] to-[#12BFFF] text-white font-semibold shadow-2xl shadow-[#8B35FF]/40 hover:scale-105 transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-center relative p-0.5"
            title="Chat with VantaFrame AI"
          >
            <div className="w-full h-full bg-[#050711] rounded-[14px] flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#12BFFF] rounded-full border-2 border-[#050711] animate-ping" />
            </div>
          </button>
        </div>
      )}

      {/* Expanded Chat Window */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[420px] h-[600px] max-h-[85vh] bg-[#080D1C]/95 border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-[#10172A] to-[#080D1C] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8B35FF] to-[#12BFFF] p-0.5 flex items-center justify-center shadow-md shadow-[#8B35FF]/30">
                <div className="w-full h-full bg-[#050711] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#12BFFF]" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  VantaFrame AI
                  <span className="text-[10px] font-medium text-[#12BFFF] bg-[#12BFFF]/10 border border-[#12BFFF]/20 px-2 py-0.5 rounded-full">
                    24/7 Agent
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">Voice &amp; Text Creative Advisor</p>
              </div>
            </div>

            <button
              onClick={() => {
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                }
                setIsOpen(false);
              }}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lead Captured Banner */}
          {leadSuccess && (
            <div className="px-4 py-2.5 bg-emerald-500/10 border-b border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Project brief received! Our creative team will reach out.</span>
            </div>
          )}

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 text-sm ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-xl bg-[#8B35FF]/20 border border-[#8B35FF]/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4 text-[#C084FC]" />
                  </div>
                )}

                <div className="relative group max-w-[82%]">
                  <div
                    className={`px-4 py-3 rounded-2xl whitespace-pre-wrap leading-relaxed text-xs sm:text-sm ${
                      m.role === 'user'
                        ? 'btn-gradient-primary text-white rounded-tr-xs'
                        : 'bg-[#10172A] border border-white/10 text-slate-200 rounded-tl-xs'
                    }`}
                  >
                    {m.text}
                  </div>

                  {/* Audio Playback button for assistant messages */}
                  {m.role === 'assistant' && (
                    <button
                      onClick={() => handleSpeak(m.id, m.text)}
                      aria-label={speakingId === m.id ? 'Stop audio' : 'Listen to audio'}
                      className="absolute -bottom-2 -right-2 p-1 rounded-full bg-[#080D1C] border border-white/20 text-slate-400 hover:text-[#12BFFF] transition-colors shadow-md"
                    >
                      {speakingId === m.id ? (
                        <VolumeX className="w-3.5 h-3.5 text-[#12BFFF] animate-pulse" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-slate-300" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2.5 text-sm">
                <div className="w-7 h-7 rounded-xl bg-[#8B35FF]/20 border border-[#8B35FF]/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#C084FC]" />
                </div>
                <div className="bg-[#10172A] border border-white/10 px-4 py-3 rounded-2xl rounded-tl-xs flex items-center gap-2 text-xs text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#12BFFF]" />
                  <span>VantaFrame AI is synthesizing ideas...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 2 && !loading && (
            <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="whitespace-nowrap text-[11px] px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-[#10172A] border-t border-white/10 flex items-center gap-2"
          >
            {/* STT Microphone Button */}
            {speechSupported && (
              <button
                type="button"
                onClick={toggleListening}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                className={`p-2.5 rounded-xl border transition-all ${
                  isListening
                    ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                isListening ? 'Listening to voice...' : 'Ask about AI ads, quotes, or services...'
              }
              className="flex-1 bg-[#050711] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#8B35FF]"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || loading}
              className="p-2.5 rounded-xl btn-gradient-primary text-white hover:opacity-90 disabled:opacity-40 transition-all cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
