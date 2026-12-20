import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowLeft, BarChart3, BedDouble, BookOpen, CalendarDays, Check, ChevronDown, Dumbbell, Eye, Flame, Home, Leaf, Plus, Settings, Star, Target, Trophy, UserRound, Waves, X } from 'lucide-react';
import './styles.css';

const COLORS = ['#12dec1', '#ff8d20', '#ffd12e', '#d333ef', '#06c8bd'];
const initialHabits = [
  { name: 'Drink Water', icon: Waves, percent: 100, streak: 42, color: COLORS[0], completions: 7 },
  { name: 'Exercise', icon: Dumbbell, percent: 83, streak: 37, color: COLORS[1], completions: 6 },
  { name: 'Read a Book', icon: BookOpen, percent: 83, streak: 30, color: COLORS[2], completions: 6 },
  { name: 'Meditate', icon: Leaf, percent: 71, streak: 28, color: COLORS[3], completions: 5 },
  { name: 'Get Enough Sleep', icon: BedDouble, percent: 100, streak: 40, color: COLORS[4], completions: 7 },
];
const thisWeek = [
  { day: 'Mon', value: 80 }, { day: 'Tue', value: 90 }, { day: 'Wed', value: 85 },
  { day: 'Thu', value: 100 }, { day: 'Fri', value: 75 }, { day: 'Sat', value: 90 }, { day: 'Sun', value: 85 },
];
const weekOptions = [
  { label: 'This Week', values: thisWeek },
  { label: 'Last Week', values: [{ day: 'Mon', value: 70 }, { day: 'Tue', value: 82 }, { day: 'Wed', value: 76 }, { day: 'Thu', value: 91 }, { day: 'Fri', value: 68 }, { day: 'Sat', value: 84 }, { day: 'Sun', value: 78 }] },
  { label: '2 Weeks Ago', values: [{ day: 'Mon', value: 64 }, { day: 'Tue', value: 75 }, { day: 'Wed', value: 80 }, { day: 'Thu', value: 72 }, { day: 'Fri', value: 86 }, { day: 'Sat', value: 79 }, { day: 'Sun', value: 90 }] },
];

function LeafMark() {
  return <svg className="brand-mark" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="leafA" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#5324ed"/><stop offset="1" stopColor="#f034ea"/></linearGradient>
      <linearGradient id="leafB" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#00d9b7"/><stop offset="1" stopColor="#8cff22"/></linearGradient>
    </defs>
    <path d="M49 51C35 37 34 19 51 2c12 15 17 31 5 46" fill="#d82de8"/><path d="M45 56C25 52 13 39 16 17c19 6 32 18 33 37" fill="url(#leafA)"/><path d="M57 49C60 28 74 15 95 16c-3 20-15 34-35 38" fill="#ff7079"/><path d="M53 61C65 43 82 39 99 47c-10 18-26 27-46 21" fill="url(#leafB)"/><path d="M51 57C46 75 36 88 20 97" fill="none" stroke="#41ef73" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}
function Header({ onBack }) {
  return <header className="top-header">
    <button className="icon-button back-button" aria-label="Go back" onClick={onBack}><ArrowLeft /></button>
    <div className="brand"><LeafMark /><div><h1>Habit Tracker</h1><p>Track. Grow. Thrive.</p></div></div>
    <button className="icon-button calendar-button" aria-label="Open calendar" onClick={() => window.dispatchEvent(new Event('open-calendar'))}><CalendarDays /></button>
  </header>;
}
function TabBar({ selected, onSelect }) {
  const tabs = [{ label: 'Overview', Icon: Eye }, { label: 'Insights', Icon: BarChart3 }, { label: 'Settings', Icon: Settings }];
  return <nav className="segment-tabs" aria-label="Main sections">{tabs.map(({ label, Icon }) => <button key={label} className={`segment-tab ${selected === label ? 'selected' : ''}`} onClick={() => onSelect(label)}><Icon size={22} strokeWidth={3} /><span>{label}</span></button>)}</nav>;
}
function MetricCard({ icon, value, label, tone }) {
  return <article className={`metric-card ${tone}`}><div className="metric-icon">{icon}</div><div className="metric-copy"><strong>{value}</strong><span>{label}</span></div></article>;
}
function ChartCard({ data, week, setWeek }) {
  const [open, setOpen] = useState(false);
  return <section className="panel weekly-panel">
    <div className="panel-heading"><h2><BarChart3 className="heading-icon" />Weekly Progress</h2>
      <div className="week-select-wrap"><button className="week-select" onClick={() => setOpen(!open)} aria-expanded={open}>{week}<ChevronDown size={17} fill="currentColor" /></button>{open && <div className="week-menu">{weekOptions.map(o => <button key={o.label} onClick={() => { setWeek(o.label); setOpen(false); }}>{o.label}</button>)}</div>}</div>
    </div>
    <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 20, right: 4, left: 0, bottom: 0 }} barCategoryGap="26%">
      <defs><linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#16eab1"/><stop offset="48%" stopColor="#08dcbf"/><stop offset="100%" stopColor="#079cef"/></linearGradient></defs>
      <CartesianGrid stroke="#454078" strokeOpacity={0.48} vertical={false} />
      <XAxis dataKey="day" axisLine={{ stroke: '#7471ff', strokeWidth: 1.4 }} tickLine={false} tick={{ fill: '#d2ceff', fontSize: 13, fontWeight: 600 }} dy={9} />
      <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} axisLine={{ stroke: '#7471ff', strokeWidth: 1.4 }} tickLine={false} tickFormatter={v => `${v}%`} tick={{ fill: '#d2ceff', fontSize: 12, fontWeight: 600 }} width={43} />
      <Tooltip cursor={{ fill: 'rgba(160,120,255,.10)' }} contentStyle={{ background: '#17153c', border: '1px solid #5b47a9', borderRadius: 12, color: '#fff' }} formatter={v => [`${v}%`, 'Progress']} />
      <Bar dataKey="value" fill="url(#barGradient)" radius={[10, 10, 0, 0]} maxBarSize={58} label={{ position: 'top', fill: '#f5f3ff', fontSize: 13, fontWeight: 700, formatter: v => `${v}%` }} />
    </BarChart></ResponsiveContainer></div>
  </section>;
}
function Breakdown({ habits }) {
  const data = habits.map(h => ({ name: h.name, value: h.percent, color: h.color }));
  const average = Math.round(habits.reduce((sum, h) => sum + h.percent, 0) / habits.length);
  return <section className="panel breakdown-panel"><h2>Habit Breakdown</h2><div className="breakdown-content">
    <div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="60%" outerRadius="94%" paddingAngle={1} stroke="none" startAngle={90} endAngle={-270}>{data.map((entry, i) => <Cell key={entry.name} fill={entry.color} />)}</Pie><Tooltip contentStyle={{ background: '#17153c', border: '1px solid #5b47a9', borderRadius: 12, color: '#fff' }} formatter={v => [`${v}%`, 'Success']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>{average}%</strong><span>Avg.</span></div></div>
    <div className="legend">{habits.map(h => <div className="legend-row" key={h.name}><i style={{ background: h.color }} /><span>{h.name}</span><b>{h.percent}%</b></div>)}</div>
  </div></section>;
}
function Streaks({ habits }) {
  return <section className="panel streak-panel"><h2><Flame className="flame-title" fill="#ff731a" />Your Longest Streaks</h2><div className="streak-list">{habits.map(h => { const Icon = h.icon; return <div className="streak-row" key={h.name}><Icon className="streak-icon" style={{ color: h.color }} strokeWidth={2.7} /><span>{h.name}</span><strong>{h.streak} days</strong></div>; })}</div></section>;
}
function Motivation() {
  return <section className="motivation-banner"><div className="banner-sparkles">✦<span>✧</span>✦</div><Trophy className="banner-trophy" fill="#ffc928" stroke="#ffad0c" /><div className="banner-copy"><strong>You're doing amazing!</strong><span>Keep building good habits.</span></div><div className="growth-art"><svg viewBox="0 0 100 90" aria-hidden="true"><path d="M8 73 32 55 47 59 82 21" fill="none" stroke="#ca5bff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><path d="M68 20h15v15" fill="none" stroke="#ca5bff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><rect x="11" y="64" width="12" height="19" rx="3"/><rect x="34" y="53" width="12" height="30" rx="3"/><rect x="58" y="39" width="12" height="44" rx="3"/><rect x="81" y="27" width="12" height="56" rx="3"/></svg></div></section>;
}
function BottomNav({ active, onChange }) {
  const items = [{ label: 'Home', Icon: Home }, { label: 'Insights', Icon: BarChart3 }, { label: 'Goals', Icon: Target }, { label: 'Profile', Icon: UserRound }];
  return <nav className="bottom-nav" aria-label="Bottom navigation">{items.map(({ label, Icon }) => <button key={label} onClick={() => onChange(label)} className={`bottom-item ${active === label ? 'active' : ''}`}><Icon strokeWidth={active === label ? 3 : 2.5} fill={label === 'Home' || label === 'Profile' ? 'currentColor' : 'none'} /><span>{label}</span>{active === label && <i />}</button>)}</nav>;
}
function App() {
  const [selectedTab, setSelectedTab] = useState('Insights');
  const [activeNav, setActiveNav] = useState('Insights');
  const [week, setWeek] = useState('This Week');
  const [habits] = useState(initialHabits);
  const [notice, setNotice] = useState('');
  const [calendarOpen, setCalendarOpen] = useState(false);
  React.useEffect(() => { const handler = () => setCalendarOpen(true); window.addEventListener('open-calendar', handler); return () => window.removeEventListener('open-calendar', handler); }, []);
  const chartData = useMemo(() => weekOptions.find(o => o.label === week)?.values || thisWeek, [week]);
  const overall = Math.round(habits.reduce((sum, h) => sum + h.percent, 0) / habits.length);
  const completed = habits.reduce((sum, h) => sum + h.completions, 0);
  const handleTab = label => { setSelectedTab(label); setNotice(label === 'Insights' ? '' : `${label} view selected`); };
  const handleNav = label => { setActiveNav(label); setNotice(label === 'Insights' ? '' : `${label} section selected`); };
  return <div className="app-shell">
    <Header onBack={() => { setNotice('You’re viewing your insights'); }} />
    <main>
      <TabBar selected={selectedTab} onSelect={handleTab} />
      <section className="metrics-grid" aria-label="Habit statistics"><MetricCard icon={<Trophy fill="#ffca22" stroke="#ffae08" />} value={`${overall}%`} label={<>Overall<br />Success Rate</>} tone="green" /><MetricCard icon={<Flame fill="#ff7519" stroke="#ff7519" />} value="32" label={<>Day Streak</>} tone="purple" /><MetricCard icon={<Star fill="#ffc21d" stroke="#ffb51c" />} value={completed} label={<>Total Habits<br />Completed</>} tone="amber" /></section>
      <ChartCard data={chartData} week={week} setWeek={setWeek} />
      <div className="details-grid"><Breakdown habits={habits} /><Streaks habits={habits} /></div>
      <Motivation />
    </main>
    <BottomNav active={activeNav} onChange={handleNav} />
    {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={15} /></button></div>}
    {calendarOpen && <div className="modal-backdrop" onClick={() => setCalendarOpen(false)}><div className="calendar-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setCalendarOpen(false)} aria-label="Close"><X /></button><CalendarDays /><h2>Your progress calendar</h2><p>You're on a 32 day streak. Keep showing up every day!</p><div className="calendar-week">{thisWeek.map((d, i) => <div key={d.day}><span>{d.day[0]}</span><b className={i < 6 ? 'done' : ''}>{i < 6 ? <Check size={15} /> : '·'}</b></div>)}</div></div></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
