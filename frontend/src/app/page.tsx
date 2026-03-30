"use client";

import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, UploadCloud, Terminal, X, Loader2, Database, History, ChevronRight, Check, AlertCircle, BookOpen } from 'lucide-react';
import { ResultCard } from '../components/ResultCard';

const GuideTab = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-3xl shadow-2xl">
      <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
        <Sparkles className="w-6 h-6 text-purple-400" />
        Capabilities & Prompts
      </h3>
      <p className="text-zinc-400 mb-8 leading-relaxed font-medium">
        UXTest AI uses an intelligent orchestrator to automatically route your request to the correct QA agent. You don't need to select a mode—just type naturally! Here are the 5 core capabilities and example prompts to trigger them.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-black/40 border border-zinc-800/80 p-6 rounded-2xl hover:border-emerald-500/50 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
          <h4 className="text-emerald-400 font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><Check className="w-4 h-4" /> Functional Test Suites</h4>
          <p className="text-sm text-zinc-400 mb-4 relative z-10">Generates comprehensive step-by-step test cases for any feature requirement.</p>
          <div className="bg-zinc-900/80 p-3 rounded-lg border border-emerald-500/20 text-xs text-zinc-300 font-mono relative z-10">
            "We are building a shopping cart where users can apply promo codes. Give me all the functional test cases."
          </div>
        </div>

        <div className="bg-black/40 border border-zinc-800/80 p-6 rounded-2xl hover:border-blue-500/50 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
          <h4 className="text-blue-400 font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><History className="w-4 h-4" /> Exploratory Matrix</h4>
          <p className="text-sm text-zinc-400 mb-4 relative z-10">Identifies deep edge cases, hidden risks, and creative breakdown scenarios.</p>
          <div className="bg-zinc-900/80 p-3 rounded-lg border border-blue-500/20 text-xs text-zinc-300 font-mono relative z-10">
            "What are the major risk areas and edge cases for a user trying to reset their password via SMS?"
          </div>
        </div>

        <div className="bg-black/40 border border-zinc-800/80 p-6 rounded-2xl hover:border-purple-500/50 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors" />
          <h4 className="text-purple-400 font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><AlertCircle className="w-4 h-4" /> Responsive UI</h4>
          <p className="text-sm text-zinc-400 mb-4 relative z-10">Provide an image or describe a layout to find breakpoint failures.</p>
          <div className="bg-zinc-900/80 p-3 rounded-lg border border-purple-500/20 text-xs text-zinc-300 font-mono relative z-10">
            "Analyze this uploaded dashboard screenshot for mobile responsive layout issues on an iPhone screen."
          </div>
        </div>

        <div className="bg-black/40 border border-zinc-800/80 p-6 rounded-2xl hover:border-pink-500/50 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl group-hover:bg-pink-500/10 transition-colors" />
          <h4 className="text-pink-400 font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><UploadCloud className="w-4 h-4" /> UX / Accessibility</h4>
          <p className="text-sm text-zinc-400 mb-4 relative z-10">Finds WCAG violations, contrast issues, and usability bugs from screenshots.</p>
          <div className="bg-zinc-900/80 p-3 rounded-lg border border-pink-500/20 text-xs text-zinc-300 font-mono relative z-10">
            "Review this login popup image. Are there any UX or color contrast accessibility issues?"
          </div>
        </div>

        <div className="bg-black/40 border border-zinc-800/80 p-6 rounded-2xl hover:border-red-500/50 transition-colors group relative overflow-hidden md:col-span-2">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-colors" />
          <h4 className="text-red-400 font-bold text-lg mb-2 relative z-10 flex items-center gap-2"><X className="w-4 h-4" /> Defect Reporting</h4>
          <p className="text-sm text-zinc-400 mb-4 relative z-10">Converts messy notes or unstructured user complaints into professional bug tickets.</p>
          <div className="bg-zinc-900/80 p-3 rounded-lg border border-red-500/20 text-xs text-zinc-300 font-mono relative z-10">
            "When I click the profile button it just loads forever and the console says 500 server error. Write a bug ticket."
          </div>
        </div>

      </div>

      {/* 🚀 FUTURE ROADMAP SECTION */}
      <div className="mt-12 pt-8 border-t border-zinc-800/50">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
          <Database className="w-5 h-5 text-zinc-400" />
          Future Integration Roadmap
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800/80 border-dashed hover:border-emerald-500/30 transition-colors">
             <h4 className="text-emerald-400 font-bold text-sm mb-2 flex items-center gap-2"><Sparkles className="w-4 h-4"/> Figma Auto-Audit API</h4>
             <p className="text-zinc-500 text-sm leading-relaxed">Paste a Figma URL into the chat. The orchestrator will automatically pull vector nodes, extract layout data, and autonomously run WCAG and responsive UI audits without needing manual screenshot uploads.</p>
          </div>
          
          <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800/80 border-dashed hover:border-blue-500/30 transition-colors">
             <h4 className="text-blue-400 font-bold text-sm mb-2 flex items-center gap-2"><Terminal className="w-4 h-4"/> Playwright E2E Scripts</h4>
             <p className="text-zinc-500 text-sm leading-relaxed">Instead of generating purely natural language Functional Test Suites, the system will instantly compile executable Playwright or Cypress TypeScript files mapped to the user story, ready to launch.</p>
          </div>
          
          <div className="bg-zinc-900/40 p-5 rounded-xl border border-zinc-800/80 border-dashed hover:border-purple-500/30 transition-colors">
             <h4 className="text-purple-400 font-bold text-sm mb-2 flex items-center gap-2"><Check className="w-4 h-4"/> Jira Webhooks</h4>
             <p className="text-zinc-500 text-sm leading-relaxed">Generated Defect Reports and Bug Matrices will feature a 1-click 'Push to Jira' button, instantly mapping the parsed JSON payload to Jira Cloud via OAuth webhooks to populate Sprint boards natively.</p>
          </div>

        </div>
      </div>
    </div>
  </div>
);

export default function Home() {
  const [textInput, setTextInput] = useState("");
  const [activeTab, setActiveTab] = useState<'copilot'|'guide'>('copilot');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSessionId(`session_${Math.random().toString(36).substr(2, 9)}`);
    setMounted(true);
  }, []);
  
  // Dashboard states
  const [historyItems, setHistoryItems] = useState([
    { id: 1, title: 'Login Edge Cases', time: '10 mins ago', type: 'exploratory_testing' },
    { id: 2, title: 'Checkout CSS Bug', time: '1 hr ago', type: 'bug_report' }
  ]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput && !file) {
      setError("Please provide a text description or an image to analyze.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let response;
      if (file) {
        const formData = new FormData();
        formData.append('file', file);
        if (textInput) formData.append('text', textInput);
        formData.append('session_id', sessionId); // Send session for memory
        
        response = await axios.post('http://127.0.0.1:8000/analyze/image', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        response = await axios.post('http://127.0.0.1:8000/analyze/text', {
          text: textInput,
          session_id: sessionId
        });
      }

      setResult(response.data);
      
      // Optomistically add to local UI history mock
      setHistoryItems(prev => [
         { id: Date.now(), title: textInput.slice(0, 20) + '...', time: 'Just now', type: response.data.task },
         ...prev
      ]);

    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || "An error occurred while connecting to the AI backend.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-purple-500/30 flex overflow-hidden">
      
      {/* GLOBAL BACKGROUND EFFECTS */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-purple-900/10 via-zinc-900/5 to-[#09090b]" />
         <div className="absolute -top-40 -left-60 w-[800px] h-[800px] bg-indigo-900/5 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-fuchsia-900/10 rounded-full blur-[150px]" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* LEFT SIDEBAR (History & Memory) */}
      <aside className="w-80 h-screen hidden lg:flex flex-col border-r border-white/5 bg-black/40 backdrop-blur-2xl z-10 relative">
        <div className="p-6 border-b border-white/5">
           <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent flex items-center gap-3 drop-shadow-sm">
             <div className="p-2bg-purple-500/20 rounded-xl border border-purple-500/30">
                <Terminal className="w-6 h-6 text-purple-400" />
             </div>
             UXTest AI
           </h1>
           <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
             <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active Session
           </div>
        </div>

        <div className="p-6 flex-1 overflow-y-auto">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                 <Database className="w-4 h-4"/> Vector Workspace
              </h3>
           </div>
           
           <div className="space-y-3">
             {historyItems.map((item, i) => (
                <div key={item.id} className="group p-3 rounded-xl bg-white/5 border border-white/5 hover:border-purple-500/30 hover:bg-white/10 transition-all cursor-pointer">
                   <h4 className="text-sm font-semibold text-zinc-200 mb-1 flex justify-between items-center">
                     {item.title}
                     <ChevronRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-purple-400 transition-colors" />
                   </h4>
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono uppercase text-purple-400/80 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">{item.type.replace('_',' ')}</span>
                      <span className="text-[10px] text-zinc-500">{item.time}</span>
                   </div>
                </div>
             ))}
           </div>
        </div>

        <div className="p-6 border-t border-white/5 bg-black/20">
           <div className="text-xs text-zinc-500 leading-relaxed font-medium">
             Memory actively syncing contexts to local FAISS index. Session ID: <span className="text-zinc-400 font-mono">{mounted ? sessionId.split('_')[1] : '...'}</span>
           </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 h-screen overflow-y-auto relative z-10 scroll-smooth">
        <div className="max-w-4xl mx-auto px-6 py-4 lg:py-6">
                   <header className="mb-6">
             <div className="flex items-center justify-between mb-6">
               <div>
                 <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-2 drop-shadow-md">
                    Black Box QA Copilot
                 </h2>
                 <p className="text-lg text-zinc-400 font-medium max-w-2xl leading-relaxed">
                    Describe a feature, submit a messy user story, or drag a UI screenshot. Our Gemini-powered orchestrator will route it to the exact QA agent needed.
                 </p>
               </div>
             </div>

             <div className="flex gap-2 border-b border-zinc-800 pb-0">
               <button 
                 type="button"
                 onClick={() => setActiveTab('copilot')}
                 className={`px-4 py-3 text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all ${activeTab === 'copilot' ? 'border-purple-500 text-purple-400' : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'}`}
               >
                 <Terminal className="w-4 h-4" /> Copilot
               </button>
               <button 
                 type="button"
                 onClick={() => setActiveTab('guide')}
                 className={`px-4 py-3 text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all ${activeTab === 'guide' ? 'border-purple-500 text-purple-400' : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700'}`}
               >
                 <BookOpen className="w-4 h-4" /> Prompt Guide
               </button>
             </div>
          </header>

          <AnimatePresence mode="wait">
            {activeTab === 'guide' ? (
              <motion.div key="guide" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                <GuideTab />
              </motion.div>
            ) : (
              <motion.div key="copilot" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {/* INPUT FORMS */}
                <form onSubmit={handleSubmit} className="space-y-4 relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl blur opacity-20 transition duration-500 group-hover:opacity-40"></div>
                  
                  <div className="relative bg-zinc-900/60 backdrop-blur-3xl p-3 rounded-3xl border border-zinc-800/80 shadow-2xl transition-all duration-300 focus-within:border-purple-500/50 focus-within:ring-1 focus-within:ring-purple-500/50">
                    
                    <div 
                      {...getRootProps()} 
                      className={`flex flex-col h-full bg-black/40 rounded-2xl overflow-hidden transition-all duration-300 ${
                        isDragActive ? 'bg-purple-500/10 ring-2 ring-purple-500/50 scale-[0.99]' : ''
                      }`}
                    >
                      <input {...getInputProps()} />
                      <textarea
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        onClick={(e) => e.stopPropagation()} // Prevent textarea click from opening file dialog
                        placeholder="Ask the AI to generate test cases, analyze a layout, or drop an image..."
                        className="w-full min-h-[140px] bg-transparent border-none resize-none px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:ring-0 text-base font-medium"
                      />
                      
                      {/* Integrated Attachment Bar */}
                      <div className="flex items-center justify-between px-4 pb-4 mt-2">
                         <div className="flex items-center gap-3">
                            <button 
                               type="button" 
                               // onClick mapped directly by getRootProps if noClick isn't true, but since it is wrapper, this works naturally
                               className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-purple-400 transition-colors border border-white/5 flex items-center justify-center group"
                            >
                               <UploadCloud className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </button>
                            
                            {file && (
                               <div 
                                 onClick={(e) => e.stopPropagation()} 
                                 className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 py-1.5 px-3 rounded-xl animate-in fade-in slide-in-from-left-2 cursor-default"
                               >
                                  <div className="w-8 h-8 rounded-md bg-black/60 flex items-center justify-center overflow-hidden border border-emerald-500/30">
                                     {file.type.startsWith('image/') ? (
                                        <img src={URL.createObjectURL(file)} alt="preview" className="w-full h-full object-cover opacity-90" />
                                     ) : (
                                        <Check className="w-4 h-4 text-emerald-400" />
                                     )}
                                  </div>
                                  <div className="flex flex-col justify-center">
                                     <span className="text-xs font-bold text-emerald-400 truncate max-w-[150px] leading-tight">{file.name}</span>
                                     <span className="text-[10px] text-zinc-500 font-medium leading-tight">{(file.size / 1024).toFixed(1)} KB</span>
                                  </div>
                                  <button 
                                     type="button" 
                                     onClick={(e) => { e.stopPropagation(); setFile(null); }} 
                                     className="p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-md text-zinc-400 transition-colors ml-1"
                                  >
                                     <X className="w-4 h-4" />
                                  </button>
                               </div>
                            )}
                         </div>

                         {!file && (
                            <div className="text-xs text-zinc-600 font-medium hidden sm:block pr-2">
                               <Sparkles className="w-3.5 h-3.5 inline-block mr-1 opacity-50" />
                               Paste, click, or drag & drop images
                            </div>
                         )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 px-2">
                     <div className="text-xs font-semibold text-zinc-500 flex items-center gap-2">
                       <History className="w-4 h-4"/> Conversation memory enabled
                     </div>
                     
                     <button
                        type="submit"
                        disabled={isLoading}
                        className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full p-px font-semibold text-white shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-purple-500 via-indigo-500 to-purple-500 opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-[spin_3s_linear_infinite]" />
                        <div className="relative flex h-full w-full items-center justify-center gap-2 rounded-full bg-black px-8 py-2 transition-all duration-300 group-hover:bg-zinc-900">
                          {isLoading ? (
                            <><Loader2 className="w-4 h-4 animate-spin text-purple-400"/> Processing via Router...</>
                          ) : (
                            <><Sparkles className="w-4 h-4 text-purple-400 group-hover:animate-pulse" /> Run Copilot</>
                          )}
                        </div>
                      </button>
                  </div>
                </form>

                {/* Error State */}
                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} 
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-8"
                    >
                      <div className="p-4 bg-red-950/40 border border-red-500/30 text-red-400 rounded-2xl flex items-start gap-3 shadow-lg">
                         <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                         <p className="text-sm font-medium leading-relaxed">{error}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Dynamic Results Stream */}
                <AnimatePresence>
                  {result && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-16 pb-20"
                    >
                      <div className="flex items-center gap-4 mb-8">
                         <div className="w-12 h-px bg-gradient-to-r from-transparent to-purple-500" />
                         <h2 className="text-2xl font-black uppercase tracking-widest text-white shadow-sm">
                           Output Stream
                         </h2>
                         <div className="flex-1 h-px bg-gradient-to-l from-transparent to-purple-500 opacity-50" />
                      </div>
                      
                      <ResultCard data={result} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}
