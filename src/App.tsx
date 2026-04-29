import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, 
  Search, 
  Zap, 
  BarChart3, 
  Info, 
  X, 
  ChevronRight, 
  ArrowLeftRight, 
  History, 
  Box,
  Wind,
  Shield,
  Activity,
  Menu
} from 'lucide-react';
import { Aircraft } from './types';
import { searchAircraft, getRecommendedAircraft } from './services/aircraftService';
import { WorldCupView } from './components/WorldCupView';

const specTranslations: Record<string, string> = {
  engineType: '엔진 형식',
  engineThrust: '엔진 추력',
  maxSpeed: '최대 속도',
  cruiseSpeed: '순항 속도',
  ceiling: '운용 고도 (Ceiling)',
  takeoffRun: '이륙 활주 거리',
  landingRoll: '착륙 활주 거리',
  grossWeight: '총 이륙 중량',
  emptyWeight: '자체 중량',
  length: '전장 (길이)',
  height: '전고 (높이)',
  wingspan: '익폭 (날개길이)',
  range: '항속 거리'
};

export default function App() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Aircraft[]>([]);
  const [selectedAircraft, setSelectedAircraft] = useState<Aircraft | null>(null);
  const [compareList, setCompareList] = useState<Aircraft[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'history'>('details');

    const handleGoHome = async () => {
    setSelectedAircraft(null);
    setShowComparison(false);
    setShowWorldCup(false);
    setQuery('');
    setIsLoading(true);
    const data = await getRecommendedAircraft();
    setResults(data);
    setIsLoading(false);
  };

  const [showWorldCup, setShowWorldCup] = useState(false);
  const [worldCupWinners, setWorldCupWinners] = useState<Aircraft[]>(() => {
    const saved = localStorage.getItem('aeropedia_winners');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('aeropedia_winners', JSON.stringify(worldCupWinners));
  }, [worldCupWinners]);

  useEffect(() => {
    handleGoHome();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsLoading(true);
    const data = await searchAircraft(query);
    setResults(data);
    setIsLoading(false);
    setSelectedAircraft(null);
    setShowComparison(false);
  };

  const toggleCompare = (aircraft: Aircraft) => {
    if (compareList.some(a => a.id === aircraft.id)) {
      setCompareList(compareList.filter(a => a.id !== aircraft.id));
    } else {
      if (compareList.length < 2) {
        setCompareList([...compareList, aircraft]);
      } else {
        setCompareList([compareList[1], aircraft]);
      }
    }
  };

  const renderSpecs = (aircraft: Aircraft) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
      {Object.entries(aircraft.specs).map(([key, value]) => (
        <div key={key} className="flex justify-between border-b border-zinc-800 py-2">
          <span className="text-zinc-500 uppercase">{specTranslations[key] || key}</span>
          <span className="text-zinc-200 text-right">{value as string}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #111827 0%, #05070a 100%)' }}>
      
      <header className="sticky top-0 z-50 h-16 border-b border-slate-800 bg-[#0a0f1d]/80 backdrop-blur-md px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleGoHome}>
          <div className="w-8 h-8 bg-cyan-500 rounded-sm rotate-45 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white -rotate-45"></div>
          </div>
          <h1 className="text-xl font-black tracking-tighter text-white uppercase">
            AERO<span className="text-cyan-400 font-light underline decoration-cyan-500/50">PEDIA</span>
          </h1>
        </div>

        <div className="flex-1 max-w-md mx-8 relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <form onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="항공기 검색 (예: F-35, B747)..."
              className="w-full bg-slate-900/50 border border-slate-800 rounded px-4 py-2 pl-10 text-sm text-cyan-400 font-bold focus:border-cyan-500/50 transition-all outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </div>

        <nav className="flex items-center gap-8">
          <div className="hidden lg:flex gap-8 text-[11px] font-bold tracking-widest uppercase">
            <button 
              onClick={handleGoHome} 
              className="text-slate-400 hover:text-white transition-colors"
            >
              백과사전
            </button>
            <button 
              onClick={() => { setShowComparison(true); setShowWorldCup(false); setSelectedAircraft(null); }}
              className={showComparison ? "text-cyan-400 border-b-2 border-cyan-400 pb-1" : "text-slate-400 hover:text-white transition-colors"}
            >
              기체 비교
            </button>
            <button 
              onClick={() => { setShowWorldCup(true); setShowComparison(false); setSelectedAircraft(null); }}
              className={showWorldCup ? "text-cyan-400 border-b-2 border-cyan-400 pb-1" : "text-slate-400 hover:text-white transition-colors"}
            >
              이상형 월드컵
            </button>
          </div>
          
          <div className="h-6 w-px bg-slate-800 mx-2 hidden lg:block" />

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-[9px] text-slate-500 uppercase tracking-widest">데이터베이스 활성</p>
              <p className="text-[11px] font-mono text-cyan-400">v2.4.9-PRO</p>
            </div>
            <div className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center">
              <div className="w-6 h-1 bg-cyan-400/20"></div>
            </div>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-8 flex-1">
        {!selectedAircraft && !showComparison && !showWorldCup ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-white uppercase italic">항공기 기술 보존 아카이브</h2>
                <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mt-1">실시간 기체 사양 및 계측 데이터 교차 참조</p>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-mono">
                <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> 라이브 데이터 연결됨</span>
                <span className="text-slate-600">지연 시간: 14ms</span>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-64 bg-slate-900/30 rounded-xl animate-pulse border border-slate-800" />
                ))}
              </div>
            ) : results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {results.map((aircraft, idx) => (
                  <motion.div
                    key={aircraft.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group relative bg-slate-900/30 p-6 rounded-xl border border-slate-800 hover:border-cyan-500/30 transition-all cursor-pointer overflow-hidden flex flex-col h-full"
                    onClick={() => setSelectedAircraft(aircraft)}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                      <span className="text-6xl font-black select-none tracking-tighter">AERO</span>
                    </div>

                    <div className="mb-6 relative z-10">
                      <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-[0.3em] mb-1">{aircraft.manufacturer}</p>
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors uppercase italic">{aircraft.name}</h3>
                      <p className="text-slate-500 text-[10px] uppercase tracking-wider font-mono mt-1">{aircraft.type}</p>
                    </div>

                    <div className="flex-1 flex items-center justify-center my-4 relative overflow-hidden rounded-lg group-hover:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all h-32 bg-slate-950">
                      {aircraft.imageUrl ? (
                        <img 
                          src={aircraft.imageUrl} 
                          alt={aircraft.name} 
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent flex items-center justify-center relative">
                          <div className="w-4/5 h-[1px] bg-cyan-400/30 blur-[1px]"></div>
                          <Plane className="absolute text-cyan-400/10 w-16 h-16 rotate-[-15deg] group-hover:scale-110 transition-transform" />
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-auto">
                      <div className="bg-black/40 p-2 border-l-2 border-cyan-500">
                        <p className="text-[9px] text-slate-500 uppercase">최대 속도</p>
                        <p className="text-sm font-mono text-slate-300 truncate">{aircraft.specs.maxSpeed.split(' ')[0]}</p>
                      </div>
                      <div className="bg-black/40 p-2 border-l-2 border-cyan-500">
                        <p className="text-[9px] text-slate-500 uppercase">항속 거리</p>
                        <p className="text-sm font-mono text-slate-300 truncate">{aircraft.specs.range.split(' ')[0]}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleCompare(aircraft); }}
                        className={`text-[10px] uppercase font-black tracking-widest transition-all ${
                          compareList.some(a => a.id === aircraft.id) ? 'text-amber-400' : 'text-slate-600 hover:text-cyan-400'
                        }`}
                      >
                        {compareList.some(a => a.id === aircraft.id) ? '선택됨' : '+ 비교하기'}
                      </button>
                      <span className="text-slate-700 text-[10px] font-mono">#{aircraft.id.slice(0, 4)}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center border-t border-slate-900">
                <Wind className="w-12 h-12 text-slate-800 mb-4 animate-pulse" />
                <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">분석된 항공기 데이터가 없습니다</p>
                <p className="text-[10px] text-slate-700 mt-2">API 키를 설정을 확인하거나 다른 검색어를 입력해 보세요.</p>
              </div>
            )}
          </div>
        ) : showWorldCup ? (
          <WorldCupView 
            archive={worldCupWinners} 
            onWin={(winner) => setWorldCupWinners(prev => [winner, ...prev])} 
          />
        ) : showComparison ? (
          <div className="space-y-8">
            <header className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setShowComparison(false)}
                  className="w-10 h-10 flex items-center justify-center rounded bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all"
                >
                  <ArrowLeftRight className="w-5 h-5 text-cyan-400 rotate-180" />
                </button>
                <h2 className="text-3xl font-black italic text-white uppercase tracking-tighter">시스템 분석 오버랩</h2>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sticky top-20 bg-[#05070a]/90 backdrop-blur-md pb-6 z-20">
              {compareList.map((aircraft, idx) => {
                const isFirst = idx === 0;
                return (
                  <div key={aircraft.id} className={`bg-slate-900/30 border border-slate-800 p-6 rounded-xl relative overflow-hidden ${isFirst ? 'border-l-4 border-l-cyan-500' : 'border-l-4 border-l-amber-500'}`}>
                    <div className="absolute top-0 right-0 p-4">
                      <button onClick={() => setCompareList(compareList.filter(a => a.id !== aircraft.id))} className="text-slate-600 hover:text-white transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className={`font-mono text-[10px] uppercase tracking-[0.2em] mb-1 ${isFirst ? 'text-cyan-400' : 'text-amber-400'}`}>
                      {aircraft.manufacturer}
                    </p>
                    <h3 className="text-2xl font-black italic text-white">{aircraft.name}</h3>
                  </div>
                );
              })}
              {compareList.length < 2 && (
                <div className="bg-slate-900/10 border-2 border-dashed border-slate-800 p-6 rounded-xl flex flex-col items-center justify-center text-slate-600">
                  <p className="text-xs font-bold uppercase tracking-widest">분석 대상을 추가해주세요</p>
                  <button onClick={() => setShowComparison(false)} className="mt-2 text-cyan-400 text-[10px] font-black uppercase hover:underline underline-offset-4">디렉토리 브라우즈</button>
                </div>
              )}
            </div>

            {compareList.length === 2 && (
              <div className="space-y-6">
                <div className="bg-[#0a0f1d] border border-slate-800 rounded-lg p-6 flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3">
                      <span className="text-cyan-400">주요 항속 거리</span>
                      <span className="text-slate-500">델타 평가</span>
                      <span className="text-amber-400 opacity-50">보조 기체</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full flex overflow-hidden">
                      <div className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]" style={{ width: '60%' }}></div>
                      <div className="h-full bg-amber-500/30" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-3">
                      <span className="text-cyan-400 opacity-50">주요 기체</span>
                      <span className="text-slate-500">페이로드 용량</span>
                      <span className="text-amber-400">보조 기체 최대치</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full flex overflow-hidden">
                      <div className="h-full bg-cyan-500/30" style={{ width: '45%' }}></div>
                      <div className="h-full bg-amber-500 shadow-[0_0_10px_#f59e0b]" style={{ width: '55%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {Object.keys(compareList[0].specs).map((key) => (
                    <div key={key} className="grid grid-cols-1 md:grid-cols-[1fr_200px_1fr] items-center gap-4 py-4 px-6 border-b border-slate-900 group hover:bg-slate-900/20 transition-colors">
                      <div className="text-right font-mono text-sm text-cyan-400 font-bold group-hover:scale-105 transition-transform">
                        {(compareList[0].specs as any)[key]}
                      </div>
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center">
                          {specTranslations[key] || key}
                        </span>
                      </div>
                      <div className="text-left font-mono text-sm text-amber-400 font-bold group-hover:scale-105 transition-transform">
                        {(compareList[1].specs as any)[key]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <button 
              onClick={() => setSelectedAircraft(null)}
              className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors group"
            >
              <ArrowLeftRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
              <span className="text-[11px] font-black uppercase tracking-widest">터미널 종료 / 메인 데이터베이스</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_450px] gap-12">
              <div className="space-y-12">
                <div className="relative aspect-video bg-slate-900 overflow-hidden rounded-3xl border border-slate-800">
                  {selectedAircraft.imageUrl ? (
                    <img 
                      src={selectedAircraft.imageUrl} 
                      alt={selectedAircraft.name} 
                      className="w-full h-full object-cover shadow-2xl"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Plane className="w-32 h-32 text-slate-800 rotate-[-15deg]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-transparent opacity-60" />
                </div>

                <header className="relative">
                  <div className="absolute -top-10 -left-10 text-[10rem] font-black opacity-[0.02] pointer-events-none italic select-none">DATA</div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[10px] font-black text-cyan-500 border border-cyan-500/30 px-2 py-0.5 rounded tracking-widest uppercase">{selectedAircraft.manufacturer}</span>
                    <div className="h-px w-8 bg-slate-800" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{selectedAircraft.type}</span>
                  </div>
                  <h2 className="text-7xl font-black italic tracking-tighter text-white uppercase leading-none">
                    {selectedAircraft.name.split(' ').map((word, i) => (
                      <span key={i} className={i === 0 ? "text-slate-400 font-light" : "text-white block"}>{word} </span>
                    ))}
                  </h2>
                </header>

                <div className="flex border-b border-slate-800">
                  {[
                    { id: 'details', label: '개요' },
                    { id: 'specs', label: '제원' },
                    { id: 'history', label: '역사' }
                  ].map((tab) => (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-8 py-4 text-[10px] font-black tracking-[0.3em] uppercase relative transition-all ${activeTab === tab.id ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      {tab.label}
                      {activeTab === tab.id && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />}
                    </button>
                  ))}
                </div>

                <div className="min-h-[300px]">
                  <AnimatePresence mode="wait">
                    {activeTab === 'details' && (
                      <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        <p className="text-slate-400 leading-relaxed text-xl font-light italic border-l-4 border-slate-800 pl-8 py-2">
                          "{selectedAircraft.description}"
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-slate-900/30 p-6 rounded-xl border border-slate-800 relative overflow-hidden">
                            <div className="relative z-10">
                              <p className="text-[10px] font-black text-slate-500 uppercase mb-2">최대 속도</p>
                              <p className="text-3xl font-mono text-cyan-400 font-bold">{selectedAircraft.specs.maxSpeed}</p>
                            </div>
                            <Wind className="absolute bottom-[-10px] right-[-10px] w-24 h-24 text-cyan-500/5 rotate-[-15deg]" />
                          </div>
                          <div className="bg-slate-900/30 p-6 rounded-xl border border-slate-800 relative overflow-hidden">
                            <div className="relative z-10">
                              <p className="text-[10px] font-black text-slate-500 uppercase mb-2">운용 상태</p>
                              <p className="text-3xl font-mono text-white font-bold italic">{selectedAircraft.status}</p>
                            </div>
                            <Shield className="absolute bottom-[-10px] right-[-10px] w-24 h-24 text-white/5 rotate-[-15deg]" />
                          </div>
                        </div>

                        <div>
                          <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">공학적 파생 모델</p>
                          <div className="flex flex-wrap gap-2">
                            {selectedAircraft.variants.map(v => (
                              <span key={v} className="px-3 py-1 bg-black/40 border border-slate-800 rounded text-[9px] font-mono text-slate-400 hover:border-cyan-500/50 transition-colors">
                                {v}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'specs' && (
                      <motion.div key="specs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Object.entries(selectedAircraft.specs).map(([key, value]) => (
                          <div key={key} className="bg-black/40 p-4 border-l-2 border-cyan-500 flex justify-between items-center group hover:bg-cyan-500/5 transition-colors">
                            <span className="text-[10px] font-black text-slate-500 uppercase group-hover:text-cyan-400/50">
                              {specTranslations[key] || key}
                            </span>
                            <span className="font-mono text-sm text-slate-200">{value as string}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === 'history' && (
                      <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-invert max-w-none prose-slate">
                        <p className="text-slate-400 font-mono text-sm leading-8 bg-slate-900/20 p-8 rounded-xl border border-slate-800/50 italic whitespace-pre-wrap">
                          {selectedAircraft.history}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <aside className="space-y-8">
                <div className="aspect-[4/5] bg-slate-900 border border-slate-800 rounded-xl relative overflow-hidden flex flex-col p-8">
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
                   
                   <div className="flex justify-between items-start relative z-10">
                      <div>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">도입 연도</p>
                        <p className="text-2xl font-black text-white italic">{selectedAircraft.introductionYear || 'XXXX'}</p>
                      </div>
                      <Activity className="w-6 h-6 text-cyan-500/40" />
                   </div>

                   <div className="flex-1 flex items-center justify-center relative">
                      <div className="w-full h-px bg-cyan-500/20 blur-[1px] absolute" />
                      <div className="w-full h-px bg-cyan-500/20 blur-[2px] absolute translate-y-4" />
                      <Plane className="w-48 h-48 text-white/5 absolute rotate-[-25deg]" />
                      <div className="text-[12rem] font-extrabold text-white/5 select-none absolute -rotate-12 translate-x-12">SCHEM</div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 relative z-10">
                      <div className="bg-black/60 backdrop-blur-md p-4 rounded-lg border border-slate-700/50">
                        <p className="text-[9px] font-black text-slate-500 uppercase mb-1">최대 운용 고도</p>
                        <p className="text-lg font-mono font-bold text-cyan-400">{selectedAircraft.specs.ceiling.split(' ')[0]}</p>
                      </div>
                      <div className="bg-black/60 backdrop-blur-md p-4 rounded-lg border border-slate-700/50">
                        <p className="text-[9px] font-black text-slate-500 uppercase mb-1">운용 ID</p>
                        <p className="text-lg font-mono font-bold text-white italic">PRO-{selectedAircraft.id.slice(0, 4)}</p>
                      </div>
                   </div>
                </div>

                <div className="flex flex-col gap-4">
                  <button 
                    onClick={() => toggleCompare(selectedAircraft)}
                    className={`h-14 font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 rounded-lg border ${
                      compareList.some(a => a.id === selectedAircraft.id)
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                        : 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
                    }`}
                  >
                    <ArrowLeftRight className="w-4 h-4" />
                    {compareList.some(a => a.id === selectedAircraft.id) ? '비교 해제' : '비교 시스템 등록'}
                  </button>

                </div>
              </aside>
            </div>
          </motion.div>
        )}
      </main>

      <footer className="h-10 bg-black/80 px-8 flex items-center justify-between border-t border-slate-800 relative z-50">
        <div className="flex items-center gap-6 text-[10px] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            <span className="text-slate-500">라이브 브릿지: 안정</span>
          </div>
          <span className="text-slate-700 hidden sm:block">암호화된 데이터 피드 활성화</span>
        </div>
        <div className="text-[9px] text-slate-600 uppercase font-black tracking-widest">
          AEROPEDIA 시스템 v2.4.9 — © 2024 국제 항공 데이터베이스
        </div>
      </footer>

      {compareList.length > 0 && !showComparison && (
        <div className="fixed bottom-14 left-1/2 -translate-x-1/2 z-[100]">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-[#0a0f1d] border border-cyan-500/30 px-8 py-3 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-8 border-b-4 border-b-cyan-500"
          >
            <div className="flex -space-x-3">
              {compareList.map((a, i) => (
                <div key={a.id} className={`w-10 h-10 rounded-sm border-2 border-[#0a0f1d] flex items-center justify-center text-[10px] font-black rotate-3 ${i === 0 ? 'bg-cyan-500 text-black' : 'bg-amber-500 text-black'}`}>
                  {a.name.slice(0, 2).toUpperCase()}
                </div>
              ))}
              {compareList.length === 1 && (
                <div className="w-10 h-10 rounded-sm border-2 border-dashed border-slate-700 flex items-center justify-center text-[10px] text-zinc-600">
                  +
                </div>
              )}
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <button 
              onClick={() => setShowComparison(true)}
              className="text-[11px] font-black text-cyan-400 hover:text-white transition-colors uppercase tracking-[0.2em]"
            >
              분석 세션 시작
            </button>
            <button onClick={() => setCompareList([])} className="p-1 hover:bg-slate-800 rounded transition-colors text-slate-500">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      )}

      {isLoading && !selectedAircraft && (
        <div className="fixed inset-0 z-[1000] bg-[#05070a]/60 backdrop-blur-md flex items-center justify-center">
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-cyan-500/20 rounded-full"></div>
              <div className="w-16 h-16 border-t-2 border-cyan-500 rounded-full animate-spin absolute top-0"></div>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.5em] animate-pulse">위성 피드 동기화 중</p>
              <p className="text-[10px] font-mono text-slate-600 mt-2">로컬 데이터 캡 우회 중...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
