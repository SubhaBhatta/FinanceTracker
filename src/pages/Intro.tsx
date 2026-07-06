import { useState } from "react";
import Navbar from "../layout/navbar-intro";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  PiggyBank,
  CreditCard,
  Wallet,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap
} from "lucide-react";

const Intro = () => {
  const currentYear = new Date().getFullYear();
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<string>("overview");

  // Mock transactions for mockup UI
  const mockTransactions = [
    { id: 1, name: "Stripe Payout", category: "Income", amount: "+$4,850.00", time: "2h ago", type: "income" },
    { id: 2, name: "Vercel Hosting", category: "Infrastructure", amount: "-$40.00", time: "1d ago", type: "expense" },
    { id: 3, name: "Figma Professional", category: "Design Tools", amount: "-$15.00", time: "2d ago", type: "expense" },
    { id: 4, name: "AWS Cloud Services", category: "Infrastructure", amount: "-$184.20", time: "3d ago", type: "expense" },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030304] text-white">
      {/* Sleek Top Navbar */}
      <Navbar />

      {/* Background Grids & Gradients */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {/* Subtle Fine Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03] grayscale"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Ambient Glow Orbs */}
        <div className="absolute top-[10%] left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute top-[40%] right-1/4 h-[600px] w-[600px] rounded-full bg-emerald-500/3 blur-[140px]" />
        <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-white/[0.02] blur-[100px]" />

        {/* Linear Gradient Top-to-Bottom Transitions */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050507]/60 to-[#030304]" />
      </div>

      {/* Main Container */}
      <main className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pt-32 pb-16 sm:px-8 lg:px-12">
        
        {/* Hero Section Header */}
        <section className="flex flex-col items-center text-center max-w-3xl mb-16 sm:mb-24">
          {/* Sparkle Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-[11px] font-medium tracking-wider uppercase text-white/70 backdrop-blur-sm animate-pulse mb-6">
            <Sparkles size={12} className="text-white" />
            <span>Introducing Spendee 2.0</span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:leading-tight">
            Personal finance, <span className="bg-gradient-to-r from-white via-white/80 to-white/40 bg-clip-text text-transparent">refined.</span>
          </h2>

          <p className="mt-6 text-sm font-light leading-relaxed text-white/50 sm:text-base md:max-w-2xl">
            A visual, distraction-free command center for your cash flow. Seamlessly map budgets, coordinate future bills, and optimize your wealth with state-of-the-art clarity.
          </p>

          {/* CTA Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <Link
              to="/dashboard"
              className="group relative flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-black transition-all hover:bg-white/95 hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]"
            >
              <span>Launch Dashboard</span>
              <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/signup"
              className="rounded-lg border border-white/10 bg-white/[0.02] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
            >
              Start Free Trial
            </Link>
          </div>
        </section>

        {/* High-Fidelity UI Mockup Section */}
        <section className="w-full max-w-5xl mb-24 sm:mb-32">
          <div className="relative rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-2 shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
            {/* Top Border Reflection Glow */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            {/* Dashboard Inner Shell */}
            <div className="overflow-hidden rounded-xl border border-white/5 bg-[#09090b]/80 backdrop-blur-2xl">
              
              {/* Fake Window OS Control Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 bg-black/40">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-white/10" />
                  <div className="h-3 w-3 rounded-full bg-white/10" />
                  <div className="h-3 w-3 rounded-full bg-white/10" />
                </div>
                <div className="rounded-md border border-white/[0.05] bg-white/[0.02] px-4 py-0.5 text-[10px] font-mono tracking-widest text-white/30 uppercase">
                  spendee.app / treasury
                </div>
                <div className="w-12" /> {/* spacer */}
              </div>

              {/* Internal Layout */}
              <div className="grid grid-cols-1 md:grid-cols-[80px_1fr] lg:grid-cols-[200px_1fr]">
                
                {/* Left Mini-Sidebar */}
                <div className="hidden md:flex flex-col border-r border-white/[0.06] bg-black/20 p-4 justify-between min-h-[460px]">
                  <div className="space-y-6">
                    <div className="px-2 py-1.5">
                      <div className="h-2 w-10 rounded bg-white/20" />
                    </div>
                    <nav className="space-y-1.5" aria-label="Mock sidebar navigation">
                      {[
                        { name: "Overview", icon: TrendingUp, active: true },
                        { name: "Budgets", icon: PiggyBank, active: false },
                        { name: "Cards", icon: CreditCard, active: false },
                        { name: "Vault", icon: Wallet, active: false },
                        { name: "Settings", icon: Settings, active: false }
                      ].map((item) => (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setActiveTab(item.name.toLowerCase())}
                          className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-xs transition duration-200 ${
                            item.active || activeTab === item.name.toLowerCase()
                              ? "bg-white/[0.06] text-white font-medium"
                              : "text-white/40 hover:bg-white/[0.02] hover:text-white/70"
                          }`}
                        >
                          <item.icon size={15} />
                          <span className="hidden lg:inline">{item.name}</span>
                        </button>
                      ))}
                    </nav>
                  </div>
                  <div className="space-y-3 px-2.5 py-2 text-white/30 text-[10px] font-mono">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="hidden lg:inline">LIVE SECURE</span>
                    </div>
                  </div>
                </div>

                {/* Dashboard Main Panel */}
                <div className="p-6 lg:p-8 space-y-6 bg-gradient-to-b from-[#0d0d11]/30 to-[#070709]/30">
                  
                  {/* Dashboard Header Card */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase">Available Funds</span>
                      <h3 className="text-3xl font-extrabold tracking-tight text-white mt-1">$24,850.40</h3>
                      <p className="text-[11px] text-white/45 mt-0.5 flex items-center gap-1">
                        <span className="inline-flex items-center text-emerald-500 font-semibold">
                          +14.2% <ArrowUpRight size={10} />
                        </span>
                        vs previous month snapshot
                      </p>
                    </div>
                    {/* Quick Action Button */}
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white/[0.08]"
                    >
                      <Plus size={14} /> Add Transaction
                    </Link>
                  </div>

                  {/* Charts & Breakdown Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* SVG Line Graph Card (Glassmorphic) */}
                    <div className="lg:col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-white/60 uppercase">Treasury Performance</span>
                        <div className="flex gap-2 text-[10px]">
                          <span className="text-white px-2 py-0.5 rounded bg-white/10">1W</span>
                          <span className="text-white/40 px-2 py-0.5">1M</span>
                          <span className="text-white/40 px-2 py-0.5">1Y</span>
                        </div>
                      </div>
                      
                      {/* SVG Line Graph */}
                      <div className="relative h-40 w-full pt-2">
                        <svg className="h-full w-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.12)" />
                              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                            </linearGradient>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                              <stop offset="50%" stopColor="rgba(255,255,255,1)" />
                              <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
                            </linearGradient>
                          </defs>

                          {/* Horizontal Grid lines */}
                          <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
                          <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
                          <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                          {/* Gradient Fill Under Line */}
                          <path
                            d="M0,100 Q60,80 120,40 T240,65 T360,25 L400,20 L400,120 L0,120 Z"
                            fill="url(#chartGradient)"
                          />
                          
                          {/* Main Glowing Trendline */}
                          <path
                            d="M0,100 Q60,80 120,40 T240,65 T360,25 L400,20"
                            fill="none"
                            stroke="url(#lineGradient)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />

                          {/* Pulsing Interactivity Nodes */}
                          <circle cx="240" cy="65" r="4.5" className="fill-white" />
                          <circle cx="240" cy="65" r="10" className="stroke-white/30 fill-none animate-ping" />
                        </svg>

                        {/* Interactive tooltip */}
                        <div className="absolute top-[42%] left-[54%] -translate-x-1/2 -translate-y-full rounded-md border border-white/10 bg-[#0d0d11] px-2.5 py-1 text-[10px] font-mono shadow-xl">
                          <span className="text-white/40">Value: </span>$21,405
                        </div>
                      </div>
                    </div>

                    {/* Right Budget Gauge Column */}
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-white/60 uppercase">Budget Status</span>
                        <span className="text-[10px] font-semibold text-white bg-white/10 px-2 py-0.5 rounded">78% Used</span>
                      </div>

                      {/* Budget Circular Gauge (CSS based or sleek graphic representation) */}
                      <div className="flex justify-center items-center py-2 relative">
                        <svg className="w-24 h-24 transform -rotate-90">
                          {/* Background Ring */}
                          <circle
                            cx="48"
                            cy="48"
                            r="38"
                            stroke="rgba(255, 255, 255, 0.04)"
                            strokeWidth="6"
                            fill="transparent"
                          />
                          {/* Progress Ring */}
                          <circle
                            cx="48"
                            cy="48"
                            r="38"
                            stroke="white"
                            strokeWidth="6"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 38}
                            strokeDashoffset={2 * Math.PI * 38 * (1 - 0.78)}
                            strokeLinecap="round"
                            className="opacity-80"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-[14px] font-bold">$1,911</span>
                          <span className="text-[9px] text-white/40 uppercase">of $2,450</span>
                        </div>
                      </div>

                      <div className="text-[10px] text-white/40 leading-relaxed text-center">
                        Your budgets auto-reset in 12 days. Spending rate is stable.
                      </div>
                    </div>

                  </div>

                  {/* Bottom Area: Recent Transactions */}
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold tracking-wider text-white/60 uppercase">Recent Transactions</span>
                      <span className="text-[10px] text-white/40">Updated 2m ago</span>
                    </div>

                    <div className="space-y-2">
                      {mockTransactions.map((tx) => (
                        <div
                          key={tx.id}
                          onMouseEnter={() => setHoveredRow(tx.id)}
                          onMouseLeave={() => setHoveredRow(null)}
                          className={`flex items-center justify-between rounded-lg px-3 py-2.5 transition duration-200 cursor-pointer ${
                            hoveredRow === tx.id
                              ? "bg-white/[0.05] border border-white/10"
                              : "bg-transparent border border-transparent"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`grid h-7 w-7 place-items-center rounded bg-white/[0.04] text-[12px] ${
                              tx.type === "income" ? "text-emerald-400" : "text-white/60"
                            }`}>
                              {tx.type === "income" ? (
                                <ArrowDownRight size={13} className="rotate-90" />
                              ) : (
                                <ArrowUpRight size={13} />
                              )}
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white">{tx.name}</p>
                              <p className="text-[10px] text-white/45 mt-0.5">{tx.category} • {tx.time}</p>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <span className={`text-xs font-mono font-medium ${
                              tx.type === "income" ? "text-emerald-400" : "text-white"
                            }`}>
                              {tx.amount}
                            </span>
                            {hoveredRow === tx.id && (
                              <p className="text-[9px] text-white/50">Details →</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Feature Value Props */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mb-24 w-full text-left">
          <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-6 space-y-3">
            <div className="h-8 w-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-white">
              <ShieldCheck size={18} />
            </div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-white/95">Supabase Integrated</h4>
            <p className="text-xs leading-relaxed text-white/45">
              Secure, live data binding. Your financial transactions are isolated, protected, and rendered in real-time.
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-6 space-y-3">
            <div className="h-8 w-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-white">
              <Zap size={18} />
            </div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-white/95">Hyper Minimalist UI</h4>
            <p className="text-xs leading-relaxed text-white/45">
              Zero clutter, maximum visual space. Experience a highly polished dashboard tailored for executive control.
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-6 space-y-3">
            <div className="h-8 w-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-white/95">Budget Control</h4>
            <p className="text-xs leading-relaxed text-white/45">
              Smart monthly thresholds. Get notified of abnormal expenses and optimize subscription expenses automatically.
            </p>
          </div>
        </section>

        {/* Footer Navigation & Copyright (Positioned neatly above the large branding statement) */}
        <section className="relative w-full border-t border-white/[0.06] pt-12 mt-12 flex flex-col items-center gap-6 text-center z-20">
          <nav
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40"
            aria-label="Footer navigation links"
          >
            <Link className="transition duration-200 hover:text-white" to="/terms">
              About
            </Link>
            <Link className="transition duration-200 hover:text-white" to="/dashboard">
              Work
            </Link>
            <a className="transition duration-200 hover:text-white" href="mailto:hello@spendee.app">
              Contact
            </a>
            <Link className="transition duration-200 hover:text-white" to="/privacy">
              Privacy
            </Link>
          </nav>

          <p className="text-[10px] font-mono tracking-widest text-white/30 uppercase">
            © {currentYear} SPENDEE. ALL RIGHTS RESERVED.
          </p>
        </section>

        {/* Massive Branded Statement & Mirror Reflection */}
        <section className="relative w-full text-center mt-6 select-none overflow-hidden pb-12">
          {/* Top Divider Gradient Line */}
          <div className="mx-auto h-[1px] w-[80%] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          {/* Core Word "SPENDEE" */}
          <h1 className="text-[clamp(4.2rem,16vw,16rem)] font-black uppercase leading-[0.76] tracking-[0.05em] text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.08)]">
            SPENDEE
          </h1>

          {/* Inverted Reflection Effect */}
          <div
            aria-hidden="true"
            className="pointer-events-none -mt-[0.06em] select-none text-[clamp(4.2rem,16vw,16rem)] font-black uppercase leading-[0.76] tracking-[0.05em] text-white/15 blur-[0.6px]"
            style={{
              transform: "scaleY(-1)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.15) 30%, transparent 75%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.15) 30%, transparent 75%)",
            }}
          >
            SPENDEE
          </div>
        </section>

      </main>

      {/* Decorative Radial Base Light */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[350px] w-[80vw] -translate-x-1/2 rounded-[50%] bg-white/[0.015] blur-[80px]" />
    </div>
  );
};

export default Intro;
