import React, { useState, useEffect, useMemo } from 'react';

export default function HuzzuFitFinal() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('huzzu_v1_data');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [form, setForm] = useState({ exercise: '', sets: '', reps: '', category: 'Chest' });
  const [timer, setTimer] = useState(0);
  const [view, setView] = useState('log');

  const categories = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core'];

  useEffect(() => {
    localStorage.setItem('huzzu_v1_data', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const stats = useMemo(() => {
    const totalSets = workouts.reduce((sum, w) => sum + Number(w.sets || 0), 0);
    const totalVolume = workouts.reduce((sum, w) => sum + (Number(w.sets) * Number(w.reps) || 0), 0);
    return { totalSets, totalVolume };
  }, [workouts]);

  const handleLog = (e) => {
    e.preventDefault();
    if (!form.exercise || !form.sets) return;
    const entry = { id: Date.now(), ...form, date: new Date().toLocaleDateString() };
    setWorkouts([entry, ...workouts]);
    setForm({ ...form, exercise: '', sets: '', reps: '' });
    setTimer(60); 
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans select-none overflow-x-hidden">
      {/* Notch/StatusBar Spacer for Mobile */}
      <div className="h-12 bg-black" />

      <header className="px-6 mb-6">
        <h1 className="text-4xl font-black italic tracking-tighter text-red-600">HUZZU<span className="text-white">FIT</span></h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Pro Mobile Logger</p>
      </header>

      <div className="px-6 grid grid-cols-2 gap-3 mb-6">
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl">
          <p className="text-[10px] uppercase text-zinc-500 font-black mb-1">Volume</p>
          <p className="text-xl font-black">{stats.totalVolume.toLocaleString()} <span className="text-xs text-red-600">LB</span></p>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl">
          <p className="text-[10px] uppercase text-zinc-500 font-black mb-1">Sets</p>
          <p className="text-xl font-black">{stats.totalSets} <span className="text-xs text-red-600">HIT</span></p>
        </div>
      </div>

      <nav className="px-6 flex gap-2 mb-6">
        <button onClick={() => setView('log')} className={`flex-1 py-3 rounded-2xl font-black text-xs tracking-widest transition-all ${view === 'log' ? 'bg-white text-black scale-105' : 'bg-zinc-900 text-zinc-500'}`}>LOG</button>
        <button onClick={() => setView('history')} className={`flex-1 py-3 rounded-2xl font-black text-xs tracking-widest transition-all ${view === 'history' ? 'bg-white text-black scale-105' : 'bg-zinc-900 text-zinc-500'}`}>HISTORY</button>
      </nav>

      <main className="px-6 pb-32">
        {timer > 0 && (
          <div className="mb-6 bg-red-600 rounded-3xl p-5 flex justify-between items-center shadow-lg shadow-red-600/20">
            <span className="font-black italic uppercase tracking-tighter">Resting...</span>
            <span className="text-3xl font-mono font-black">{timer}s</span>
          </div>
        )}

        {view === 'log' ? (
          <form onSubmit={handleLog} className="space-y-4">
            <input 
              type="text" placeholder="EXERCISE NAME"
              className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-5 focus:border-red-600 outline-none transition-all font-bold text-white placeholder-zinc-700"
              value={form.exercise}
              onChange={e => setForm({...form, exercise: e.target.value.toUpperCase()})}
            />
            <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
              {categories.map(c => (
                <button key={c} type="button" onClick={() => setForm({...form, category: c})}
                  className={`px-6 py-2 rounded-full text-[10px] font-black whitespace-nowrap border-2 transition-all ${form.category === c ? 'border-red-600 bg-red-600 text-white' : 'border-zinc-800 text-zinc-500'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="SETS" className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-5 outline-none font-bold text-center text-white focus:border-red-600 transition-all placeholder-zinc-700"
                value={form.sets} onChange={e => setForm({...form, sets: e.target.value})} />
              <input type="number" placeholder="REPS" className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl p-5 outline-none font-bold text-center text-white focus:border-red-600 transition-all placeholder-zinc-700"
                value={form.reps} onChange={e => setForm({...form, reps: e.target.value})} />
            </div>
            <button type="submit" className="w-full bg-red-600 py-6 rounded-3xl font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-transform hover:bg-red-700">
              LOG SESSION
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            {workouts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-zinc-600 text-sm">No workouts logged yet. Start by logging your first session!</p>
              </div>
            ) : (
              workouts.map(w => (
                <div key={w.id} className="bg-zinc-900/40 p-5 rounded-3xl border border-zinc-800 flex justify-between items-center">
                  <div>
                    <p className="text-[8px] font-black text-red-500 tracking-widest">{w.category}</p>
                    <h4 className="font-black text-lg italic uppercase">{w.exercise}</h4>
                    <p className="text-zinc-500 text-xs font-bold">{w.sets} SETS × {w.reps} REPS</p>
                    <p className="text-zinc-700 text-[10px] mt-1">{w.date}</p>
                  </div>
                  <button onClick={() => setWorkouts(workouts.filter(i => i.id !== w.id))} className="text-zinc-800 hover:text-red-600 p-2 text-xl font-bold transition-colors">✕</button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}