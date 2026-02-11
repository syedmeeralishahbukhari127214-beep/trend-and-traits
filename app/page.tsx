"use client";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};


import React, { useState, useEffect } from "react";
// 1. IMPORT ALL ICONS
import { 
  FaPlay, FaChevronRight, FaArrowTrendUp, FaArrowTrendDown,
  FaRegClock, FaGlobe, FaUserTie, FaChartLine, FaChartPie, FaMoon, FaSun,
  FaBuilding, FaMicrochip, FaGasPump, FaStethoscope
} from "react-icons/fa6";

// 2. IMPORT RECHARTS COMPONENTS
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Radar, RadarChart, PolarGrid, PolarAngleAxis, PieChart, Pie, Cell
} from "recharts";

// --- MOCK DATA ---
const performanceData = [
  { name: "2018", value: 2400 }, { name: "2019", value: 1398 },
  { name: "2020", value: 9800 }, { name: "2021", value: 3908 },
  { name: "2022", value: 4800 }, { name: "2023", value: 3800 },
  { name: "2024", value: 7300 },
];

const sectorData = [
  { subject: 'Tech', A: 120 }, { subject: 'Finance', A: 98 },
  { subject: 'Energy', A: 86 }, { subject: 'Health', A: 99 },
  { subject: 'Retail', A: 85 },
];

const dcfData = [
  { year: '2025', earnings: 400, fcf: 300 },
  { year: '2026', earnings: 520, fcf: 410 },
  { year: '2027', earnings: 680, fcf: 550 },
  { year: '2028', earnings: 850, fcf: 720 },
  { year: '2029', earnings: 1100, fcf: 900 },
];

const insiderData = [
  { month: 'Jan', buys: 400, sells: 240 },
  { month: 'Feb', buys: 300, sells: 139 },
  { month: 'Mar', buys: 200, sells: 980 },
  { month: 'Apr', buys: 278, sells: 390 },
  { month: 'May', buys: 189, sells: 480 },
  { month: 'Jun', buys: 239, sells: 380 },
];

const yieldCurveData = [
  { term: '1M', rate: 5.3 }, { term: '6M', rate: 5.2 },
  { term: '1Y', rate: 4.8 }, { term: '2Y', rate: 4.2 },
  { term: '5Y', rate: 3.9 }, { term: '10Y', rate: 4.1 },
  { term: '30Y', rate: 4.3 },
];

// --- HELPER SUB-COMPONENTS ---

const DashboardCard = ({ title, children, icon }: any) => (
  <div className="bg-white border border-gray-200 rounded shadow-sm flex flex-col h-full hover:shadow-md transition-all">
    <div className="bg-[#F8F9FA] px-4 py-3 border-b border-gray-200 flex justify-between items-center">
      <div className="flex items-center gap-2">
        {icon && <span className="text-blue-500">{icon}</span>}
        <h3 className="font-black text-[11px] text-gray-700 uppercase tracking-widest">{title}</h3>
      </div>
      <FaChevronRight className="text-[10px] text-gray-300" />
    </div>
    <div className="p-4 flex-grow">{children}</div>
  </div>
);

const NewsItem = ({ time, tag, title, sentiment }: any) => {
  const sentimentColor = sentiment === 'positive' ? 'bg-green-500' : sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-400';
  return (
    <div className="p-4 flex gap-4 items-start hover:bg-gray-50 transition-colors group">
      <span className="text-[10px] font-mono text-gray-400 mt-1">{time}</span>
      <div className="flex-grow">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[9px] font-black text-blue-600 border border-blue-200 px-1.5 py-0.5 rounded uppercase">{tag}</span>
          <div className={`w-1.5 h-1.5 rounded-full ${sentimentColor}`}></div>
        </div>
        <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-700 cursor-pointer leading-tight">{title}</h4>
      </div>
      <FaChevronRight className="text-gray-300 group-hover:text-blue-500 mt-2" size={10} />
    </div>
  );
};

const StockRow = ({ name, ticker, value, price, safety, up }: any) => (
  <tr className="hover:bg-blue-50/50 transition-colors border-b border-gray-50 last:border-0">
    <td className="p-3">
      <p className="font-bold text-gray-800 text-xs">{name}</p>
      <p className="text-[10px] text-blue-600 font-mono">{ticker}</p>
    </td>
    <td className="p-3 font-bold text-gray-600 text-xs">{value}</td>
    <td className="p-3 font-black text-gray-900 text-xs">{price}</td>
    <td className="p-3">
      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${safety.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {safety}
      </span>
    </td>
    <td className="p-3 text-right">
      <div className="inline-block h-6 w-12 rounded bg-gray-50 relative overflow-hidden">
         <div className={`absolute bottom-0 left-0 w-full ${up ? 'bg-green-500' : 'bg-red-500'} opacity-20`} style={{ height: up ? '60%' : '40%' }}></div>
         <div className={`absolute bottom-0 left-0 w-full h-[1px] ${up ? 'bg-green-500' : 'bg-red-500'}`}></div>
      </div>
    </td>
  </tr>
);

const FlowItem = ({ label, weight, color }: any) => (
  <div>
    <div className="flex justify-between text-[10px] font-bold mb-1">
       <span className="text-gray-500">{label}</span>
       <span className="text-gray-800">{weight}</span>
    </div>
    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
       <div className={`h-full ${color}`} style={{ width: weight }}></div>
    </div>
  </div>
);

const ValuationStat = ({ label, value, color }: any) => (
  <div className="text-center">
    <p className="text-[9px] font-bold text-gray-400 uppercase">{label}</p>
    <p className={`text-lg font-black ${color}`}>{value}</p>
  </div>
);
// --- ADDITIONAL SUB-COMPONENTS ---

const CommunityInsight = ({ user, avatar, comment, conviction, ticker }: any) => (
  <div className="p-4 border-b border-gray-50 hover:bg-gray-50/80 transition-colors">
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center gap-2">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${avatar}`}>
          {user[0]}
        </div>
        <span className="text-xs font-bold text-gray-700">{user}</span>
        <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-mono font-bold">{ticker}</span>
      </div>
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < conviction ? 'bg-orange-400' : 'bg-gray-200'}`} />
        ))}
      </div>
    </div>
    <p className="text-xs text-gray-600 leading-relaxed italic">"{comment}"</p>
  </div>
);
// --- GURU COMPONENT ---

const GuruInsight = ({ guru, firm, action, ticker, quote }: any) => (
  <div className="p-5 border-b border-gray-100 last:border-0 hover:bg-slate-50 transition-all group">
    <div className="flex justify-between items-start mb-3">
      <div>
        <h4 className="text-xs font-black text-gray-900 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">{guru}</h4>
        <p className="text-[10px] text-gray-400 font-bold uppercase">{firm}</p>
      </div>
      <div className={`px-2 py-1 rounded text-[10px] font-black ${
        action.includes('BUY') || action.includes('ADD') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}>
        {action} ${ticker}
      </div>
    </div>
    <div className="relative pl-4 border-l-2 border-gray-200">
      <p className="text-xs text-gray-600 leading-relaxed italic">"{quote}"</p>
    </div>
  </div>
);
// --- UPDATED VISUAL COMPONENT WITH SOURCE ---

const EvidenceCard = ({ title, type, date, imageUrl, sourceName, sourceUrl, tag }: any) => (
  <div className="group relative bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
    <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
      />
      <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md text-[9px] text-white px-2 py-0.5 rounded font-black tracking-widest">
        {tag}
      </div>
    </div>
    
    <div className="p-3">
      <div className="flex justify-between items-start mb-1">
        <h4 className="text-[11px] font-black text-gray-800 uppercase leading-tight">{title}</h4>
        <span className="text-[9px] font-bold text-gray-400">{date}</span>
      </div>
      
      <div className="flex flex-col gap-1 mt-2">
        <p className="text-[9px] text-gray-500 font-bold uppercase tracking-tighter">{type}</p>
        <div className="flex items-center gap-1 mt-1 pt-2 border-t border-gray-50">
          <span className="text-[8px] text-gray-400 font-bold uppercase">Source:</span>
          <a 
            href={sourceUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[9px] text-blue-600 font-black hover:underline truncate"
          >
            {sourceName}
          </a>
        </div>
      </div>
    </div>
  </div>
);
// --- MAIN COMPONENT ---


export default function GuruFocusDashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-gray-100 animate-pulse" />;

  return (
    <div className="min-h-screen bg-[#F4F7F9] font-sans pb-20">
      
      
      {/* HERO SECTION */}
      
      <header className="bg-[#1D63B0] text-white pt-12 pb-32 px-4 lg:px-16 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex gap-2 mb-4">
              <span className="bg-blue-500/40 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-300/30 uppercase tracking-widest">Institutional System</span>
            </div>
            <h1 className="text-5xl font-black leading-tight mb-6">Invest with the Insight of <span className="text-yellow-400">Market .</span></h1>
            <p className="text-xl opacity-70 mb-8 max-w-lg">Access deep fundamental data, valuation models, and the real-time portfolios of the world's greatest investors.</p>
            <div className="flex gap-4">
               <button className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-black hover:scale-105 transition shadow-xl">START FREE TRIAL</button>
               <button className="border border-white/30 px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition">VIEW PRICING</button>
            </div>
          </div>
          
          <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 h-80 shadow-2xl">
             <div className="flex justify-between items-start mb-6">
                <h3 className="font-bold text-blue-300 text-xs uppercase tracking-widest">S&P 500 Performance Index</h3>
                <span className="text-green-400 font-mono text-xs">+12.4% YTD</span>
             </div>
             <ResponsiveContainer width="100%" height="80%">
                <AreaChart data={performanceData}>
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={3} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 lg:px-16 -mt-20 relative z-10 space-y-8">
        
        {/* ROW 1: CORE DATA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <DashboardCard title="Intrinsic Value (DCF Model)" icon={<FaChartLine />}>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={dcfData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="year" fontSize={10} tick={{fill: '#94a3b8'}} />
                      <YAxis fontSize={10} tick={{fill: '#94a3b8'}} />
                      <Tooltip />
                      <Bar dataKey="fcf" fill="#1D63B0" radius={[4, 4, 0, 0]} />
                   </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4 border-t pt-4">
                 <ValuationStat label="WACC" value="7.2%" color="text-blue-600" />
                 <ValuationStat label="Intrinsic" value="$482.1" color="text-green-600" />
                 <ValuationStat label="Safety" value="18%" color="text-orange-500" />
              </div>
           </DashboardCard>

           <DashboardCard title="Guru Portfolio Allocation" icon={<FaChartPie />}>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={sectorData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                    <Radar name="Portfolio" dataKey="A" stroke="#FFC107" fill="#FFC107" fillOpacity={0.5} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </DashboardCard>

           <div className="flex flex-col gap-4">
              <div className="bg-white p-6 rounded border border-gray-200 shadow-sm flex-grow">
                 <h4 className="text-[10px] font-black text-gray-400 uppercase mb-4">Institutional Flow</h4>
                 <div className="space-y-4">
                    <FlowItem label="Vanguard" weight="8.2%" color="bg-blue-600" />
                    <FlowItem label="BlackRock" weight="7.5%" color="bg-blue-400" />
                    <FlowItem label="State Street" weight="4.1%" color="bg-blue-200" />
                 </div>
              </div>
              <div className="bg-blue-900 p-6 rounded text-white flex flex-col justify-center overflow-hidden relative">
                 <div className="relative z-10">
                    <p className="text-[10px] font-bold text-blue-300 uppercase">Shiller PE Ratio</p>
                    <p className="text-4xl font-black">34.2</p>
                    <p className="text-[10px] text-red-300 font-bold mt-1">▲ 12% ABOVE HISTORIC MEAN</p>
                 </div>
                 <FaChartLine className="absolute -right-4 -bottom-4 text-8xl opacity-10 rotate-12" />
              </div>
           </div>
        </div>

        {/* ROW 2: MASSIVE DATA TABLE */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
           <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-black text-sm uppercase tracking-widest text-gray-600">High Quality & Undervalued Screener</h3>
              <button className="text-xs font-bold text-blue-600">Export CSV</button>
           </div>
           <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-tighter">
                 <tr>
                    <th className="p-4">Company</th>
                    <th className="p-4">GF Value</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Margin of Safety</th>
                    <th className="p-4 text-right">7D Trend</th>
                 </tr>
              </thead>
              <tbody>
                 <StockRow name="Microsoft" ticker="MSFT" value="$480.12" price="$412.50" safety="+15.2%" up />
                 <StockRow name="Alphabet" ticker="GOOGL" value="$195.40" price="$142.10" safety="+26.8%" up />
                 <StockRow name="Meta Platforms" ticker="META" value="$510.00" price="$485.20" safety="+4.2%" down />
                 <StockRow name="NVIDIA Corp" ticker="NVDA" value="$420.00" price="$820.15" safety="-95.2%" down />
                 <StockRow name="Apple Inc" ticker="AAPL" value="$192.10" price="$188.40" safety="+2.1%" up />
              </tbody>
           </table>
           <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
              <button className="text-xs font-black text-blue-600 hover:underline uppercase tracking-widest">Load More Institutional Data</button>
           </div>
        </div>


<div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
  <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 bg-purple-500 rounded-full" />
      <h3 className="font-black text-sm uppercase tracking-widest text-gray-700">Visual Intelligence & Source Verification</h3>
    </div>
    <div className="flex gap-4">
      <button className="text-[10px] font-black text-blue-600 hover:underline uppercase">+ Add New Card</button>
    </div>
  </div>

  <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <EvidenceCard 
      title="H200 Semiconductor Supply" 
      tag="SUPPLY CHAIN"
      imageUrl="https://images.shutterstock.com/image-photo/chip-production-semiconductor-manufacturing-600w-1920834.jpg"
      type="Satellite Intelligence"
      date="Feb 05, 2026"
      sourceName="Orbital Insight"
      sourceUrl="https://orbitalinsight.com"
    />
    

    <EvidenceCard 
      title="BTC/USD Resistance Test" 
      tag="CRYPTO"
      imageUrl="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800"
      type="Technical Analysis"
      date="Jan 28, 2026"
      sourceName="TradingView Pro"
      sourceUrl="https://tradingview.com"
    />
    

    <EvidenceCard 
      title="Retail Footfall: Tokyo" 
      tag="CONSUMER"
      imageUrl="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400"
      type="On-the-ground photo"
      date="Feb 02, 2026"
      sourceName="Placer.ai"
      sourceUrl="https://placer.ai"
    />
    

    <EvidenceCard 
      title="Fed Dot Plot 2026 Shift" 
      tag="MACRO"
imageUrl="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=800"      date="Feb 06, 2026"
      sourceName="Federal Reserve"
      sourceUrl="https://federalreserve.gov"
    />
    
  </div>
</div>

        {/* ROW 3: INSIDER INTELLIGENCE & MACRO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DashboardCard title="Insider Trading: Buy/Sell Volume" icon={<FaUserTie />}>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={insiderData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" fontSize={10} />
                  <YAxis fontSize={10} />
                  <Tooltip cursor={{fill: '#F8F9FA'}} />
                  <Bar dataKey="buys" fill="#22c55e" radius={[2, 2, 0, 0]} name="Buys" />
                  <Bar dataKey="sells" fill="#ef4444" radius={[2, 2, 0, 0]} name="Sells" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          <DashboardCard title="U.S. Treasury Yield Curve" icon={<FaGlobe />}>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yieldCurveData}>
                  <XAxis dataKey="term" fontSize={10} axisLine={false} />
                  <YAxis domain={[0, 6]} fontSize={10} axisLine={false} unit="%" />
                  <Tooltip />
                  <Area type="monotone" dataKey="rate" stroke="#1D63B0" strokeWidth={3} fill="#1D63B0" fillOpacity={0.1} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>

        {/* ROW 4: NEWS TERMINAL FEED */}
        <section className="bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
            <h3 className="font-black text-sm uppercase tracking-widest text-gray-600 flex items-center gap-2">
              <FaRegClock className="text-blue-500" /> News Terminal
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            <NewsItem time="14:20" tag="BREAKING" title="Buffett's Berkshire Hathaway adds to Occidental Petroleum (OXY) position." sentiment="positive" />
            <NewsItem time="13:45" tag="EARNINGS" title="Microsoft (MSFT) Cloud growth exceeds expectations; analysts revise targets." sentiment="positive" />
            <NewsItem time="12:10" tag="MACRO" title="Federal Reserve signals 'higher for longer' as inflation remains sticky." sentiment="negative" />
            <NewsItem time="10:30" tag="INSIDER" title="NVIDIA CEO Jensen Huang files to sell shares under 10b5-1 plan." sentiment="neutral" />
          </div>
        </section>

<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
  {/* COLUMN 1 & 2: AGGREGATED VOICES (The "25 Persons" Data) */}
  <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col">
    <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
      <h3 className="font-black text-sm uppercase tracking-widest text-gray-600">Community Conviction Feed</h3>
      <div className="flex gap-4 text-[10px] font-bold text-gray-400">
        <span>39.7% BULLISH</span>
        <span>31.3% NEUTRAL</span>
        <span>29.0% BEARISH</span>
      </div>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-gray-100 max-h-[500px] overflow-y-auto">
      <div className="divide-y divide-gray-50">
        <CommunityInsight user="ValueVault_88" avatar="bg-blue-500" ticker="MSFT" conviction={5} 
          comment="Cloud margins are expanding faster than the hardware drag. Buying every dip below $400." />
        <CommunityInsight user="AlphaSeeker" avatar="bg-green-500" ticker="NVDA" conviction={4} 
          comment="Blackwell demand is real, but keep an eye on TPU competition from Alphabet." />
        <CommunityInsight user="DeepValue_CFA" avatar="bg-indigo-500" ticker="STZ" conviction={5} 
          comment="Constellation Brands is a top 2026 core holding. Beer margins remain bulletproof." />
        <CommunityInsight user="MacroWatcher" avatar="bg-purple-500" ticker="FEDEX" conviction={2} 
          comment="Earnings were messy. Waiting for the industrial trough to fully clear." />
        <CommunityInsight user="TechBull2026" avatar="bg-red-500" ticker="AAPL" conviction={3} 
          comment="iPhone 17 cycle looking strong, but progress on AI integration feels slow." />
      </div>
      <div className="divide-y divide-gray-50 bg-gray-50/20">
        <CommunityInsight user="IncomeInvestor" avatar="bg-teal-500" ticker="DRI" conviction={4} 
          comment="Darden is a classic Buffett-style play. Predictable cash flows for a choppy 2026." />
        <CommunityInsight user="ContrarianSoul" avatar="bg-orange-500" ticker="TSLA" conviction={1} 
          comment="Valuation still detached from auto-manufacturing reality. Too much regulatory risk." />
        <CommunityInsight user="DividendKing" avatar="bg-pink-500" ticker="CL" conviction={5} 
          comment="Colgate is my 'sleep well at night' pick. Inflation hedge that actually works." />
        <CommunityInsight user="GrowthGal" avatar="bg-yellow-600" ticker="PLTR" conviction={5} 
          comment="AI platform adoption in the commercial sector is finally hitting the hockey stick." />
        <CommunityInsight user="QuantGuy" avatar="bg-slate-700" ticker="GOOGL" conviction={4} 
          comment="Gemini 3 is closing the gap with OpenAI. Ad revenue remains the ultimate moat." />
      </div>
    </div>
    
    <div className="p-3 bg-blue-50 text-center border-t border-blue-100">
       <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest cursor-pointer hover:underline">
         View all 25+ verified professional insights
       </span>
    </div>
  </div>

  {/* COLUMN 3: SENTIMENT SUMMARY */}
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
    <h3 className="font-black text-[11px] text-gray-400 uppercase mb-6 tracking-widest">Crowd Sentiment Heatmap</h3>
    <div className="space-y-6">
      <div>
        <div className="flex justify-between text-[11px] font-bold mb-2">
          <span>AI & SEMICONDUCTORS</span>
          <span className="text-green-600">OVERWHELMINGLY BULLISH</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
          <div className="bg-green-500 h-full" style={{width: '75%'}}></div>
          <div className="bg-gray-300 h-full" style={{width: '15%'}}></div>
          <div className="bg-red-400 h-full" style={{width: '10%'}}></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between text-[11px] font-bold mb-2">
          <span>CONSUMER DISCRETIONARY</span>
          <span className="text-orange-500">CAUTIOUSLY NEUTRAL</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
          <div className="bg-green-500 h-full" style={{width: '30%'}}></div>
          <div className="bg-gray-300 h-full" style={{width: '50%'}}></div>
          <div className="bg-red-400 h-full" style={{width: '20%'}}></div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-gray-900 rounded-lg text-white">
        <p className="text-[10px] font-black text-blue-400 uppercase mb-2">Top Mentioned Tickers</p>
        <div className="flex flex-wrap gap-2">
          {['NVDA', 'PLTR', 'MSFT', 'AMZN', 'GOOGL', 'AAPL', 'TSLA'].map(t => (
            <span key={t} className="text-xs font-mono font-bold border border-white/20 px-2 py-1 rounded hover:bg-white/10 cursor-pointer">
              ${t}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
</div>

<div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mt-8">
  {/* GURU FEED: COLUMN 1, 2, 3 */}
  <div className="xl:col-span-3 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
    <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
        <h3 className="font-black text-sm uppercase tracking-widest text-gray-700">Guru Sentiment & 13F Analysis</h3>
      </div>
      <span className="text-[10px] font-mono text-gray-400">LAST SYNC: FEB 06, 2026</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-gray-100">
      {/* COLUMN 1: THE OLD GUARD (Value/Macro) */}
      <div className="divide-y divide-gray-50">
        <GuruInsight guru="Warren Buffett (Greg Abel)" firm="Berkshire Hathaway" action="ADD" ticker="GOOGL" 
          quote="Alphabet at 25x forward earnings is a rare intersection of a massive moat and compelling value in the AI age." />
        <GuruInsight guru="Ray Dalio" firm="Bridgewater" action="BUY" ticker="GOLD" 
          quote="Equities are becoming fragile. Gold remains the safest store of value as we approach a global capital war." />
        <GuruInsight guru="David Sekera" firm="Morningstar" action="HOLD" ticker="STZ" 
          quote="Constellation Brands is a core 2026 pick. Even in a volatile GDP environment, beverage margins are bulletproof." />
      </div>

      {/* COLUMN 2: THE ACTIVISTS & CONTRARIANS */}
      <div className="divide-y divide-gray-50 bg-slate-50/30">
        <GuruInsight guru="Michael Burry" firm="Scion Asset" action="PUT" ticker="NVDA" 
          quote="A barbell portfolio is necessary for 2026. I am hedging the 'AI dream' with significant puts on semi leaders." />
        <GuruInsight guru="Bill Ackman" firm="Pershing Square" action="IPO PREP" ticker="PSH" 
          quote="We are building the modern-day Berkshire. Our focus remains high-conviction, concentrated consumer platforms." />
        <GuruInsight guru="Prem Watsa" firm="Fairfax" action="ADD" ticker="UA" 
          quote="Value is hiding in beaten-down consumer staples. Under Armour's restructuring is finally hitting the pivot point." />
      </div>

      {/* COLUMN 3: THE NEW TECH GUARD */}
      <div className="divide-y divide-gray-50">
        <GuruInsight guru="Cathie Wood" firm="ARK Invest" action="BUY DIP" ticker="AMD" 
          quote="The sell-off is a gift. AMD's MI308 sales in China and data center growth point to 'The Great Acceleration'." />
        <GuruInsight guru="Mario Gabelli" firm="GAMCO" action="ADD" ticker="DIS" 
          quote="Content is king in the AI distribution era. Disney's library valuation is not yet reflected in the stock price." />
        <GuruInsight guru="John Paulson" firm="Paulson & Co" action="ADD" ticker="GOLD" 
          quote="Increased my stake in junior miners by 12.8%. Real assets are the only hedge against debt-cycle risks." />
      </div>
    </div>
  </div>

  {/* GURU STATISTICS: COLUMN 4 */}
  <div className="bg-gray-900 rounded-xl p-6 text-white shadow-xl flex flex-col justify-between">
    <div>
      <h3 className="text-blue-400 font-black text-[11px] uppercase tracking-widest mb-6">Guru Aggregated View</h3>
      <div className="space-y-6">
        <div className="flex justify-between items-end border-b border-white/10 pb-4">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Cash Position</span>
          <span className="text-xl font-mono text-green-400 font-black">381.7B</span>
        </div>
        <p className="text-[10px] text-gray-500 italic mt-[-10px]">Reference: Berkshire Hathaway record levels</p>

        <div className="pt-4">
          <p className="text-[10px] text-gray-400 font-bold uppercase mb-4">Top Sector Conviction</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs">Semi-Conductors</span>
              <span className="text-[10px] bg-red-900/50 text-red-400 px-2 py-0.5 rounded border border-red-900">OVERBOUGHT</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs">Healthcare (Medicaid)</span>
              <span className="text-[10px] bg-green-900/50 text-green-400 px-2 py-0.5 rounded border border-green-900">ACCUMULATING</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded font-black text-[10px] uppercase tracking-widest transition-colors mt-8">
      Download 2026 Guru Spreadsheet
    </button>
  </div>
</div>


      </main>

      {/* FOOTER */}
      <footer className="mt-20 py-20 px-6 lg:px-16 border-t border-gray-200 bg-white">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="col-span-2">
            <p className="text-2xl font-black italic text-blue-700 mb-6">guru<span className="font-light text-gray-400">focus</span></p>
            <p className="text-sm text-gray-500 max-w-sm mb-8">Comprehensive stock research platform helping value investors find market-beating opportunities.</p>
          </div>
          {['Gurus', 'Tools', 'Resources'].map((cat) => (
            <div key={cat}>
              <h5 className="font-black text-xs uppercase tracking-widest text-gray-900 mb-6">{cat}</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>Feature Item 1</li>
                <li>Feature Item 2</li>
                <li>Feature Item 3</li>
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}