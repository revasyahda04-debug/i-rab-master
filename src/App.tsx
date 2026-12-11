import { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Brain, ChartNoAxesColumnIncreasing, Check, ChevronLeft, ChevronRight, CircleHelp, Compass, Crown, Gamepad2, GraduationCap, Home, Lightbulb, Menu, NotebookPen, Play, Search, Sparkles, Target, Trophy, X, RotateCcw } from 'lucide-react'
import { exercises, lessons, levels } from './data'
import { gameBanks, gameLabels } from './gameData'
import type { GameMode } from './gameData'
import type { Exercise } from './types'

type Progress = { xp: number; completed: number[]; best: Record<number, number>; badges: string[]; gamesPlayed: number; gameBest: Record<string, number> }
const KEY = 'irab-master-progress-v1'
const initial: Progress = { xp: 0, completed: [], best: {}, badges: [], gamesPlayed: 0, gameBest: {} }

function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    try { const saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; return { ...initial, ...saved, gameBest: { ...initial.gameBest, ...(saved.gameBest || {}) } } } catch { return initial }
  })
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(progress)) }, [progress])
  const finish = (id: number, score: number) => setProgress(p => {
    const completed = p.completed.includes(id) ? p.completed : [...p.completed, id]
    const best = { ...p.best, [id]: Math.max(p.best[id] || 0, score) }
    const xp = p.xp + (p.completed.includes(id) ? 5 : Math.max(10, score))
    const badges = [...new Set([...p.badges, ...(completed.length >= 1 ? ['Langkah Pertama'] : []), ...(completed.length >= 3 ? ['Penjelajah Nahwu'] : []), ...(completed.length >= 10 ? ['Master I’rab'] : [])])]
    return { ...p, xp, completed, best, badges }
  })
  const finishGame = (id: string, score: number) => setProgress(p => ({
    ...p,
    xp: p.xp + Math.max(5, Math.round(score / 5)),
    gamesPlayed: (p.gamesPlayed || 0) + 1,
    gameBest: { ...(p.gameBest || {}), [id]: Math.max(p.gameBest?.[id] || 0, score) },
  }))
  const reset = () => setProgress(initial)
  return { progress, finish, finishGame, reset }
}

function Arabic({ children, className = '' }: { children: string; className?: string }) {
  return <span dir="rtl" lang="ar" className={`arabic ${className}`}>{children}</span>
}

function App() {
  const progress = useProgress()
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
        <Route path="/game" element={<Games finish={progress.finishGame}/>}/>
        <Route path="/progres" element={<ProgressPage progress={progress.progress} reset={progress.reset}/>}/>
        <Route path="/statistik" element={<ProgressPage progress={progress.progress} reset={progress.reset}/>}/>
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
  const filtered=lessons.filter(l=>(l.title+' '+l.body+' '+l.explanation+' '+l.points.join(' ')+' '+l.rules.join(' ')).toLowerCase().includes(search.toLowerCase()))
  return <div className="page-content"><PageTitle eyebrow="PERPUSTAKAAN ILMU" title="Materi Nahwu" desc="Pelajari konsep Nahwu dari fondasi dasar hingga kaidah lanjutan. Setiap topik dilengkapi uraian, kaidah inti, langkah analisis, kesalahan umum, dan contoh."/>
    <div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Cari materi atau istilah..." value={search} onChange={e=>setSearch(e.target.value)}/></div><span className="result-count">{filtered.length} materi</span></div>
    <div className="lesson-list">{filtered.map((l,i)=><article className={`lesson-card ${active===i?'expanded':''}`} key={l.title}>
      <button className="lesson-head" onClick={()=>setActive(active===i?null:i)}>
        <div className="lesson-number">{String(i+1).padStart(2,'0')}</div>
        <div className="lesson-main"><div className="lesson-meta"><span>{l.category}</span><span>•</span><span>Materi pembelajaran</span></div><h3>{l.title}</h3><p>{l.body.slice(0,145)}...</p></div>
        <div className="expand-icon">{active===i?<X size={17}/>:<ChevronDownIcon/>}</div>
      </button>
      {active===i&&<div className="lesson-detail">
        <h4>Penjelasan materi</h4><p>{l.explanation}</p>
        <h4>Pokok pembahasan</h4><ul>{l.points.map(p=><li key={p}>{p}</li>)}</ul>
        <h4>Kaidah penting</h4><ul>{l.rules.map(p=><li key={p}>{p}</li>)}</ul>
        <h4>Langkah menganalisis</h4><ol>{l.steps.map(p=><li key={p}>{p}</li>)}</ol>
        <h4>Kesalahan yang perlu dihindari</h4><ul>{l.mistakes.map(p=><li key={p}>{p}</li>)}</ul>
        <div className="example-box"><small>CONTOH I’RAB</small><Arabic>{l.example.split(' — ')[0]}</Arabic><p>{l.example.split(' — ')[1]}</p></div>
      </div>}
    </article>)}</div>
    <div className="notice"><Lightbulb size={19}/><p><b>Tips belajar:</b> Pahami fungsi suatu unsur dalam kalimat, bukan hanya menghafal tanda akhirnya. Hubungkan setiap kaidah dengan contoh pemakaian. Materi lanjutan sebaiknya dipelajari setelah memahami jenis kata dan tanda i’rab dasar.</p></div>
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

function Games({finish}:{finish:(id:string,score:number)=>void}){
  const [mode,setMode]=useState<GameMode>('guess')
  const [index,setIndex]=useState(0)
  const [selected,setSelected]=useState<number|null>(null)
  const [order,setOrder]=useState<string[]>([])
  const [checked,setChecked]=useState(false)
  const [lastCorrect,setLastCorrect]=useState(false)
  const [score,setScore]=useState(0)
  const [seconds,setSeconds]=useState(90)
  const [started,setStarted]=useState(true)
  const [finished,setFinished]=useState(false)
  const finishGuard=useRef(false)
  const current=gameBanks[mode][index]
  const isOrder=mode==='order'
  const correctAnswer=current.answerIndex ?? -1

  const completeGame=()=>{
    if(finishGuard.current)return
    finishGuard.current=true
    setFinished(true)
    finish(mode,score*10)
  }
  const resetGame=(nextMode:GameMode=mode)=>{
    finishGuard.current=false
    setMode(nextMode)
    setIndex(0)
    setSelected(null)
    setOrder([])
    setChecked(false)
    setLastCorrect(false)
    setScore(0)
    setSeconds(90)
    setStarted(nextMode!=='timer')
    setFinished(false)
  }
  const checkAnswer=()=>{
    if(checked || (mode==='timer'&&!started))return
    const correct=isOrder
      ? order.join(' ')===(current.answerWords||[]).join(' ')
      : selected===correctAnswer
    setLastCorrect(correct)
    setChecked(true)
    if(correct)setScore(s=>s+1)
  }
  const nextQuestion=()=>{
    if(index===gameBanks[mode].length-1){completeGame();return}
    setIndex(i=>i+1)
    setSelected(null)
    setOrder([])
    setChecked(false)
    setLastCorrect(false)
  }

  useEffect(()=>{
    if(mode!=='timer'||!started||finished||seconds<=0)return
    const timer=window.setTimeout(()=>setSeconds(s=>Math.max(0,s-1)),1000)
    return ()=>window.clearTimeout(timer)
  },[mode,started,finished,seconds])

  useEffect(()=>{
    if(mode==='timer'&&started&&seconds===0&&!finished)completeGame()
  },[mode,started,seconds,finished,score])

  const modes:GameMode[]=['guess','order','detective','timer']
  const xpEarned=Math.max(5,score*2)
  const answerText=isOrder?(current.answerWords||[]).join(' '):(current.options||[])[correctAnswer]

  return <div className="page-content"><PageTitle eyebrow="BELAJAR SAMBIL BERMAIN" title="Game Edukatif" desc="Setiap permainan berisi 10 soal. Jawab satu per satu, baca pembahasannya, dan kumpulkan XP untuk meningkatkan progres belajar."/>
    <div className="game-tabs">{modes.map(id=><button className={mode===id?'active':''} key={id} onClick={()=>resetGame(id)}>{gameLabels[id]}</button>)}</div>
    <div className="game-stage panel">
      <div className="game-stage-head"><div className="game-icon"><Gamepad2 size={22}/></div><div><div className="eyebrow">BANK SOAL • 10 PERTANYAAN</div><h2>{gameLabels[mode]}</h2></div><span className="tiny-tag">{mode==='timer'?'90 DETIK':'10 SOAL'}</span></div>
      {!finished?<div className="game-content game-quiz">
        <div className="game-quiz-meta"><span>SOAL {index+1} DARI 10</span><b>Skor sementara: {score}/10</b></div>
        <div className="game-progress-track"><span style={{width:`${((index+(checked?1:0))/10)*100}%`}}/></div>
        {mode==='timer'&&<div className={`game-clock ${seconds<=15?'urgent':''}`}><span>{seconds}</span> detik tersisa</div>}
        {mode==='timer'&&!started&&<div className="timer-start-note"><p>Siapkan dirimu. Tantangan ini berisi 10 soal dengan batas waktu 90 detik.</p><button className="btn btn-primary" onClick={()=>setStarted(true)}>Mulai tantangan <Play size={15}/></button></div>}
        {current.sentence&&<div className="sentence-board"><div className="sentence-label">{mode==='detective'?'KALIMAT YANG PERLU DIPERIKSA':'PERHATIKAN KALIMAT'}</div><div className="sentence-arabic"><Arabic>{current.sentence}</Arabic></div>{current.translation&&<p>{current.translation}</p>}</div>}
        {current.target&&<div className="target-word"><small>KATA YANG DITANYAKAN</small><Arabic>{current.target}</Arabic></div>}
        <p className="game-instruction">{current.prompt}</p>
        {isOrder?<div className="order-game-area">
          <div className="target-word"><small>PILIH KATA SESUAI URUTAN KALIMAT</small><div className="word-bank">{(current.words||[]).filter(w=>!order.includes(w)).map(w=><button disabled={checked||!started} onClick={()=>setOrder(o=>[...o,w])} key={w}><Arabic>{w}</Arabic></button>)}</div></div>
          <div className="order-result"><small>URUTAN PILIHANMU</small><Arabic>{order.join(' ')||'—'}</Arabic></div>
          <button className="btn btn-soft" disabled={checked||order.length===0} onClick={()=>setOrder([])}>Kosongkan susunan</button>
        </div>:<div className={`choice-grid ${mode==='detective'?'one':''}`}>
          {(current.options||[]).map((option,i)=><button disabled={checked|| (mode==='timer'&&!started)} className={selected===i?'chosen':''} onClick={()=>setSelected(i)} key={option}>{option}</button>)}
        </div>}
        {!checked?<button className="btn btn-primary" disabled={(isOrder?order.length!==(current.words||[]).length:selected===null)||(mode==='timer'&&!started)} onClick={checkAnswer}>Periksa jawaban <Check size={16}/></button>:<div className={`game-feedback ${lastCorrect?'good':'bad'}`}>
          <b>{lastCorrect?'Tepat! Jawabanmu benar.':'Belum tepat. Pelajari jawaban yang benar berikut.'}</b>
          {mode==='detective'&&current.correctDisplay&&<p className="corrected-arabic"><Arabic>{current.correctDisplay}</Arabic></p>}
          {isOrder&&<p className="corrected-arabic"><Arabic>{answerText}</Arabic></p>}
          {!isOrder&&mode!=='detective'&&<p><b>Jawaban:</b> {answerText}</p>}
          <p>{current.explanation}</p>
        </div>}
        {checked&&<button className="btn btn-primary game-next-btn" onClick={nextQuestion}>{index===9?'Lihat hasil akhir':'Soal berikutnya'} <ChevronRight size={16}/></button>}
      </div>:<div className="game-result">
        <div className="game-result-medal"><Trophy size={34}/></div>
        <div className="eyebrow">PERMAINAN SELESAI</div>
        <h2>{score>=8?'Hebat! Pemahamanmu kuat.':score>=5?'Bagus, terus tingkatkan!':'Terus berlatih, kamu pasti bisa!'}</h2>
        <div className="game-final-score">{score}<small>/10</small></div>
        <p>Kamu menjawab benar {score} dari 10 soal ({score*10}%). {mode==='timer'&&seconds===0?'Waktu 90 detik telah habis.':'Semua pertanyaan telah diselesaikan.'}</p>
        <div className="game-result-stats"><div><b>{xpEarned} XP</b><small>XP diperoleh</small></div><div><b>{score*10}/100</b><small>Nilai permainan</small></div></div>
        <button className="btn btn-primary" onClick={()=>resetGame(mode)}><RotateCcw size={15}/> Main lagi</button>
      </div>}
    </div>
    <div className="game-footnote"><Sparkles size={17}/><p>Setiap game memiliki 10 soal dan pembahasan. Hasil terbaik dan XP disimpan di progres lokal browser yang digunakan.</p></div>
  </div>
}

function ProgressPage({progress,reset}:{progress:Progress;reset:()=>void}){
  const [confirm,setConfirm]=useState(false)
  return <div className="page-content"><PageTitle eyebrow="CATATAN PERJALANAN" title="Progres Belajar" desc="Pantau perkembangan, pencapaian, dan hasil tantanganmu. Data tersimpan secara lokal pada browser ini."/>
    <div className="stats-grid"><Stat icon={<Sparkles/>} label="Total XP" value={String(progress.xp)} tone="gold"/><Stat icon={<Target/>} label="Level selesai" value={`${progress.completed.length}/10`} tone="green"/><Stat icon={<Trophy/>} label="Badge diperoleh" value={String(progress.badges.length)} tone="purple"/><Stat icon={<ChartNoAxesColumnIncreasing/>} label="Latihan tercatat" value={String(Object.keys(progress.best).length)} tone="blue"/></div>
    <div className="home-grid"><section className="panel"><div className="panel-heading"><div><h3>Perjalanan level</h3><p>Riwayat penyelesaian tantangan.</p></div></div>{levels.map((l,i)=><div className="progress-level" key={l[0]}><div className={`level-dot ${progress.completed.includes(i+1)?'done':''}`}>{progress.completed.includes(i+1)?<Check size={14}/>:i+1}</div><div className="level-info"><b>{l[0]}</b><small>{l[1]}</small></div><span className="level-status">{progress.completed.includes(i+1)?`Nilai terbaik ${progress.best[i+1]??0}`:'Belum selesai'}</span></div>)}</section><section className="panel achievement-panel"><div className="continue-icon"><Trophy size={24}/></div><h3>Lencana pencapaian</h3>{['Langkah Pertama','Penjelajah Nahwu','Master I’rab'].map((b,i)=><div className={`badge-row ${progress.badges.includes(b)?'earned':''}`} key={b}><div className="badge-medal">{i===0?'✦':i===1?'◆':'★'}</div><div><b>{b}</b><small>{['Selesaikan latihan pertama','Selesaikan tiga latihan','Selesaikan sepuluh level'][i]}</small></div><span>{progress.badges.includes(b)?'Didapat':'Belum'}</span></div>)}<div className="reset-area"><button className="btn btn-outline-dark" onClick={()=>setConfirm(true)}><RotateCcw size={15}/> Reset progres</button>{confirm&&<div className="confirm-box"><p>Hapus semua skor dan progres lokal?</p><button onClick={()=>{reset();setConfirm(false)}}>Ya, reset</button><button onClick={()=>setConfirm(false)}>Batal</button></div>}</div></section></div>
    <section className="panel game-record-panel"><div className="panel-heading"><div><h3>Rekor game edukatif</h3><p>Nilai terbaik dari setiap permainan yang telah diselesaikan.</p></div><span className="tiny-tag">{progress.gamesPlayed||0} PERMAINAN</span></div><div className="game-record-grid">{(['guess','order','detective','timer'] as GameMode[]).map(id=><div className="game-record-item" key={id}><span>{gameLabels[id]}</span><b>{progress.gameBest?.[id]!==undefined?`${progress.gameBest[id]}/100`:'Belum dimainkan'}</b></div>)}</div></section>
    <div className="notice"><Lightbulb size={19}/><p>Progres disimpan menggunakan LocalStorage. Data tidak tersinkron ke perangkat lain dan dapat hilang jika data situs pada browser dihapus.</p></div>
  </div>
}

export default App
