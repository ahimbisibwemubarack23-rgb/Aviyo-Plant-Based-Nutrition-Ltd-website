
import React, { useState, useEffect, createContext, useContext, useRef } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { GoogleGenAI, Modality, Type } from "@google/genai";

const { HashRouter, Routes, Route, Link, useLocation, useNavigate, Navigate } = ReactRouterDOM;
const Router = HashRouter;

import { 
  Menu, X, Home as HomeIcon, Info, Leaf, 
  Users, Briefcase, Image as ImageIcon, Phone, 
  LogOut, ChevronRight, MessageSquare, Plus, Edit, 
  Trash2, BookOpen, Heart, ShieldCheck, ArrowRight,
  TrendingUp, BarChart3, Globe, Award, Upload, Camera,
  CheckCircle2, Droplets, Zap, MapPin, Clock, Maximize2, Filter, Lock, Eye, EyeOff, Calendar, User, Tag, FileText, Target, Eye as EyeIcon, ListChecks,
  Sparkles, Send, Loader2, AlertCircle, Mail, Instagram, Twitter, Linkedin, Facebook, Handshake
} from 'lucide-react';
import { SiteContent, Product, BlogPost, UserRole, ContactSubmission, Career, GalleryImage } from './types';
import { INITIAL_CONTENT } from './constants';

// --- Context & Persistence ---
interface AppContextType {
  content: SiteContent;
  role: UserRole;
  setRole: (role: UserRole) => void;
  updateContent: (updates: Partial<SiteContent>) => void;
  submissions: ContactSubmission[];
  addSubmission: (s: ContactSubmission) => void;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('aviyo_corp_v9');
    return saved ? JSON.parse(saved) : INITIAL_CONTENT;
  });
  const [role, setRole] = useState<UserRole>(() => {
    return (localStorage.getItem('aviyo_role_v9') as UserRole) || 'VISITOR';
  });
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('aviyo_leads_v9');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('aviyo_corp_v9', JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    localStorage.setItem('aviyo_leads_v9', JSON.stringify(submissions));
    localStorage.setItem('aviyo_role_v9', role);
  }, [submissions, role]);

  const updateContent = (updates: Partial<SiteContent>) => {
    setContent(prev => ({ ...prev, ...updates }));
  };

  const addSubmission = (s: ContactSubmission) => {
    setSubmissions(prev => [s, ...prev]);
  };

  const login = (email: string, pass: string) => {
    if (email === 'admin@aviyo.com' && pass === 'yZgMkdyUyftgzlq') {
      setRole('ADMIN');
      return true;
    }
    return false;
  };

  const logout = () => {
    setRole('VISITOR');
  };

  return (
    <AppContext.Provider value={{ 
      content, role, setRole, updateContent, submissions, 
      addSubmission, isAuthenticated: role === 'ADMIN', login, logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// --- Helper for API Key Selection ---
const ensureApiKey = async () => {
  if (typeof (window as any).aistudio !== 'undefined') {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
    }
  }
};

// --- AI Chatbot Component (Aviyo Clinical Intelligence) ---

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: 'Hello! I am Aviyo AI. How can I help you with clinical plant-based nutrition today?'}
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setLoading(true);

    try {
      await ensureApiKey();
      
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are an expert plant-based nutrition assistant for Aviyo, a social enterprise in Uganda. You provide concise, evidence-based advice on dietetics, enzyme technology, and Aviyo products. Focus on hypertension, diabetes, and child nutrition.',
        }
      });
      setMessages(prev => [...prev, {role: 'bot', text: response.text || 'I am sorry, I could not process that.'}]);
    } catch (err: any) {
      console.error(err);
      const isPermissionError = err.message?.includes("403") || err.message?.toLowerCase().includes("permission");
      if (isPermissionError && (window as any).aistudio) {
        setMessages(prev => [...prev, {role: 'bot', text: 'Access denied. Please select a valid paid API key to use Aviyo Clinical Intelligence.'}]);
        await (window as any).aistudio.openSelectKey();
      } else {
        setMessages(prev => [...prev, {role: 'bot', text: 'Error connecting to the clinical engine. Please try again later.'}]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-emerald-50 mb-4 overflow-hidden flex flex-col animate-scale-in">
          <div className="bg-[#2D5A27] p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl"><Sparkles size={20}/></div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest">Aviyo Brain</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold opacity-60">Clinical Intelligence</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-full transition-colors"><X size={20}/></button>
          </div>
          
          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-6 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
                  m.role === 'user' ? 'bg-[#2D5A27] text-white rounded-br-none' : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl border border-slate-100 flex gap-2">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-emerald-300 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-slate-100 flex gap-3">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about clinical diets..."
              className="flex-grow bg-slate-50 px-4 py-3 rounded-xl outline-none text-sm font-medium focus:ring-2 focus:ring-emerald-500/20"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-[#2D5A27] text-white p-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#2D5A27] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-white animate-scale-in"
      >
        {isOpen ? <X size={24}/> : <Sparkles size={24} />}
      </button>
    </div>
  );
};

// --- HomePage Component ---
const HomePage = () => {
  const { content } = useApp();
  return (
    <div className="flex flex-col">
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img src={content.heroImage} className="w-full h-full object-cover animate-zoom-slow" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 text-white">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-8xl font-black brand-font mb-8 leading-tight animate-fade-in-up">
              {content.heroTitle}
            </h1>
            <p className="text-xl lg:text-2xl font-medium mb-12 opacity-90 leading-relaxed animate-fade-in-up delay-100">
              {content.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-6 animate-fade-in-up delay-200">
              <Link to="/products" className="bg-white text-[#2D5A27] px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-emerald-50 transition-all shadow-2xl flex items-center gap-3 group">
                Explore Innovation <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {content.impactStats.map((stat, i) => (
              <div key={i} className={`text-center group animate-fade-in-up delay-${(i + 1) * 100}`}>
                <div className="text-6xl lg:text-7xl font-black text-[#2D5A27] brand-font mb-4 group-hover:scale-110 transition-transform duration-500">
                  {stat.value}
                </div>
                <div className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 transition-colors">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-end mb-20 animate-fade-in-up">
            <div>
              <h2 className="text-4xl lg:text-6xl font-black brand-font text-slate-900 mb-6">Enzyme-Enhanced<br/>Innovation</h2>
              <p className="text-lg text-slate-600 font-medium max-w-xl">We use advanced biotechnology to transform local Ugandan crops into premium clinical nutrition.</p>
            </div>
            <Link to="/products" className="text-[#2D5A27] font-black uppercase tracking-widest text-xs border-b-2 border-emerald-500 pb-2 flex items-center gap-2 hover:gap-4 transition-all group">
              View Catalog <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {content.products.slice(0, 3).map((product, i) => (
              <div key={product.id} className={`bg-white rounded-[3rem] overflow-hidden shadow-xl border border-emerald-50 group hover-lift animate-fade-in-up delay-${(i + 1) * 100}`}>
                <div className="h-80 overflow-hidden relative">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={product.name} />
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-[#2D5A27]">
                    {product.category}
                  </div>
                </div>
                <div className="p-10">
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{product.name}</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8 h-20 overflow-hidden">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// --- AboutPage Component ---
const AboutPage = () => {
  const { content } = useApp();
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-[#2D5A27] py-24 lg:py-40 text-white relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover animate-zoom-slow" alt="Legacy" />
        </div>
        <div className="max-w-5xl mx-auto px-4 relative z-10 animate-scale-in">
          <h1 className="text-5xl lg:text-8xl font-black brand-font mb-8">Our Identity</h1>
          <p className="text-xl lg:text-2xl text-emerald-100/80 font-medium italic">"Building the foundation for Africa's plant-based future."</p>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20 items-center">
          <div className="animate-slide-left">
            <h2 className="text-4xl lg:text-6xl font-black brand-font text-slate-900 mb-8">The Aviyo Legacy</h2>
            <div className="space-y-6 text-xl text-slate-600 leading-relaxed font-medium">
              {content.aboutStory.split('\n').map((para, i) => (para.trim() && <p key={i}>{para}</p>))}
            </div>
          </div>
          <div className="relative animate-fade-in delay-200">
            <div className="absolute -inset-10 bg-emerald-50 rounded-full blur-3xl opacity-50"></div>
            <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" className="relative rounded-[3rem] shadow-2xl w-full h-[600px] object-cover hover:scale-[1.02] transition-transform duration-700" alt="Legacy" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-xl border border-emerald-50 hover-lift animate-fade-in-up">
             <div className="w-16 h-16 bg-emerald-100 text-[#2D5A27] rounded-3xl flex items-center justify-center mb-8 shadow-inner"><Target size={32} /></div>
             <h3 className="text-3xl font-black brand-font mb-6 text-slate-900">Our Mission</h3>
             <p className="text-xl text-slate-500 leading-relaxed font-medium">{content.aboutMission}</p>
          </div>
          <div className="bg-white p-12 lg:p-20 rounded-[4rem] shadow-xl border border-emerald-50 hover-lift animate-fade-in-up delay-200">
             <div className="w-16 h-16 bg-[#5D4037] text-white rounded-3xl flex items-center justify-center mb-8 shadow-inner"><EyeIcon size={32} /></div>
             <h3 className="text-3xl font-black brand-font mb-6 text-slate-900">Our Vision</h3>
             <p className="text-xl text-slate-500 leading-relaxed font-medium">{content.aboutVision}</p>
          </div>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 animate-fade-in-up">
             <h2 className="text-5xl lg:text-7xl font-black brand-font text-[#2D5A27] mb-6">Core Values</h2>
             <p className="text-xl text-slate-500 font-medium tracking-tight">The pillars that define every decision we make.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {content.aboutValues.map((val, i) => (
              <div key={i} className={`group p-10 bg-white rounded-[3rem] border border-slate-100 hover:border-emerald-500 hover:shadow-2xl transition-all duration-500 animate-fade-in-up delay-${(i + 1) * 100}`}>
                <div className="w-12 h-12 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-12">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-2xl font-black brand-font mb-4 text-slate-900 group-hover:text-emerald-700 transition-colors">{val.title}</h4>
                <p className="text-slate-500 font-medium text-sm leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// --- PartnershipsPage Component ---
const PartnershipsPage = () => {
  const { content } = useApp();
  
  const iconMap: Record<string, React.ReactNode> = {
    'Users': <Users size={32} />,
    'ShieldCheck': <ShieldCheck size={32} />,
    'TrendingUp': <TrendingUp size={32} />,
    'Globe': <Globe size={32} />,
    'Handshake': <Handshake size={32} />
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="relative py-32 lg:py-52 bg-emerald-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover animate-zoom-slow" alt="Partnerships" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center text-white animate-scale-in">
          <h1 className="text-6xl lg:text-8xl font-black brand-font mb-8">{content.partnershipHeroTitle}</h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto font-medium text-emerald-100/80 leading-relaxed mb-12">
            {content.partnershipHeroSubtitle}
          </p>
          <button onClick={() => document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white text-emerald-900 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-emerald-50 transition-all shadow-2xl">
            Join the Registry
          </button>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 animate-fade-in-up">
            <h2 className="text-4xl lg:text-6xl font-black brand-font text-slate-900 mb-6">Partnership Segments</h2>
            <p className="text-xl text-slate-500 font-medium">We tailor our collaborations to create maximum impact value.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {content.partnershipCategories.map((cat, i) => (
              <div key={cat.id} className={`bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-50 hover-lift animate-fade-in-up delay-${(i+1)*100}`}>
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                  {iconMap[cat.iconName] || <Handshake size={32} />}
                </div>
                <h3 className="text-2xl font-black brand-font text-slate-900 mb-6">{cat.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium mb-10">{cat.description}</p>
                <div className="flex items-center gap-2 text-emerald-600 font-black text-xs uppercase tracking-widest cursor-pointer group">
                  Learn Criteria <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partnership-form" className="py-32 bg-[#F9F6F0]">
        <div className="max-w-7xl mx-auto px-4">
           <div className="bg-white rounded-[4rem] shadow-2xl border border-emerald-50 overflow-hidden flex flex-col lg:flex-row">
              <div className="lg:w-1/2 bg-[#2D5A27] p-16 lg:p-24 text-white flex flex-col justify-center">
                 <h2 className="text-4xl lg:text-6xl font-black brand-font mb-10 leading-tight">Apply to the<br/>Aviyo Network</h2>
                 <p className="text-lg text-emerald-100/60 font-medium mb-12">
                    Once submitted, our strategy team will review your organizational profile and align clinical or commercial synergy points.
                 </p>
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <CheckCircle2 className="text-emerald-400" />
                       <span className="font-bold">Clinical Verification</span>
                    </div>
                    <div className="flex items-center gap-4">
                       <CheckCircle2 className="text-emerald-400" />
                       <span className="font-bold">Sustainability Metrics Alignment</span>
                    </div>
                    <div className="flex items-center gap-4">
                       <CheckCircle2 className="text-emerald-400" />
                       <span className="font-bold">Co-branding Opportunity Hub</span>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2 p-12 lg:p-24">
                 <form className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                       <input placeholder="Organization Name" className="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all font-bold" />
                       <input placeholder="Authorized Email" className="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all font-bold" />
                    </div>
                    <select className="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 outline-none">
                       <option>Investor Inquiry</option>
                       <option>NGO Partnership</option>
                       <option>Institutional Research</option>
                       <option>Commercial Distributor</option>
                    </select>
                    <textarea placeholder="Describe Collaboration Synergy" className="w-full bg-slate-50 border border-slate-200 p-6 rounded-2xl h-40 resize-none outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"></textarea>
                    <button className="w-full bg-[#2D5A27] text-white py-6 rounded-2xl font-black text-xl shadow-2xl hover:bg-emerald-900 transition-all">Submit Registry Entry</button>
                 </form>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

// --- ContactPage ---
const ContactPage = () => {
  const { addSubmission, content } = useApp();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    addSubmission({
      id: Math.random().toString(36).substr(2, 9),
      name: fd.get('name') as string,
      email: fd.get('email') as string,
      type: fd.get('type') as any,
      message: fd.get('message') as string,
      date: new Date().toLocaleDateString(),
    });
    setSent(true);
  };

  return (
    <div className="min-h-screen py-24 bg-[#F9F6F0]">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-20">
        <div className="animate-slide-left">
          <h1 className="text-6xl font-black brand-font text-[#2D5A27] mb-8">Connect with Aviyo</h1>
          <p className="text-2xl text-slate-600 font-medium leading-relaxed mb-12">
            Scaling sustainable nutrition across East Africa. Whether you are an investor, partner, or consumer, we are here to discuss clinical plant-based solutions.
          </p>
          
          <div className="space-y-10">
            {[
              { icon: <Phone />, title: "Direct Support", detail: content.contactPhone },
              { icon: <Mail />, title: "Email Registry", detail: content.contactEmail },
              { icon: <MapPin />, title: "Regional Headquarters", detail: content.contactAddress }
            ].map((item, idx) => (
              <div key={idx} className={`flex gap-6 items-center animate-fade-in-up delay-${(idx + 1) * 100}`}>
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-[#2D5A27] shadow-xl shrink-0 hover:rotate-6 transition-transform">{item.icon}</div>
                <div>
                  <h4 className="font-black text-slate-900 text-xl tracking-tight">{item.title}</h4>
                  <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 md:p-16 rounded-[3.5rem] shadow-2xl border border-emerald-50 h-fit animate-fade-in delay-300">
          <h3 className="text-3xl font-black text-slate-900 mb-10 brand-font">Submit Inquiry</h3>
          {sent ? (
             <div className="text-center py-20 animate-scale-in">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={40}/></div>
                <h2 className="text-3xl font-black brand-font mb-4">Message Logged</h2>
                <button onClick={() => setSent(false)} className="text-[#2D5A27] font-black uppercase tracking-widest text-xs border-b-2 border-emerald-500">Send Another</button>
             </div>
          ) : (
            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-8">
                <input name="name" required className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" placeholder="Name" />
                <input name="email" type="email" required className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" placeholder="Email" />
              </div>
              <select name="type" className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-500 outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all">
                <option value="General">General Inquiry</option>
                <option value="Partnership">Partnership Inquiry</option>
                <option value="Career">Career Application</option>
                <option value="Consultation">Clinical Consultation</option>
              </select>
              <textarea name="message" required className="w-full bg-slate-50 border border-slate-200 px-6 py-6 rounded-2xl h-32 resize-none outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" placeholder="Message"></textarea>
              <button type="submit" className="w-full bg-[#2D5A27] text-white py-6 rounded-2xl font-black text-xl shadow-2xl hover:bg-emerald-900 hover:scale-[1.02] transition-all">Submit Securely</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Navbar ---
const GlobalNavbar = () => {
  const { role, logout } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Innovation', path: '/products' },
    { name: 'Blog', path: '/blog' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-[#2D5A27] rounded-xl flex items-center justify-center text-white font-black text-3xl shadow-lg group-hover:rotate-6 transition-transform">A</div>
          <div className="flex flex-col">
            <span className="text-2xl font-black brand-font text-[#2D5A27] tracking-tighter leading-none">AVIYO</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-emerald-800/60 mt-1">Plant Nutrition Ltd</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map(link => (
            <Link key={link.name} to={link.path} className={`text-sm font-bold tracking-tight transition-all duration-300 relative group ${location.pathname === link.path ? 'text-[#2D5A27]' : 'text-slate-500 hover:text-[#2D5A27]'}`}>
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-emerald-500 transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}
          <Link to="/partnerships" className="bg-[#2D5A27] text-white px-8 py-3 rounded-full text-sm font-black shadow-xl hover:bg-emerald-900 transition-all hover:scale-105 active:scale-95">
            Partnership Hub
          </Link>
          {role === 'ADMIN' ? (
             <Link to="/admin" className="text-[10px] text-emerald-600 hover:text-emerald-800 uppercase tracking-widest font-black transition-colors ml-4">Admin Panel</Link>
          ) : (
             <Link to="/admin/login" className="text-[10px] text-slate-300 hover:text-slate-500 uppercase tracking-widest font-black transition-colors ml-4">Staff Login</Link>
          )}
        </div>

        <button className="lg:hidden p-2 text-[#2D5A27] bg-emerald-50 rounded-lg transition-transform active:scale-90" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-emerald-50 animate-fade-in-up">
          <div className="px-6 py-10 flex flex-col gap-6 font-black text-xl text-[#2D5A27]">
            {navLinks.map((link, idx) => (
              <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className={`hover:translate-x-2 transition-transform animate-fade-in-up delay-${idx * 50}`}>
                {link.name}
              </Link>
            ))}
            <Link to="/partnerships" onClick={() => setIsOpen(false)} className="bg-[#2D5A27] text-white text-center py-5 rounded-2xl shadow-2xl mt-4 animate-scale-in">
              Partner with Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Page Placeholders with Animations ---
const ProductsPage = () => {
  const { content } = useApp();
  return (
    <div className="bg-white min-h-screen pb-32">
      <div className="h-[45vh] bg-[#2D5A27] flex items-center justify-center text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1600718374662-0483d2b9d40d?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover animate-zoom-slow" alt="Innovation" />
        </div>
        <div className="relative z-10 animate-scale-in">
          <h1 className="text-6xl lg:text-8xl font-black text-white brand-font mb-4">Innovation Catalog</h1>
          <p className="text-emerald-100 font-bold tracking-[0.4em] uppercase text-xs">Clinical Grade Formulations</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 -mt-24 relative z-20 space-y-24">
        {content.products.map((p, i) => (
          <div key={p.id} className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white rounded-[3rem] shadow-xl overflow-hidden border border-emerald-50 animate-fade-in-up delay-${(i + 1) * 100}`}>
            <div className="lg:w-1/2 h-[500px] lg:h-auto overflow-hidden">
              <img src={p.image} className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000" alt={p.name} />
            </div>
            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
              <span className="text-xs font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full w-fit mb-6 animate-fade-in-up">{p.category}</span>
              <h2 className="text-5xl font-black brand-font text-slate-900 mb-6 animate-fade-in-up delay-100">{p.name}</h2>
              <p className="text-xl text-slate-500 mb-10 leading-relaxed font-medium animate-fade-in-up delay-200">{p.description}</p>
              <Link to="/contact" className="bg-[#2D5A27] text-white px-10 py-5 rounded-full font-black text-lg text-center hover:bg-emerald-900 transition-all shadow-xl w-full lg:w-fit hover:scale-105 active:scale-95 animate-fade-in-up delay-300">
                Get Commercial Quote
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const BlogPage = () => {
  const { content } = useApp();
  return (
    <div className="bg-white min-h-screen py-24 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl lg:text-7xl font-black brand-font text-[#2D5A27] mb-12 animate-fade-in-up">Clinical Journal</h1>
        <div className="grid md:grid-cols-3 gap-10">
          {content.blogPosts.map((post, idx) => (
            <div key={post.id} className={`bg-white rounded-3xl overflow-hidden shadow-xl border border-emerald-50 hover-lift animate-fade-in-up delay-${(idx + 1) * 100}`}>
              <div className="overflow-hidden">
                <img src={post.image} className="w-full h-64 object-cover hover:scale-110 transition-transform duration-1000" alt={post.title} />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-black brand-font mb-4 text-slate-900">{post.title}</h3>
                <p className="text-slate-500 font-medium mb-6">{post.excerpt}</p>
                <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                  <span className="text-[10px] font-black uppercase text-emerald-600">{post.author}</span>
                  <button className="text-[#2D5A27] font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">Read More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const { content } = useApp();
  return (
    <div className="bg-[#F9F6F0] min-h-screen py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl lg:text-7xl font-black brand-font text-[#2D5A27] mb-12 text-center animate-fade-in-up">Visual Journey</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.gallery.map((img, idx) => (
            <div key={img.id} className={`group relative rounded-3xl overflow-hidden shadow-xl aspect-square animate-scale-in delay-${(idx + 1) * 100}`}>
              <img src={img.url} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000" alt={img.caption} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8 text-white">
                <p className="font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CareersPage = () => {
  const { content } = useApp();
  return (
    <div className="bg-white min-h-screen py-24">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl lg:text-7xl font-black brand-font text-[#2D5A27] mb-12 text-center animate-fade-in-up">Join the Team</h1>
        <div className="space-y-6">
          {content.careers.map((job, idx) => (
            <div key={job.id} className={`p-8 bg-slate-50 rounded-3xl border border-slate-100 flex justify-between items-center hover:bg-emerald-50 transition-all group animate-fade-in-up delay-${(idx + 1) * 100}`}>
              <div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">{job.title}</h3>
                <div className="flex gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>{job.location}</span> • <span>{job.type}</span>
                </div>
              </div>
              <Link to="/contact" className="bg-[#2D5A27] text-white px-8 py-3 rounded-xl font-black text-xs uppercase group-hover:scale-110 active:scale-95 transition-all">Apply</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LoginPage = () => {
  const { login, role } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (role === 'ADMIN') navigate('/admin');
  }, [role, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, pass)) {
      navigate('/admin');
    } else {
      setError('Invalid registry credentials.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-[#F9F6F0] px-4 py-20">
      <div className="bg-white p-12 lg:p-16 rounded-[3rem] shadow-xl border border-emerald-50 max-w-lg w-full animate-scale-in">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#2D5A27] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl hover:rotate-12 transition-transform"><Lock size={32}/></div>
          <h1 className="text-4xl font-black brand-font text-slate-900 mb-2">CMS Gateway</h1>
        </div>
        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-bold mb-8 animate-shake">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" placeholder="Official Email" />
          <div className="relative">
            <input type={showPass ? 'text' : 'password'} required value={pass} onChange={(e) => setPass(e.target.value)} className="w-full bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl font-bold outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" placeholder="Registry Key" />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-6 top-[1.2rem] text-slate-300 hover:text-emerald-500 transition-colors">{showPass ? <EyeOff size={20}/> : <Eye size={20}/>}</button>
          </div>
          <button type="submit" className="w-full bg-[#2D5A27] text-white py-6 rounded-2xl font-black text-xl shadow-2xl hover:bg-emerald-900 hover:scale-[1.02] active:scale-[0.98] transition-all">Initialize Access</button>
        </form>
      </div>
    </div>
  );
};

// --- Footer ---
const Footer = () => {
  const { content } = useApp();
  return (
    <footer className="bg-[#1a3316] text-white pt-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-20 animate-fade-in">
          {/* Brand Col */}
          <div className="space-y-8 animate-fade-in-up">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#2D5A27] font-black text-3xl shadow-2xl group-hover:rotate-6 transition-transform">A</div>
              <div className="flex flex-col">
                <span className="text-3xl font-black brand-font tracking-tighter leading-none">AVIYO</span>
                <span className="text-[8px] font-black uppercase tracking-[0.3em] text-emerald-300/60 mt-1">Sustainable Growth</span>
              </div>
            </Link>
            <p className="text-emerald-100/60 leading-relaxed text-base font-medium">
              {content.footerDescription}
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all hover:scale-110"><Icon size={18} /></a>
              ))}
            </div>
          </div>

          {/* Nav Columns with staggered animation */}
          {[
            { title: "Company", links: ["Our Story", "Impact Hub", "Careers", "Partner Registry"], paths: ["/about", "/impact", "/careers", "/partnerships"] },
            { title: "Resources", links: ["Clinical Journal", "Product Catalog", "Media Gallery"], paths: ["/blog", "/products", "/gallery"] }
          ].map((col, idx) => (
            <div key={idx} className={`animate-fade-in-up delay-${(idx + 1) * 100}`}>
              <h4 className="font-black brand-font text-xl mb-8 text-white">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link to={col.paths[lIdx]} className="text-emerald-100/50 hover:text-white transition-all text-sm font-bold uppercase tracking-widest hover:translate-x-1 inline-block">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Col */}
          <div className="animate-fade-in-up delay-300">
            <h4 className="font-black brand-font text-xl mb-8 text-white">Contact</h4>
            <ul className="space-y-6">
              {[
                { icon: <MapPin size={20} />, text: content.contactAddress },
                { icon: <Phone size={20} />, text: content.contactPhone },
                { icon: <Mail size={20} />, text: content.contactEmail }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start group">
                  <div className="text-emerald-400 shrink-0 group-hover:scale-125 transition-transform">{item.icon}</div>
                  <span className="text-emerald-100/60 text-sm font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 animate-fade-in">
          <p className="text-[10px] font-black uppercase tracking-widest text-center md:text-left">
            &copy; {new Date().getFullYear()} Aviyo Plant-Based Nutrition Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <Link to="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-emerald-400 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Admin Implementation ---
const AdminDashboard = () => {
  const { content, updateContent, submissions } = useApp();
  const [tab, setTab] = useState('MESSAGES');
  
  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 animate-fade-in">
      <div className="max-w-7xl auto">
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {['MESSAGES', 'CONTENT', 'PARTNERSHIPS', 'CONTACT'].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-xs shrink-0 transition-all ${tab === t ? 'bg-[#2D5A27] text-white shadow-lg' : 'bg-white hover:bg-emerald-50'}`}>
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        
        <div className="animate-fade-in-up">
            {tab === 'MESSAGES' && (
              <div className="bg-white rounded-[2rem] shadow-xl overflow-hidden animate-scale-in">
                <table className="w-full text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-[10px] font-black uppercase text-slate-400">
                      <th className="px-8 py-6">Sender</th>
                      <th className="px-8 py-6">Type</th>
                      <th className="px-8 py-6">Message</th>
                      <th className="px-8 py-6">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.map((s, idx) => (
                      <tr key={s.id} className="border-t border-slate-50 hover:bg-slate-50 transition-all animate-fade-in delay-75">
                        <td className="px-8 py-6 font-bold">{s.name}<br/><span className="text-xs font-normal text-slate-400">{s.email}</span></td>
                        <td className="px-8 py-6"><span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase">{s.type}</span></td>
                        <td className="px-8 py-6 text-sm text-slate-500 italic">"{s.message}"</td>
                        <td className="px-8 py-6 text-xs text-slate-400">{s.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tab === 'CONTENT' && (
              <div className="bg-white p-12 rounded-[2rem] shadow-xl space-y-12 animate-scale-in">
                 <h2 className="text-2xl font-black brand-font">Primary Site Content</h2>
                 <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Hero Title</label>
                       <input className="w-full border p-4 rounded-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.heroTitle} onChange={e => updateContent({ heroTitle: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Hero Subtitle</label>
                       <input className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.heroSubtitle} onChange={e => updateContent({ heroSubtitle: e.target.value })} />
                    </div>
                    <div className="lg:col-span-2 space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Mission Statement</label>
                       <textarea className="w-full border p-4 rounded-xl h-32 outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.aboutMission} onChange={e => updateContent({ aboutMission: e.target.value })} />
                    </div>
                 </div>
              </div>
            )}

            {tab === 'PARTNERSHIPS' && (
              <div className="bg-white p-12 rounded-[2rem] shadow-xl space-y-12 animate-scale-in">
                 <h2 className="text-2xl font-black brand-font">Partnership Registry Settings</h2>
                 <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Partnership Hero Title</label>
                       <input className="w-full border p-4 rounded-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.partnershipHeroTitle} onChange={e => updateContent({ partnershipHeroTitle: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Partnership Hero Subtitle</label>
                       <input className="w-full border p-4 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.partnershipHeroSubtitle} onChange={e => updateContent({ partnershipHeroSubtitle: e.target.value })} />
                    </div>
                 </div>
                 <p className="text-xs text-slate-400 italic font-medium">Full category CRUD available in advanced views.</p>
              </div>
            )}

            {tab === 'CONTACT' && (
              <div className="bg-white p-12 rounded-[2rem] shadow-xl space-y-12 animate-scale-in">
                 <h2 className="text-2xl font-black brand-font">Contact & Branding Registry</h2>
                 <div className="grid lg:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Public Support Email</label>
                       <input className="w-full border p-4 rounded-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.contactEmail} onChange={e => updateContent({ contactEmail: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Public Phone Number</label>
                       <input className="w-full border p-4 rounded-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.contactPhone} onChange={e => updateContent({ contactPhone: e.target.value })} />
                    </div>
                    <div className="lg:col-span-2 space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Registered Office Address</label>
                       <input className="w-full border p-4 rounded-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.contactAddress} onChange={e => updateContent({ contactAddress: e.target.value })} />
                    </div>
                    <div className="lg:col-span-2 space-y-2">
                       <label className="text-[10px] font-black uppercase text-slate-400">Footer Brand Description</label>
                       <textarea className="w-full border p-4 rounded-xl h-24 outline-none focus:ring-2 focus:ring-emerald-500/20" value={content.footerDescription} onChange={e => updateContent({ footerDescription: e.target.value })} />
                    </div>
                 </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

const AppContent = () => {
  const { role } = useApp();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen selection:bg-emerald-500 selection:text-white">
      <GlobalNavbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/impact" element={<div className="py-60 text-center font-black text-4xl brand-font bg-emerald-900 text-white animate-fade-in-up">Impact Analysis Center</div>} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/*" element={role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
        </Routes>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

const App = () => (
  <AppProvider>
    <Router>
      <AppContent />
    </Router>
  </AppProvider>
);

export default App;
