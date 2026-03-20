import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Search, Info, AlertTriangle, ExternalLink, Globe, Lock, Unlock, Hash } from 'lucide-react';
import { analyzeUrl } from './utils/detector';

function App() {
  const [urlInput, setUrlInput] = useState('');
  const [result, setResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate a brief delay for "analysis" effect
    setTimeout(() => {
      const analysisResult = analyzeUrl(urlInput);
      setResult(analysisResult);
      setIsAnalyzing(false);
    }, 800);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      default: return 'text-blue-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Navigation / Header */}
      <nav className="border-b border-white/10 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              PhishGuard
            </span>
          </div>
          <div className="text-sm font-medium text-slate-400 hidden sm:block">
            Advanced URL Security Analysis
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            Protect Yourself from <span className="text-blue-500">Phishing</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Detect suspicious links and potential threats before you click. Our heuristic engine analyzes URLs for common phishing patterns.
          </p>
        </div>

        {/* Input Area */}
        <div className="bg-slate-900/40 border border-white/10 rounded-2xl p-6 mb-8 backdrop-blur-sm shadow-xl">
          <form onSubmit={handleAnalyze} className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Paste a URL to analyze (e.g., example.com)..."
              className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-4 pl-12 pr-32 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-100 placeholder:text-slate-500"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
            />
            <button
              type="submit"
              disabled={isAnalyzing || !urlInput.trim()}
              className="absolute right-2 inset-y-2 px-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 rounded-lg font-semibold text-sm transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              {isAnalyzing ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </div>
              ) : (
                'Analyze URL'
              )}
            </button>
          </form>
          <div className="mt-3 text-xs text-slate-500 flex items-center gap-2 px-2">
            <Info className="w-3 h-3" />
            <span>We never store or share the URLs you analyze.</span>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className={`rounded-2xl border mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-2xl overflow-hidden ${
            result.status === 'safe' 
              ? 'bg-emerald-500/5 border-emerald-500/20' 
              : 'bg-rose-500/5 border-rose-500/20'
          }`}>
            <div className={`px-6 py-8 flex flex-col md:flex-row gap-6 items-center border-b ${
              result.status === 'safe' ? 'border-emerald-500/10' : 'border-rose-500/10'
            }`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center shrink-0 ${
                result.status === 'safe' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
              }`}>
                {result.status === 'safe' ? (
                  <ShieldCheck className="w-10 h-10" />
                ) : (
                  <AlertTriangle className="w-10 h-10" />
                )}
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                  <span className={`text-sm font-bold uppercase tracking-wider ${
                    result.status === 'safe' ? 'text-emerald-500' : 'text-rose-500'
                  }`}>
                    Overall Verdict
                  </span>
                </div>
                <h2 className="text-3xl font-bold mb-2">
                  This URL looks {result.status}!
                </h2>
                <div className="text-slate-400 font-mono text-sm break-all max-w-xl">
                  {result.url}
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-white/5">
                <span className="text-xs text-slate-500 font-semibold uppercase">Security Score:</span>
                <span className={`font-bold ${
                  result.status === 'safe' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {10 - result.score}/10
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Analysis Breakdown
              </h3>
              
              <div className="grid gap-3">
                {result.reasons.length > 0 ? (
                  result.reasons.map((reason, idx) => (
                    <div key={idx} className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-white/5 group hover:border-white/10 transition-colors">
                      <div className={`shrink-0 mt-0.5 ${getSeverityColor(reason.severity)}`}>
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-200">{reason.message}</p>
                        <div className="flex gap-3 mt-1 underline decoration-white/10 text-xs text-slate-500">
                          {reason.severity.toUpperCase()} SEVERITY
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex gap-4 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 transition-colors">
                    <div className="shrink-0 mt-0.5 text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-200">No immediate threats detected.</p>
                      <p className="text-xs text-slate-500 mt-1">This URL passed all our heuristic checks. However, always remain cautious when visiting unknown sites.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <section className="mt-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
            <h2 className="text-2xl font-bold">Understanding Phishing Attacks</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900 flex flex-col p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all group">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">What is Phishing?</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Phishing is a type of social engineering where attackers deceive users into revealing sensitive information, such as passwords or credit card numbers, by masquerading as a trustworthy entity in an electronic communication.
              </p>
            </div>

            <div className="bg-slate-900 flex flex-col p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all group">
              <div className="w-12 h-12 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500 mb-4 group-hover:scale-110 transition-transform">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">Common Signs</h3>
              <ul className="text-slate-400 text-sm space-y-2">
                <li className="flex items-center gap-2">
                  <Unlock className="w-4 h-4 text-slate-600" />
                  <span>Unsecured URLs (http vs https)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-slate-600" />
                  <span>URLs using IP addresses (1.2.3.4)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-slate-600" />
                  <span>Urgent or threatening language</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold mb-1">Stay Informed, Stay Safe</h3>
              <p className="text-blue-100/70 text-sm">Learn more about cybersecurity best practices from trusted organizations.</p>
            </div>
            <a 
              href="https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Learn More at CISA
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-white/10 py-12 bg-slate-900/40">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm mb-4">
            &copy; {new Date().getFullYear()} PhishGuard Security. Built for educational purposes.
          </p>
          <div className="flex items-center justify-center gap-6 text-slate-400 text-xs">
            <span className="hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-blue-400 transition-colors cursor-pointer">Security Practices</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
