import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Swords, RotateCcw, History, Star, Plane } from 'lucide-react';
import { Aircraft } from '../types';
import { getRecommendedAircraft } from '../services/aircraftService';

interface WorldCupViewProps {
  onWin: (aircraft: Aircraft) => void;
  archive: Aircraft[];
}

export const WorldCupView: React.FC<WorldCupViewProps> = ({ onWin, archive }) => {
  const [candidates, setCandidates] = useState<Aircraft[]>([]);
  const [winners, setWinners] = useState<Aircraft[]>([]);
  const [round, setRound] = useState(16);
  const [currentPairIndex, setCurrentPairIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [champion, setChampion] = useState<Aircraft | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  const initTournament = async () => {
    setIsLoading(true);
    setChampion(null);
    setWinners([]);
    setCurrentPairIndex(0);
    setIsTransitioning(false);
    
    const data = await getRecommendedAircraft();
    const shuffled = [...data].sort(() => Math.random() - 0.5);
    
    // Determine round size based on available data (must be power of 2)
    let initialRound = 16;
    if (shuffled.length < 16) initialRound = 8;
    if (shuffled.length < 8) initialRound = 4;
    if (shuffled.length < 4) initialRound = 2;
    if (shuffled.length < 2) {
      // Fallback if somehow there's only 1 or 0
      setIsLoading(false);
      return;
    }
    
    setCandidates(shuffled.slice(0, initialRound));
    setRound(initialRound);
    setIsLoading(false);
  };

  useEffect(() => {
    initTournament();
  }, []);

  const handleSelect = (winner: Aircraft) => {
    if (isTransitioning) return;

    const nextWinners = [...winners, winner];
    setWinners(nextWinners);

    if (currentPairIndex + 2 < candidates.length) {
      // Next match in same round
      setCurrentPairIndex(currentPairIndex + 2);
    } else {
      // Round completed
      if (nextWinners.length === 1 && round === 2) {
        // Final champion
        setChampion(winner);
        onWin(winner);
      } else {
        // Show transition to next round
        setIsTransitioning(true);
        setTimeout(() => {
          setCandidates(nextWinners);
          setWinners([]);
          setRound(round / 2);
          setCurrentPairIndex(0);
          setIsTransitioning(false);
        }, 1500);
      }
    }
  };

  if (showArchive) {
    return (
      <div className="max-w-6xl mx-auto py-12 px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-2">Winners Archive</h2>
            <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">역대 이상형 월드컵 우승 기체 기록</p>
          </div>
          <button 
            onClick={() => setShowArchive(false)}
            className="flex items-center gap-2 text-[10px] font-black text-cyan-400 hover:text-white transition-colors uppercase tracking-widest border border-cyan-400/30 px-4 py-2"
          >
            <RotateCcw className="w-3 h-3" /> 월드컵으로 돌아가기
          </button>
        </div>

        {archive.length === 0 ? (
          <div className="py-32 flex flex-col items-center justify-center border border-slate-900 bg-slate-900/10 rounded-2xl">
            <History className="w-12 h-12 text-slate-800 mb-4" />
            <p className="text-slate-500 font-mono text-sm uppercase tracking-widest">아직 기록된 우승 기체가 없습니다</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {archive.map((aircraft, idx) => (
                <div key={`${aircraft.id}-${idx}`} className="bg-[#0a0f1d] border border-slate-800 p-6 rounded-xl relative overflow-hidden group hover:border-cyan-500/50 transition-all">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Trophy className="w-20 h-20 text-cyan-400" />
                  </div>
                  <div className="relative z-10">
                    <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest">{aircraft.manufacturer}</span>
                    <h3 className="text-xl font-black italic text-white mt-1 group-hover:text-cyan-400 transition-colors uppercase">{aircraft.name}</h3>
                    <div className="mt-4 flex items-center gap-2 text-slate-500 font-mono text-[9px] uppercase">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>명예의 전당 등록됨</span>
                    </div>
                  </div>
                </div>
             ))}
          </div>
        )}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <Swords className="w-12 h-12 text-cyan-500 animate-bounce mb-4" />
        <p className="text-slate-500 font-mono text-sm uppercase tracking-widest animate-pulse">토너먼트 대진표 구성 중...</p>
      </div>
    );
  }

  if (champion) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 flex flex-col items-center text-center">
        <motion.div 
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="w-32 h-32 bg-amber-400 rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(251,191,36,0.3)]"
        >
          <Trophy className="w-16 h-16 text-black" />
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3 }}
        >
          <h2 className="text-6xl font-black italic uppercase tracking-tighter text-white mb-2">Final Winner</h2>
          <p className="text-amber-400 font-mono text-sm uppercase tracking-widest mb-12">당신이 선택한 최고의 항공기</p>
          
          <div className="bg-[#0a0f1d] border-2 border-amber-400 p-12 rounded-3xl mb-12 relative overflow-hidden group min-h-[400px] flex flex-col justify-end">
            {champion.imageUrl && (
              <img 
                src={champion.imageUrl} 
                alt={champion.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700"
                referrerPolicy="no-referrer"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/40 to-transparent z-10" />
            <div className="relative z-20">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">{champion.manufacturer}</span>
              <h3 className="text-5xl font-black italic text-white mt-2 uppercase">{champion.name}</h3>
              <p className="mt-6 text-slate-400 max-w-lg mx-auto leading-relaxed">{champion.description}</p>
            </div>
          </div>
          
          <div className="flex gap-4 justify-center">
            <button 
              onClick={initTournament}
              className="px-8 h-14 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-cyan-400 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> 다시 도전하기
            </button>
            <button 
              onClick={() => setShowArchive(true)}
              className="px-8 h-14 border border-slate-700 text-white font-black uppercase text-xs tracking-widest hover:bg-slate-800 transition-colors flex items-center gap-2"
            >
              <History className="w-4 h-4" /> 아카이브 보기
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const left = candidates[currentPairIndex];
  const right = candidates[currentPairIndex + 1];

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Ideal Type World Cup</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="px-3 py-1 bg-cyan-500 text-black text-[10px] font-black uppercase tracking-widest italic">{round === 2 ? '결승전' : `${round}강`}</span>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Match { (currentPairIndex / 2) + 1 } / { round / 2 }</p>
          </div>
        </div>
        
        <button 
          onClick={() => setShowArchive(true)}
          className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
        >
          <History className="w-4 h-4" /> 기록 보관소
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        <AnimatePresence>
          {isTransitioning && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl rounded-3xl"
            >
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center"
              >
                <Trophy className="w-20 h-20 text-amber-400 mx-auto mb-6" />
                <h3 className="text-5xl font-black italic text-white uppercase tracking-tighter">Round Completed</h3>
                <p className="text-cyan-400 font-mono text-sm uppercase tracking-widest mt-4">준준결승 또는 다음 라운드로 진출합니다</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none hidden md:block">
          <div className="w-16 h-16 bg-white rotate-45 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)]">
            <Swords className="w-8 h-8 text-black -rotate-45" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {[left, right].map((aircraft, idx) => (
            <motion.div
              key={aircraft.id}
              initial={{ x: idx === 0 ? -100 : 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: idx === 0 ? -200 : 200, opacity: 0 }}
              onClick={() => handleSelect(aircraft)}
              className="relative aspect-[4/5] md:aspect-auto md:h-[600px] overflow-hidden rounded-3xl cursor-pointer group shadow-2xl border border-slate-800"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
              
              <div className="absolute inset-0 z-0">
                {aircraft.imageUrl ? (
                  <img 
                    src={aircraft.imageUrl} 
                    alt={aircraft.name} 
                    className="w-full h-full object-cover opacity-30 group-hover:opacity-50 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-110 group-hover:opacity-10 transition-all duration-700">
                    <Plane className="w-64 h-64 text-slate-800 -rotate-12" />
                  </div>
                )}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-12 z-20">
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs font-bold text-cyan-400 uppercase tracking-[0.3em] mb-3 block"
                >
                  {aircraft.manufacturer}
                </motion.span>
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-5xl font-black italic text-white uppercase leading-[0.9] tracking-tighter"
                >
                  {aircraft.name}
                </motion.h3>
                
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 backdrop-blur-md p-4 border border-white/10">
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Max Speed</p>
                    <p className="font-mono text-sm text-white">{aircraft.specs.maxSpeed}</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-md p-4 border border-white/10">
                    <p className="text-[9px] font-bold text-slate-500 uppercase mb-1">Range</p>
                    <p className="font-mono text-sm text-white">{aircraft.specs.range}</p>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 border-0 group-hover:border-[12px] border-cyan-500/20 transition-all duration-300 z-30 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition-transform z-30 opacity-0 group-hover:opacity-100 bg-cyan-500 text-black px-8 py-4 font-black uppercase italic tracking-widest text-lg shadow-2xl">
                SELECT
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
