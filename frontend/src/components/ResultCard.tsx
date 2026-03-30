"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, FileDown, AlertCircle, AlertTriangle, Info, Download, Loader2, Terminal, X, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

interface ResultCardProps {
  data: any;
}

const getSeverityStyles = (severity: string) => {
  switch (severity?.toLowerCase()) {
    case 'high':
      return 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]';
    case 'medium':
      return 'bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]';
    case 'low':
      return 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]';
    default:
      return 'bg-zinc-800 text-zinc-300 border border-zinc-700';
  }
};

const getSeverityIcon = (severity: string) => {
  switch (severity?.toLowerCase()) {
    case 'high':
      return <AlertCircle className="w-4 h-4 flex-shrink-0" />;
    case 'medium':
      return <AlertTriangle className="w-4 h-4 flex-shrink-0" />;
    case 'low':
      return <Info className="w-4 h-4 flex-shrink-0" />;
    default:
      return null;
  }
};

export const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  if (!data) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportPDF = async () => {
    if (!printRef.current) return;
    setIsExporting(true);
    try {
      await new Promise(r => setTimeout(r, 100));
      
      const dataUrl = await toPng(printRef.current, {
        backgroundColor: '#09090b',
        pixelRatio: 2,
        style: {
          transform: 'scale(1)', // Ensure no CSS transforms conflict
          transformOrigin: 'top left',
        }
      });
      
      const img = new Image();
      img.src = dataUrl;
      await new Promise(r => { img.onload = r });
      
      const width = img.width / 2;
      const height = img.height / 2;
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [width, height]
      });
      
      pdf.addImage(dataUrl, 'PNG', 0, 0, width, height);
      pdf.save(`UXTest_${data.task}_Report.pdf`);
    } catch (err) {
      console.error("PDF generation failed", err);
    } finally {
      setIsExporting(false);
    }
  };

  const renderContent = () => {
    const task = data.task;
    
    switch (task) {
      case 'functional_testing':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 mb-6 drop-shadow-sm">Generated Test Suite</h3>
            {data.test_cases?.map((tc: any, index: number) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                key={tc.id || index} 
                className="p-6 rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-700 hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl" />
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <h4 className="text-xl font-bold text-white tracking-wide">[{tc.id}] {tc.title}</h4>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${getSeverityStyles(tc.priority)}`}>
                    {getSeverityIcon(tc.priority)} {tc.priority} Priority
                  </span>
                </div>
                
                <p className="text-zinc-300 mb-6 font-medium leading-relaxed relative z-10">{tc.description}</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
                  <div className="bg-black/40 rounded-xl p-5 border border-zinc-800 shadow-inner">
                    <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />Execution Steps
                    </h5>
                    <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-300">
                      {tc.steps?.map((step: string, i: number) => <li key={i} className="pl-1">{step}</li>)}
                    </ol>
                  </div>
                  
                  <div className="bg-emerald-900/20 rounded-xl p-5 border border-emerald-500/20 shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]">
                    <h5 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />Expected Result
                    </h5>
                    <div className="text-sm text-emerald-50 font-medium leading-relaxed prose prose-invert prose-emerald max-w-none">
                      <ReactMarkdown>{tc.expected_result}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'responsive_testing':
      case 'ux_analysis':
        const issues = data.issues || [];
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-6 drop-shadow-sm">
              {task === 'responsive_testing' ? 'Responsive Issues Matrix' : 'UX Accessibility Report'}
            </h3>
            {issues.map((issue: any, index: number) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                key={index} 
                className="p-6 rounded-2xl bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 hover:border-purple-500/40 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-20 h-32 bg-purple-500/10 rounded-full blur-2xl" />
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <h4 className="font-bold text-lg text-white capitalize flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    {issue.device_type || issue.issue_type} Insight
                  </h4>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${getSeverityStyles(issue.severity)}`}>
                    {getSeverityIcon(issue.severity)} {issue.severity}
                  </span>
                </div>
                
                <p className="text-zinc-300 text-sm mb-5 leading-relaxed relative z-10 bg-black/30 p-4 rounded-xl shadow-inner border border-zinc-800/50">
                  {issue.issue_description || issue.description}
                </p>
                
                <div className="bg-gradient-to-r from-purple-500/10 to-transparent border-l-4 border-purple-500 p-4 rounded-r-xl relative z-10">
                  <p className="text-sm text-purple-100 flex gap-2">
                    <span className="font-bold text-purple-400 uppercase tracking-widest text-xs mt-0.5">Fix:</span> 
                    <span className="prose prose-invert prose-sm"><ReactMarkdown>{issue.suggestion || issue.recommendation}</ReactMarkdown></span>
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        );

      case 'bug_report':
        return (
          <div className="space-y-6 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400 mb-6 drop-shadow-sm">Defect Ticket</h3>
            <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl mix-blend-screen pointer-events-none" />
              
              <div className="bg-gradient-to-r from-black to-zinc-900 p-6 border-b border-zinc-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                <h2 className="text-xl font-bold text-white tracking-wide">{data.title}</h2>
                <div className="flex gap-3">
                  <span className={`px-3 py-1.5 flex items-center gap-1.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-sm ${getSeverityStyles(data.severity)}`}>
                    <AlertTriangle className="w-3.5 h-3.5"/> Sev {data.severity}
                  </span>
                  <span className={`px-3 py-1.5 flex items-center gap-1.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-sm border border-zinc-600 bg-zinc-800 text-zinc-300`}>
                    Pri: {data.priority}
                  </span>
                </div>
              </div>
              
              <div className="p-6 md:p-8 space-y-8 relative z-10">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2 flex items-center gap-2 border-b border-zinc-800 pb-2">
                    <Info className="w-4 h-4" /> Description
                  </h4>
                  <p className="text-zinc-200 text-sm leading-relaxed">{data.description}</p>
                </div>
                
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-bold mb-2 flex items-center gap-2 border-b border-zinc-800 pb-2">
                    <Terminal className="w-4 h-4" /> Steps to Reproduce
                  </h4>
                  <ol className="list-decimal list-outside ml-4 space-y-2 text-sm text-zinc-300 bg-black/40 p-5 rounded-xl border border-zinc-800/80 shadow-inner">
                    {data.steps_to_reproduce?.map((s: string, i: number) => <li key={i} className="pl-2">{s}</li>)}
                  </ol>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="bg-red-950/20 border border-red-500/20 p-5 rounded-xl shadow-[inset_0_0_20px_rgba(239,68,68,0.02)]">
                    <h4 className="text-xs uppercase tracking-widest text-red-400 font-bold mb-3 flex items-center gap-2">
                       <X className="w-4 h-4"/> Actual Result
                    </h4>
                    <div className="text-sm text-red-100/90 font-medium prose prose-invert prose-sm"><ReactMarkdown>{data.actual_result}</ReactMarkdown></div>
                  </div>
                  <div className="bg-emerald-950/20 border border-emerald-500/20 p-5 rounded-xl shadow-[inset_0_0_20px_rgba(16,185,129,0.02)]">
                    <h4 className="text-xs uppercase tracking-widest text-emerald-400 font-bold mb-3 flex items-center gap-2">
                       <Check className="w-4 h-4"/> Expected Result
                    </h4>
                    <div className="text-sm text-emerald-100/90 font-medium prose prose-invert prose-sm"><ReactMarkdown>{data.expected_result}</ReactMarkdown></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'exploratory_testing':
         return (
          <div className="space-y-8">
            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 mb-6 drop-shadow-sm">Exploratory Testing Matrix</h3>
            
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 relative overflow-hidden group hover:border-amber-500/30 transition-colors">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />
                 <h4 className="text-lg font-bold text-amber-500 mb-5 flex items-center gap-2 border-b border-zinc-800/50 pb-3 relative z-10">
                   <AlertTriangle className="w-5 h-5"/> Key Risk Areas
                 </h4>
                 <ul className="space-y-4 relative z-10">
                   {data.risk_areas?.map((r: any, i: number) => (
                     <li key={i} className="text-sm bg-black/40 p-4 rounded-xl border border-zinc-800/50 hover:bg-black/60 transition-colors">
                       <span className="font-bold text-white block mb-1.5 text-base">{r.area}</span>
                       <span className="text-zinc-400 leading-relaxed">{r.reason}</span>
                     </li>
                   ))}
                 </ul>
              </div>

              <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
                 <h4 className="text-lg font-bold text-blue-400 mb-5 flex items-center gap-2 border-b border-zinc-800/50 pb-3 relative z-10">
                    <Terminal className="w-5 h-5"/> Scenarios & Edge Cases
                 </h4>
                 <ul className="space-y-4 relative z-10">
                   {data.scenarios?.map((s: any, i: number) => (
                     <li key={i} className="bg-black/40 p-4 rounded-xl text-sm border-l-4 border-blue-500/70 border-zinc-800/50 hover:bg-black/60 transition-colors">
                       <span className="text-white font-medium block mb-3">{s.scenario}</span>
                       <div className="bg-blue-900/10 border border-blue-500/20 p-3 rounded-lg flex gap-3">
                          <AlertCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                          <span className="text-blue-200/90 text-xs italic tracking-wide font-medium leading-relaxed">Hidden Edge Case: {s.hidden_edge_case}</span>
                       </div>
                     </li>
                   ))}
                 </ul>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/20 rounded-2xl p-6 relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
               <h4 className="text-lg font-bold text-indigo-300 mb-4 flex items-center gap-2 relative z-10">
                 <Sparkles className="w-5 h-5" /> Creative Test Ideas
               </h4>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 relative z-10">
                 {data.test_ideas?.map((t: string, i: number) => (
                   <li key={i} className="bg-black/30 border border-indigo-500/10 p-3 rounded-lg text-indigo-100/80 text-sm flex items-start gap-2 backdrop-blur-sm">
                     <span className="text-indigo-500 font-bold">•</span>
                     {t}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        );

      default:
        return (
          <div className="bg-zinc-900/80 p-6 rounded-2xl border border-zinc-700/80 shadow-2xl backdrop-blur-xl">
            <h3 className="text-xl font-bold text-white mb-4 capitalize">{task?.replace('_', ' ')}</h3>
            <pre className="text-xs text-zinc-400 overflow-x-auto p-5 bg-black rounded-xl border border-zinc-800 shadow-inner">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        );
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full relative group mt-8"
    >
      {/* Floating Action Bar */}
      <div className="absolute -top-5 right-6 z-50 flex gap-2">
         <button 
           onClick={handleCopy}
           className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-200 border border-zinc-600 font-medium text-xs shadow-xl transition-all hover:scale-105 active:scale-95"
           title="Copy JSON to clipboard"
         >
           {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
           {copied ? 'Copied JSON' : 'Copy JSON'}
         </button>
         
         <button 
           onClick={exportPDF}
           disabled={isExporting}
           className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-full text-white border border-purple-500/50 font-bold text-xs shadow-[0_0_15px_rgba(147,51,234,0.3)] transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
           title="Download completely formatted PDF"
         >
           {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin"/> : <FileDown className="w-3.5 h-3.5" />}
           {isExporting ? 'Generating...' : 'Export PDF'}
         </button>
      </div>
      
      <div ref={printRef} className="bg-[#09090b]/90 backdrop-blur-3xl rounded-3xl p-8 border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
        {/* Subtle internal glow overlay */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-500/50 to-transparent opacity-50" />
        
        <div className="inline-block px-4 py-1.5 mb-8 rounded-full bg-zinc-800/80 border border-zinc-700 shadow-inner text-zinc-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
           Task Execution: <span className="text-white ml-2 drop-shadow-sm">{data.task?.replace('_', ' ')}</span>
        </div>
        
        {renderContent()}
      </div>
    </motion.div>
  );
};
