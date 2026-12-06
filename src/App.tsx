import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Brain, ChartNoAxesColumnIncreasing, Check, ChevronLeft, ChevronRight, CircleHelp, Compass, Crown, Gamepad2, GraduationCap, Home, Lightbulb, Menu, NotebookPen, Play, Search, Sparkles, Target, Trophy, X, RotateCcw } from 'lucide-react'
import { exercises, lessons, levels } from './data'
import type { Exercise } from './types'

type Progress = { xp: number; completed: number[]; best: Record<number, number>; badges: string[] }
const KEY = 'irab-master-progress-v1'
const initial: Progress = { xp: 0, completed: [], best: {}, badges: [] }

function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    try { return { ...initial, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return initial }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(progress)) }, [progress])
  const finish = (id: number, score: number) => setProgress(p => {
    const completed = p.completed.includes(id) ? p.completed : [...p.completed, id]
    const best = { ...p.best, [id]: Math.max(p.best[id] || 0, score) }
    const xp = p.xp + (p.completed.includes(id) ? 5 : Math.max(10, score))
    const badges = [...new Set([...p.badges, ...(completed.length >= 1 ? ['Langkah Pertama'] : []), ...(completed.length >= 3 ? ['Penjelajah Nahwu'] : []), ...(completed.length >= 10 ? ['Master I’rab'] : [])])]
    return { xp, completed, best, badges }
  })
  const reset = () => setProgress(initial)
  return { progress, finish, reset }
}

function Arabic({ children, className = '' }: { children: string; className?: string }) {
  return <span dir="rtl" lang="ar" className={`arabic ${className}`}>{children}</span>
}

function App() {
  const [progress, setProgress] = useProgress()
  const [mobileOpen, setMobileOpen] = useState(false)
  const nav = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/materi', label: 'Materi Nahwu', icon: BookOpen },
    { to: '/laboratorium', label: 'Laboratorium I’rab', icon: Brain },
    { to: '/latihan', label: 'Level Tantangan', icon: Target },
    { to: '/game', label: 'Game Edukatif', icon: Gamepad2 },
    { to: '/progres', label: 'Progres Belajar', icon: ChartNoAxesColumnIncreasing },
  ]
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark">إ</div><div><b>IRAB MASTER</b><small>مختبر الإعراب</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="side-label">MENU UTAMA</div>
      <nav>{nav.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><item.icon size={18}/><span>{item.label}</span>{item.to === '/latihan' && <span className="nav-count">10</span>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="mini-card"><div className="mini-icon"><Sparkles size={17}/></div><b>Terus berlatih!</b><p>Satu kaidah yang dipahami hari ini menjadi bekal analisis esok hari.</p></div><div className="side-foot">Belajar • Berlatih • Menguasai</div></div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={() => setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="menu-toggle" onClick={() => setMobileOpen(true)}><Menu/></button><div className="breadcrumb">Ruang Belajar <ChevronRight size={14}/> <span>IRAB MASTER</span></div><div className="top-actions"><div className="xp-pill"><Sparkles size={15}/> {progress.progress.xp} XP</div><div className="avatar">ط</div></div></header>
      <div className="page-wrap"><Routes>
        <Route path="/" element={<HomePage progress={progress.progress} />}/>
        <Route path="/materi" element={<Materials/>}/>
        <Route path="/laboratorium" element={<Lab/>}/>
        <Route path="/latihan" element={<Levels progress={progress.progress}/>}/>
        <Route path="/latihan/:id" element={<ExercisePage progress={progress.progress} finish={progress.finish}/>}/>
        <Route path="/game" element={<Games finish={progress.finish}/>}/>
        <Route path="/progres" element={<ProgressPage progress={progress.progress} reset={progress.reset}/>}/>
        <Route path="*" element={<HomePage progress={progress.progress}/>}/>
      </Routes></div>
      <footer>© 2026 IRAB MASTER <span>Platform belajar Nahwu dan I’rab interaktif</span></footer>
    </main>
  </div>
}

function PageTitle({eyebrow, title, desc}: {eyebrow: string; title: string; desc: string}) {
  return <div className="page-title"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{desc}</p></div>
}
function HomePage({progress}: {progress: Progress}) {
  const done = progress.completed.length
  return <div className="page-content">
    <section className="hero">
      <div className="hero-copy"><div className="hero-tag"><Sparkles size={14}/> RUANG BELAJAR NAHWU INTERAKTIF</div><h1>Pahami struktur.<br/><em>Kuasai I’rab.</em></h1><p>Jelajahi kaidah Nahwu, bedah kalimat Arab, dan asah kemampuan analisis I’rab melalui tantangan yang bertahap.</p><div className="hero-buttons"><NavLink to="/latihan" className="btn btn-gold"><Play size={16} fill="currentColor"/> Mulai Tantangan</NavLink><NavLink to="/materi" className="btn btn-outline">Jelajahi Materi <ChevronRight size={16}/></NavLink></div><div className="hero-note"><span><Check size={14}/> Tanpa login</span><span><Check size={14}/> Progres tersimpan di perangkat</span></div></div>
      <div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="arabic-seal"><div className="seal-inner"><span>إِعْرَاب</span><small>مَفَاتِيحُ النَّحْوِ</small></div></div><div className="floating-note note-top"><BookOpen size={15}/> Kaidah Nahwu</div><div className="floating-note note-bottom"><Brain size={15}/> Analisis Mendalam</div></div>
    </section>
    <div className="section-heading"><div><div className="eyebrow">RINGKASAN BELAJAR</div><h2>Perjalanan belajarmu</h2></div><NavLink to="/progres" className="text-link">Lihat progres <ChevronRight size={15}/></NavLink></div>
    <div className="stats-grid">
      <Stat icon={<Trophy/>} label="Total XP" value={String(progress.xp)} tone="gold"/>
      <Stat icon={<Target/>} label="Level selesai" value={`${done}/10`} tone="green"/>
      <Stat icon={<Crown/>} label="Pencapaian" value={String(progress.badges.length)} tone="purple"/>
      <Stat icon={<BookOpen/>} label="Materi tersedia" value={String(lessons.length)} tone="blue"/>
    </div>
    <div className="home-grid"><section className="panel journey-panel"><div className="panel-heading"><div><h3>Peta perjalanan I’rab</h3><p>Sepuluh tahap untuk menguasai analisis kalimat.</p></div><span className="tiny-tag">10 LEVEL</span></div><div className="level-preview">{levels.slice(0,5).map((l,i)=><div className="level-row" key={l[0]}><div className={`level-dot ${progress.completed.includes(i+1) ? 'done' : ''}`}>{progress.completed.includes(i+1) ? <Check size={15}/> : String(i+1).padStart(2,'0')}</div><div className="level-info"><b>{l[0]}</b><small>{l[1]}</small></div><span className="level-status">{progress.completed.includes(i+1) ? 'Selesai' : i===0 ? 'Mulai' : 'Terkunci bertahap'}</span></div>)}</div><NavLink className="btn btn-soft full-btn" to="/latihan">Lihat semua level <ChevronRight size={16}/></NavLink></section>
      <section className="panel continue-panel"><div className="continue-icon"><GraduationCap size={24}/></div><div className="eyebrow">REKOMENDASI BELAJAR</div><h3>Bangun fondasi I’rab yang kuat</h3><p>Mulailah dengan mengenali isim, fi’il, huruf, serta tanda-tanda i’rab sebelum membedah kalimat kompleks.</p><NavLink to="/materi" className="btn btn-primary full-btn">Buka materi dasar <ArrowRightIcon/></NavLink><div className="quote-arabic"><Arabic>مَنْ جَدَّ وَجَدَ</Arabic><small>Barang siapa bersungguh-sungguh, ia akan berhasil.</small></div></section></div>
    <div className="section-heading"><div><div className="eyebrow">MULAI DARI SINI</div><h2>Jelajahi ruang belajar</h2></div></div>
    <div className="feature-grid">{[{icon:<BookOpen/>,title:'Materi Nahwu',desc:'Pelajari konsep dan kaidah secara bertahap.',to:'/materi',color:'green'},{icon:<Brain/>,title:'Laboratorium I’rab',desc:'Amati analisis kata dan alasan gramatikalnya.',to:'/laboratorium',color:'purple'},{icon:<Gamepad2/>,title:'Game Edukatif',desc:'Uji pemahaman lewat permainan singkat.',to:'/game',color:'gold'}].map(f=><NavLink to={f.to} className="feature-card" key={f.title}><div className={`feature-icon ${f.color}`}>{f.icon}</div><h3>{f.title}</h3><p>{f.desc}</p><span>Jelajahi <ChevronRight size={14}/></span></NavLink>)}</div>
  </div>
}
function ArrowRightIcon(){return <ChevronRight size={16}/>}
function Stat({icon,label,value,tone}:{icon:React.ReactNode;label:string;value:string;tone:string}){return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><small>{label}</small><b>{value}</b></div></div>}

function Materials(){
  const [search,setSearch]=useState('')
  const [active,setActive]=useState<number|null>(null)
  const filtered=lessons.filter(l=>(l.title+' '+l.body).toLowerCase().includes(search.toLowerCase()))
  return <div className="page-content"><PageTitle eyebrow="PERPUSTAKAAN ILMU" title="Materi Nahwu" desc="Pelajari konsep Nahwu dari fondasi dasar hingga kaidah lanjutan. Setiap materi dilengkapi ringkasan, pokok kaidah, dan contoh."/>
    <div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Cari materi atau istilah..." value={search} onChange={e=>setSearch(e.target.value)}/></div><span className="result-count">{filtered.length} materi</span></div>
    <div className="lesson-list">{filtered.map((l,i)=><article className={`lesson-card ${active===i?'expanded':''}`} key={l.title}><button className="lesson-head" onClick={()=>setActive(active===i?null:i)}><div className="lesson-number">{String(i+1).padStart(2,'0')}</div><div className="lesson-main"><div className="lesson-meta"><span>{l.category}</span><span>•</span><span>Materi inti</span></div><h3>{l.title}</h3><p>{l.body.slice(0,115)}...</p></div><div className="expand-icon">{active===i?<X size={17}/>:<ChevronDownIcon/>}</div></button>{active===i&&<div className="lesson-detail"><p>{l.body}</p><h4>Pokok pembahasan</h4><ul>{l.points.map(p=><li key={p}>{p}</li>)}</ul><div className="example-box"><small>CONTOH I’RAB</small><Arabic>{l.example.split(' — ')[0]}</Arabic><p>{l.example.split(' — ')[1]}</p></div></div>}</article>)}</div>
    <div className="notice"><Lightbulb size={19}/><p><b>Tips belajar:</b> Pahami fungsi suatu unsur dalam kalimat, bukan hanya menghafal tanda akhirnya. Hubungkan setiap kaidah dengan contoh pemakaian.</p></div>
  </div>
}
function ChevronDownIcon(){return <ChevronRight size={18}/>}

function Lab(){
  const ex=exercises[0]
  const [selected,setSelected]=useState(0)
  return <div className="page-content"><PageTitle eyebrow="RUANG ANALISIS" title="Laboratorium I’rab" desc="Amati satu kalimat secara utuh, pilih setiap kata, lalu pelajari kedudukan dan alasan i’rabnya."/>
    <div className="lab-layout"><section className="panel lab-main"><div className="panel-heading"><div><h3>Bedah struktur kalimat</h3><p>Contoh analisis terpandu • Level {ex.level}</p></div><span className="tiny-tag">CONTOH</span></div><div className="sentence-board"><div className="sentence-label">KALIMAT ARAB</div><div className="sentence-arabic"><Arabic>{ex.sentence}</Arabic></div><p>{ex.translation}</p></div><div className="word-selector">{ex.words.map((w,i)=><button key={w.word+i} className={`word-chip ${selected===i?'selected':''}`} onClick={()=>setSelected(i)}><Arabic>{w.word}</Arabic><small>{w.status}</small></button>)}</div><div className="analysis-card"><div className="analysis-top"><div><small>ANALISIS KATA TERPILIH</small><h2><Arabic>{ex.words[selected].word}</Arabic></h2></div><span className="status-pill">{ex.words[selected].status}</span></div><div className="analysis-grid"><Info label="Kedudukan Nahwu" value={ex.words[selected].role}/><Info label="Tanda I’rab" value={ex.words[selected].sign}/><Info label="Alasan / Amil" value={ex.words[selected].reason}/><Info label="Hubungan dalam kalimat" value={ex.words[selected].relation}/></div><div className="analysis-nav"><button className="btn btn-soft" disabled={selected===0} onClick={()=>setSelected(s=>s-1)}><ChevronLeft size={15}/> Sebelumnya</button><span>{selected+1} / {ex.words.length}</span><button className="btn btn-soft" disabled={selected===ex.words.length-1} onClick={()=>setSelected(s=>s+1)}>Berikutnya <ChevronRight size={15}/></button></div></div></section>
    <aside className="lab-aside panel"><div className="aside-symbol"><Brain size={23}/></div><h3>Bagaimana membaca analisis?</h3><p>Setiap kata dianalisis melalui beberapa lapisan yang saling berkaitan.</p>{['Jenis kata','Kedudukan nahwu','Hukum dan tanda i’rab','Amil yang memengaruhi','Relasi dengan unsur lain','Alasan berdasarkan kaidah'].map((x,i)=><div className="check-line" key={x}><span>{i+1}</span>{x}</div>)}<div className="aside-tip"><Lightbulb size={16}/> Perhatikan amil dan hubungan antarkata agar tidak keliru menentukan i’rab.</div></aside></div>
  </div>
}
function Info({label,value}:{label:string;value:string}){return <div className="info-cell"><small>{label}</small><p>{value}</p></div>}

function Levels({progress}:{progress:Progress}){
  const navigate=useNavigate()
  return <div className="page-content"><PageTitle eyebrow="JALUR TANTANGAN" title="Level Tantangan" desc="Tingkatkan kemampuan secara bertahap. Setiap level memperkenalkan struktur baru dan menuntut analisis yang lebih mendalam."/>
    <div className="level-summary"><div><b>{progress.completed.length} dari 10 level</b><p>Level terselesaikan</p></div><div className="progress-track"><span style={{width:`${progress.completed.length*10}%`}}/></div><b>{progress.completed.length*10}%</b></div>
    <div className="levels-grid">{levels.map((l,i)=>{const num=i+1;const ex=exercises.find(e=>e.level===num);const unlocked=num===1||progress.completed.includes(num-1)||progress.completed.includes(num);return <div className={`level-card ${!unlocked?'locked':''}`} key={l[0]}><div className="level-card-top"><div className={`level-big ${progress.completed.includes(num)?'passed':''}`}>{progress.completed.includes(num)?<Check/>:String(num).padStart(2,'0')}</div><span className="difficulty">{l[2]}</span></div><h3>{l[0]}</h3><p>{l[1]}</p><div className="level-card-bottom"><span>{progress.completed.includes(num)?'✓ Selesai':unlocked?'Siap dimulai':'Selesaikan level sebelumnya'}</span><button disabled={!unlocked} onClick={()=>navigate(`/latihan/${ex?.id || num}`)}>{unlocked?'Mulai':'Terkunci'} <ChevronRight size={15}/></button></div></div>})}</div>
    <div className="notice"><CircleHelp size={19}/><p>Starter project menyediakan beberapa latihan demonstrasi. Level lainnya sudah disiapkan sebagai jalur pengembangan dan perlu diisi dengan bank soal serta pembahasan yang telah diverifikasi.</p></div>
  </div>
}
function ExercisePage({progress,finish}:{progress:Progress;finish:(id:number,score:number)=>void}){
  const navigate=useNavigate()
  const {id}=useParamsSafe()
  const ex=exercises.find(e=>e.id===Number(id)) || exercises[0]
  const [answers,setAnswers]=useState<Record<number,string>>({})
  const [submitted,setSubmitted]=useState(false)
  const [showKey,setShowKey]=useState(false)
  const options=['Marfu’','Manshub','Majrur','Majzum','Mabni']
  const score=useMemo(()=>Math.round(ex.words.reduce((n,w,i)=>n+(answers[i]===w.status?1:0),0)/ex.words.length*100),[answers,ex])
  const submit=()=>{setSubmitted(true);finish(ex.level,score)}
  return <div className="page-content"><button className="back-link" onClick={()=>navigate('/latihan')}><ChevronLeft size={16}/> Kembali ke level</button><PageTitle eyebrow={`LEVEL ${ex.level} • LATIHAN I’RAB`} title={ex.title} desc="Tentukan status i’rab setiap kata. Setelah menjawab, periksa hasil dan pelajari alasan gramatikalnya."/>
    <div className="exercise-layout"><section className="panel exercise-main"><div className="exercise-progress"><span>ANALISIS KATA</span><b>{Object.keys(answers).length}/{ex.words.length} terjawab</b></div><div className="sentence-board"><div className="sentence-label">KALIMAT</div><div className="sentence-arabic"><Arabic>{ex.sentence}</Arabic></div><p>{ex.translation}</p></div><div className="question-list">{ex.words.map((w,i)=><div className="question-row" key={w.word+i}><div className="question-word"><span>{i+1}</span><Arabic>{w.word}</Arabic></div><select disabled={submitted} value={answers[i]||''} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))}><option value="">Pilih hukum i’rab...</option>{options.map(o=><option key={o}>{o}</option>)}</select>{submitted&&<span className={answers[i]===w.status?'correct-mark':'wrong-mark'}>{answers[i]===w.status?'Benar':`Jawaban: ${w.status}`}</span>}</div>)}</div>{!submitted?<button className="btn btn-primary full-btn" disabled={Object.keys(answers).length!==ex.words.length} onClick={submit}>Periksa Jawaban <Check size={17}/></button>:<div className="result-box"><div className="result-score">{score}<small>/100</small></div><div><b>{score>=80?'Bagus! Pemahamanmu semakin kuat.':score>=50?'Terus berlatih!':'Jangan menyerah, pelajari pembahasannya.'}</b><p>Nilai latihan ini telah dicatat pada progres lokal perangkatmu.</p></div><button className="btn btn-soft" onClick={()=>setShowKey(!showKey)}>{showKey?'Tutup':'Lihat'} pembahasan</button><button className="btn btn-outline-dark" onClick={()=>{setAnswers({});setSubmitted(false);setShowKey(false)}}><RotateCcw size={15}/> Ulangi</button></div>}{showKey&&<div className="answer-key"><h3>Kunci jawaban dan sebab-akibat</h3>{ex.words.map((w,i)=><div className="answer-item" key={w.word+i}><h4><Arabic>{w.word}</Arabic> <span>{w.status}</span></h4><p><b>Kedudukan:</b> {w.role}</p><p><b>Tanda:</b> {w.sign}</p><p><b>Alasan:</b> {w.reason}</p><p><b>Relasi:</b> {w.relation}</p></div>)}</div>}</section><aside className="panel exercise-aside"><div className="aside-symbol"><NotebookPen/></div><h3>Petunjuk pengerjaan</h3><ol><li>Baca kalimat secara utuh.</li><li>Identifikasi jenis kata dan amil.</li><li>Tentukan kedudukan serta hukum i’rab.</li><li>Periksa tanda i’rab yang sesuai.</li><li>Evaluasi hubungan antarkata.</li></ol><div className="aside-tip"><Lightbulb size={16}/> Fokus pada sebab suatu kata menjadi marfu’, manshub, majrur, atau majzum.</div></aside></div>
  </div>
}
function useParamsSafe(){return {id:window.location.pathname.split('/').pop() || '1'}}

function Games({finish}:{finish:(id:number,score:number)=>void}){
  const [mode,setMode]=useState<'guess'|'order'|'detective'|'timer'>('guess')
  const [choice,setChoice]=useState('')
  const [checked,setChecked]=useState(false)
  const [order,setOrder]=useState<string[]>([])
  const [seconds,setSeconds]=useState(30)
  const [started,setStarted]=useState(false)
  const question={word:'الطَّالِبُ',sentence:'جَاءَ الطَّالِبُ إِلَى المَدْرَسَةِ',answer:'Marfu’'}
  const reset=()=>{setChoice('');setChecked(false);setOrder([]);setSeconds(30);setStarted(false)}
  useEffect(()=>{if(!started||seconds<=0)return;const t=setTimeout(()=>setSeconds(s=>s-1),1000);return()=>clearTimeout(t)},[started,seconds])
  const modes=[['guess','Tebak Kedudukan'],['order','Susun Kalimat'],['detective','Detektif I’rab'],['timer','Tantangan Waktu']] as const
  return <div className="page-content"><PageTitle eyebrow="BELAJAR SAMBIL BERMAIN" title="Game Edukatif" desc="Uji ketelitian dan pemahaman kaidah melalui permainan singkat. Kumpulkan pengalaman dari setiap tantangan."/>
    <div className="game-tabs">{modes.map(([id,label])=><button className={mode===id?'active':''} key={id} onClick={()=>{setMode(id);reset()}}>{label}</button>)}</div>
    <div className="game-stage panel"><div className="game-stage-head"><div className="game-icon"><Gamepad2 size={22}/></div><div><div className="eyebrow">MINI GAME</div><h2>{modes.find(m=>m[0]===mode)?.[1]}</h2></div><span className="tiny-tag">LATIHAN</span></div>
      {mode==='guess'&&<div className="game-content"><p className="game-instruction">Tentukan kedudukan kata yang ditandai dalam kalimat berikut.</p><div className="sentence-board"><div className="sentence-arabic"><Arabic>{question.sentence}</Arabic></div></div><div className="target-word"><small>KATA YANG DITANYAKAN</small><Arabic>{question.word}</Arabic></div><div className="choice-grid">{['Marfu’','Manshub','Majrur','Majzum'].map(o=><button className={choice===o?'chosen':''} onClick={()=>{setChoice(o);setChecked(false)}} key={o}>{o}</button>)}</div><button className="btn btn-primary" disabled={!choice} onClick={()=>setChecked(true)}>Periksa pilihan</button>{checked&&<div className={`game-feedback ${choice===question.answer?'good':'bad'}`}>{choice===question.answer?'Tepat! الطَّالِبُ adalah fa’il yang marfu’ dengan dhammah.':'Belum tepat. الطَّالِبُ adalah fa’il dari جَاءَ, sehingga hukumnya marfu’.'}</div>}</div>}
      {mode==='order'&&<div className="game-content"><p className="game-instruction">Susun kata berikut menjadi kalimat yang benar.</p><div className="target-word"><small>KATA TERSEDIA — KLIK SESUAI URUTAN</small><div className="word-bank">{['الطَّالِبُ','الدَّرْسَ','قَرَأَ'].filter(w=>!order.includes(w)).map(w=><button onClick={()=>setOrder(o=>[...o,w])} key={w}><Arabic>{w}</Arabic></button>)}</div></div><div className="order-result"><small>HASIL SUSUNAN</small><Arabic>{order.join(' ')||'—'}</Arabic></div><div className="button-row"><button className="btn btn-soft" onClick={()=>setOrder([])}>Ulangi</button><button className="btn btn-primary" onClick={()=>setChecked(true)}>Periksa susunan</button></div>{checked&&<div className={`game-feedback ${order.join(' ')==='قَرَأَ الطَّالِبُ الدَّرْسَ'?'good':'bad'}`}>{order.join(' ')==='قَرَأَ الطَّالِبُ الدَّرْسَ'?'Benar! Fi’il, fa’il, lalu maf’ul bih.':'Susunan target: قَرَأَ الطَّالِبُ الدَّرْسَ'}</div>}</div>}
      {mode==='detective'&&<div className="game-content"><p className="game-instruction">Temukan kesalahan i’rab pada kalimat berikut.</p><div className="sentence-board"><div className="sentence-arabic"><Arabic>إِنَّ الطَّالِبُ مُجْتَهِدٌ</Arabic></div></div><div className="target-word"><small>APA KESALAHANNYA?</small><p>Perhatikan isim setelah إِنَّ.</p></div><div className="choice-grid one"><button className={choice==='a'?'chosen':''} onClick={()=>{setChoice('a');setChecked(false)}}>الطَّالِبُ seharusnya manshub</button><button className={choice==='b'?'chosen':''} onClick={()=>{setChoice('b');setChecked(false)}}>مُجْتَهِدٌ seharusnya majrur</button></div><button className="btn btn-primary" disabled={!choice} onClick={()=>setChecked(true)}>Ungkap jawaban</button>{checked&&<div className="game-feedback good">Benar: إِنَّ menashabkan isimnya. Bentuk yang tepat adalah إِنَّ الطَّالِبَ مُجْتَهِدٌ.</div>}</div>}
      {mode==='timer'&&<div className="game-content timer-game"><div className="timer-number">{seconds}<small>detik</small></div><p className="game-instruction">{seconds===0?'Waktu habis! Tekan mulai untuk mengulang.':'Jawab secepat mungkin: apa i’rab الْكِتَابَ dalam قَرَأَ الطَّالِبُ الْكِتَابَ؟'}</p><div className="choice-grid">{['Fa’il','Maf’ul bih','Mubtada’','Khabar'].map(o=><button className={choice===o?'chosen':''} onClick={()=>setChoice(o)} key={o}>{o}</button>)}</div><button className="btn btn-primary" onClick={()=>{if(!started){setStarted(true);setSeconds(30)}else if(choice==='Maf’ul bih'){setChecked(true);setStarted(false)}else{setChoice('');setChecked(false)}}}>{started?'Kirim jawaban':'Mulai tantangan'}</button>{checked&&<div className="game-feedback good">Tepat! الْكِتَابَ adalah maf’ul bih manshub.</div>}</div>}
    </div><div className="game-footnote"><Sparkles size={17}/><p>Game ini merupakan latihan demonstrasi. Bank tantangan dapat diperluas dengan variasi struktur dan tingkat kesulitan.</p></div>
  </div>
}

function ProgressPage({progress,reset}:{progress:Progress;reset:()=>void}){
  const [confirm,setConfirm]=useState(false)
  return <div className="page-content"><PageTitle eyebrow="CATATAN PERJALANAN" title="Progres Belajar" desc="Pantau perkembangan, pencapaian, dan hasil tantanganmu. Data tersimpan secara lokal pada browser ini."/>
    <div className="stats-grid"><Stat icon={<Sparkles/>} label="Total XP" value={String(progress.xp)} tone="gold"/><Stat icon={<Target/>} label="Level selesai" value={`${progress.completed.length}/10`} tone="green"/><Stat icon={<Trophy/>} label="Badge diperoleh" value={String(progress.badges.length)} tone="purple"/><Stat icon={<ChartNoAxesColumnIncreasing/>} label="Latihan tercatat" value={String(Object.keys(progress.best).length)} tone="blue"/></div>
    <div className="home-grid"><section className="panel"><div className="panel-heading"><div><h3>Perjalanan level</h3><p>Riwayat penyelesaian tantangan.</p></div></div>{levels.map((l,i)=><div className="progress-level" key={l[0]}><div className={`level-dot ${progress.completed.includes(i+1)?'done':''}`}>{progress.completed.includes(i+1)?<Check size={14}/>:i+1}</div><div className="level-info"><b>{l[0]}</b><small>{l[1]}</small></div><span className="level-status">{progress.completed.includes(i+1)?`Nilai terbaik ${progress.best[i+1]??0}`:'Belum selesai'}</span></div>)}</section><section className="panel achievement-panel"><div className="continue-icon"><Trophy size={24}/></div><h3>Lencana pencapaian</h3>{['Langkah Pertama','Penjelajah Nahwu','Master I’rab'].map((b,i)=><div className={`badge-row ${progress.badges.includes(b)?'earned':''}`} key={b}><div className="badge-medal">{i===0?'✦':i===1?'◆':'★'}</div><div><b>{b}</b><small>{['Selesaikan latihan pertama','Selesaikan tiga latihan','Selesaikan sepuluh level'][i]}</small></div><span>{progress.badges.includes(b)?'Didapat':'Belum'}</span></div>)}<div className="reset-area"><button className="btn btn-outline-dark" onClick={()=>setConfirm(true)}><RotateCcw size={15}/> Reset progres</button>{confirm&&<div className="confirm-box"><p>Hapus semua skor dan progres lokal?</p><button onClick={()=>{reset();setConfirm(false)}}>Ya, reset</button><button onClick={()=>setConfirm(false)}>Batal</button></div>}</div></section></div>
    <div className="notice"><Lightbulb size={19}/><p>Progres disimpan menggunakan LocalStorage. Data tidak tersinkron ke perangkat lain dan dapat hilang jika data situs pada browser dihapus.</p></div>
  </div>
}

export default App
