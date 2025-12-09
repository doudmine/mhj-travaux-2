
import React, { useState, useMemo } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';
import { MARKET_DATA } from '../constants';

// Helper to calculate control points for smooth Bezier curves
const getSmoothPath = (points: [number, number][], smoothing = 0.15) => {
   if (points.length < 2) return "";

   const line = (a: number[], b: number[]) => {
      const lengthX = b[0] - a[0];
      const lengthY = b[1] - a[1];
      return {
         length: Math.sqrt(Math.pow(lengthX, 2) + Math.pow(lengthY, 2)),
         angle: Math.atan2(lengthY, lengthX)
      };
   };

   const controlPoint = (current: number[], previous: number[], next: number[], reverse?: boolean) => {
      const p = previous || current;
      const n = next || current;
      const o = line(p, n);
      const angle = o.angle + (reverse ? Math.PI : 0);
      const length = o.length * smoothing;
      const x = current[0] + Math.cos(angle) * length;
      const y = current[1] + Math.sin(angle) * length;
      return [x, y];
   };

   let d = `M ${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;

   for (let i = 0; i < points.length - 1; i++) {
      const cps = controlPoint(points[i], points[i - 1], points[i + 1]);
      const cpe = controlPoint(points[i + 1], points[i], points[i + 2], true);
      d += ` C ${cps[0].toFixed(2)},${cps[1].toFixed(2)} ${cpe[0].toFixed(2)},${cpe[1].toFixed(2)} ${points[i + 1][0].toFixed(2)},${points[i + 1][1].toFixed(2)}`;
   }

   return d;
};

const StatsPage: React.FC = () => {
   const { t, isRTL } = useLanguage();
   const [selectedRegion, setSelectedRegion] = useState('Casablanca Settat');
   const [selectedType, setSelectedType] = useState('Villa');
   const [hoverIndex, setHoverIndex] = useState<number | null>(null);

   // Extract unique regions and types for filters
   const regions = Array.from(new Set(MARKET_DATA.map(d => d.region)));
   const types = Array.from(new Set(MARKET_DATA.map(d => d.type)));

   // Filter data based on selection
   const currentData = useMemo(() => {
      return MARKET_DATA.find(d => d.region === selectedRegion && d.type === selectedType);
   }, [selectedRegion, selectedType]);

   const years = Array.from({ length: 19 }, (_, i) => 2001 + i);
   const values = currentData ? currentData.values : [];

   // Chart Calculations
   const maxVal = Math.max(...(values.length ? values : [0]));
   const minVal = Math.min(...(values.length ? values : [0]));
   const range = maxVal - minVal || 1;

   // Normalize points for SVG (0-100 height)
   // SVG coordinate system: y=0 is top, y=100 is bottom.
   // We use a margin: 10% top, 10% bottom for visual breathing room.
   const chartPoints: [number, number][] = values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * 100;
      const y = 100 - ((val - minVal) / range) * 80 - 10;
      return [x, y];
   });

   const smoothPathD = chartPoints.length > 0 ? getSmoothPath(chartPoints) : "";
   // Close the path for the fill area (down to bottom right, then bottom left)
   const fillPathD = chartPoints.length > 0 ? `${smoothPathD} L 100,100 L 0,100 Z` : "";

   // Metrics
   const growth = values.length > 0 ? ((values[values.length - 1] - values[0]) / values[0]) * 100 : 0;
   const peak = maxVal;
   const avg = values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0;

   return (
      <div className="pt-20 bg-mhj-beige min-h-screen">

         {/* Hero */}
         <div className="relative h-[50vh] w-full px-6 mb-20">
            <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
               <img
                  src="https://images.unsplash.com/photo-1591696205602-2f950c417cb9?q=80&w=1170&auto=format&fit=crop"
                  alt="Stats Hero"
                  className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-mhj-dark/60 flex flex-col items-center justify-center text-white">
                  <h1 className="font-serif text-5xl md:text-7xl mb-4">{t.statsPage.heroTitle}</h1>
                  <p className="text-sm md:text-lg tracking-widest uppercase font-light">{t.statsPage.heroSubtitle}</p>
               </div>
            </div>
         </div>

         <div className="max-w-[1400px] mx-auto px-6 mb-32">

            {/* Intro */}
            <div className="text-center mb-16 max-w-3xl mx-auto">
               <h2 className="font-serif text-3xl md:text-4xl text-mhj-dark mb-6">{t.statsPage.introTitle}</h2>
               <p className="text-lg text-gray-600 leading-relaxed">
                  {t.statsPage.introText}
               </p>
            </div>

            {/* Dashboard Container */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100">

               {/* Filters */}
               <div className="flex flex-wrap gap-6 mb-12 items-center justify-between border-b border-gray-100 pb-8">
                  <div className="flex flex-wrap gap-4">
                     <div className="flex flex-col text-start">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">{t.statsPage.filters.region}</label>
                        <select
                           value={selectedRegion}
                           onChange={(e) => setSelectedRegion(e.target.value)}
                           className="bg-mhj-beige px-6 py-3 rounded-xl border-none text-mhj-dark font-serif text-lg focus:ring-2 focus:ring-mhj-taupe outline-none min-w-[200px]"
                        >
                           {regions.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                     </div>
                     <div className="flex flex-col text-start">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">{t.statsPage.filters.type}</label>
                        <select
                           value={selectedType}
                           onChange={(e) => setSelectedType(e.target.value)}
                           className="bg-mhj-beige px-6 py-3 rounded-xl border-none text-mhj-dark font-serif text-lg focus:ring-2 focus:ring-mhj-taupe outline-none min-w-[200px]"
                        >
                           {types.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                     </div>
                  </div>
                  <div className="text-end hidden md:block">
                     <p className="text-xs uppercase tracking-widest text-gray-400">Data Source: SPNM (2001-2019)</p>
                  </div>
               </div>

               {/* Metrics Cards */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  <div className="bg-mhj-beige p-8 rounded-3xl text-start border border-transparent hover:border-mhj-taupe/30 transition-colors">
                     <div className="flex justify-between items-start mb-4">
                        <p className="text-xs uppercase tracking-widest text-gray-500">{t.statsPage.insights.growth}</p>
                        <div className={`p-2 rounded-full ${growth >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${growth < 0 ? 'rotate-180' : ''}`}>
                              <path fillRule="evenodd" d="M10 17a.75.75 0 01-.75-.75V5.612L5.29 9.77a.75.75 0 01-1.08-1.04l5.25-5.5a.75.75 0 011.08 0l5.25 5.5a.75.75 0 11-1.08 1.04l-3.96-4.158V16.25A.75.75 0 0110 17z" clipRule="evenodd" />
                           </svg>
                        </div>
                     </div>
                     <h3 className={`font-serif text-4xl ${growth >= 0 ? 'text-mhj-dark' : 'text-mhj-dark'}`}>
                        {growth > 0 ? '+' : ''}{growth.toFixed(1)}%
                     </h3>
                  </div>
                  <div className="bg-mhj-beige p-8 rounded-3xl text-start border border-transparent hover:border-mhj-taupe/30 transition-colors">
                     <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">{t.statsPage.insights.peak}</p>
                     <h3 className="font-serif text-4xl text-mhj-dark">
                        {peak.toLocaleString()} <span className="text-sm font-sans text-gray-500 font-normal">MAD</span>
                     </h3>
                  </div>
                  <div className="bg-mhj-beige p-8 rounded-3xl text-start border border-transparent hover:border-mhj-taupe/30 transition-colors">
                     <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">{t.statsPage.insights.average}</p>
                     <h3 className="font-serif text-4xl text-mhj-dark">
                        {avg.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span className="text-sm font-sans text-gray-500 font-normal">MAD</span>
                     </h3>
                  </div>
               </div>

               {/* Chart Area */}
               <div
                  className="relative h-[500px] w-full bg-gradient-to-b from-white to-gray-50 rounded-3xl p-6 md:p-10 border border-gray-100 group select-none"
                  onMouseLeave={() => setHoverIndex(null)}
               >
                  <div className="flex justify-between items-center mb-8">
                     <h3 className="font-serif text-2xl text-mhj-dark">{t.statsPage.chartTitle}</h3>
                     {hoverIndex !== null && (
                        <div className="text-sm text-mhj-taupe font-bold animate-pulse">
                           {years[hoverIndex]} • {values[hoverIndex].toLocaleString()} MAD
                        </div>
                     )}
                  </div>

                  {currentData ? (
                     <div className="relative w-full h-[350px] flex">

                        {/* Y-Axis Labels */}
                        <div className="flex flex-col justify-between text-[10px] text-gray-400 font-mono py-2 pr-4 h-full text-end min-w-[50px]">
                           <span>{Math.ceil(maxVal).toLocaleString()}</span>
                           <span>{Math.ceil((maxVal + minVal) * 0.75).toLocaleString()}</span>
                           <span>{Math.ceil((maxVal + minVal) * 0.5).toLocaleString()}</span>
                           <span>{Math.ceil((maxVal + minVal) * 0.25).toLocaleString()}</span>
                           <span>{Math.floor(minVal).toLocaleString()}</span>
                        </div>

                        {/* SVG Chart */}
                        <div className="relative flex-1 h-full">
                           <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                              {/* Grid Lines */}
                              {[10, 30, 50, 70, 90].map((y) => (
                                 <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#f0f0f0" strokeWidth="0.5" strokeDasharray="2" />
                              ))}

                              {/* Gradient Fill */}
                              <defs>
                                 <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#9C8C74" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="#9C8C74" stopOpacity="0" />
                                 </linearGradient>
                              </defs>
                              <path
                                 d={fillPathD}
                                 fill="url(#chartGradient)"
                              />

                              {/* The Smooth Line */}
                              <path
                                 d={smoothPathD}
                                 fill="none"
                                 stroke="#9C8C74"
                                 strokeWidth="0.8"
                                 className="drop-shadow-sm"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              />

                              {/* Interactive Elements */}
                              {/* Vertical Guide Line */}
                              {hoverIndex !== null && chartPoints[hoverIndex] && (
                                 <line
                                    x1={chartPoints[hoverIndex][0]}
                                    y1={0}
                                    x2={chartPoints[hoverIndex][0]}
                                    y2={100}
                                    stroke="#121212"
                                    strokeWidth="0.2"
                                    strokeDasharray="1 1"
                                    className="transition-all duration-75"
                                 />
                              )}

                              {/* Hover Dot */}
                              {hoverIndex !== null && chartPoints[hoverIndex] && (
                                 <g className="transition-all duration-75">
                                    <circle
                                       cx={chartPoints[hoverIndex][0]}
                                       cy={chartPoints[hoverIndex][1]}
                                       r="2.5"
                                       fill="white"
                                       stroke="#121212"
                                       strokeWidth="0.5"
                                    />
                                    <circle
                                       cx={chartPoints[hoverIndex][0]}
                                       cy={chartPoints[hoverIndex][1]}
                                       r="1.2"
                                       fill="#121212"
                                    />
                                 </g>
                              )}

                              {/* Hit Areas (Invisible Rectangles for better UX) */}
                              {chartPoints.map((_, idx) => (
                                 <rect
                                    key={idx}
                                    x={idx === 0 ? 0 : (chartPoints[idx - 1][0] + chartPoints[idx][0]) / 2}
                                    y="0"
                                    width={
                                       idx === 0
                                          ? (chartPoints[1][0] / 2)
                                          : idx === chartPoints.length - 1
                                             ? (100 - chartPoints[idx][0] + (chartPoints[idx][0] - chartPoints[idx - 1][0]) / 2)
                                             : ((chartPoints[idx + 1][0] - chartPoints[idx][0]) / 2 + (chartPoints[idx][0] - chartPoints[idx - 1][0]) / 2)
                                    }
                                    height="100"
                                    fill="transparent"
                                    onMouseEnter={() => setHoverIndex(idx)}
                                    onTouchStart={() => setHoverIndex(idx)}
                                    className="cursor-crosshair"
                                 />
                              ))}
                           </svg>

                           {/* Floating Tooltip HTML Overlay */}
                           {hoverIndex !== null && chartPoints[hoverIndex] && (
                              <div
                                 className="absolute z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full mb-4 transition-all duration-75 ease-out"
                                 style={{
                                    left: `${chartPoints[hoverIndex][0]}%`,
                                    top: `${chartPoints[hoverIndex][1]}%`
                                 }}
                              >
                                 <div className="bg-mhj-dark text-white p-3 rounded-xl shadow-xl border border-white/10 min-w-[120px] text-center">
                                    <div className="font-serif text-sm mb-1">{values[hoverIndex].toLocaleString()} MAD</div>
                                    <div className="text-[10px] uppercase tracking-widest text-white/60">{years[hoverIndex]}</div>
                                 </div>
                                 {/* Triangle arrow */}
                                 <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-mhj-dark mx-auto"></div>
                              </div>
                           )}
                        </div>
                     </div>
                  ) : (
                     <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No data available for this selection.
                     </div>
                  )}

                  {/* X Axis Labels */}
                  <div className="flex justify-between mt-4 text-[10px] text-gray-400 font-mono w-full pl-[66px]">
                     {years.filter((_, i) => i === 0 || i === years.length - 1 || i % 4 === 0).map((year) => (
                        <span key={year}>{year}</span>
                     ))}
                  </div>
               </div>

            </div>

         </div>

         <Contact />
      </div>
   );
};

export default StatsPage;
