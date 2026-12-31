import { useState } from "react";
import {
  ArrowRight, BookOpen, Check, CheckCircle2, ChevronRight, Circle,
  ClipboardCheck, Dumbbell, GraduationCap, LockKeyhole, Menu, Play,
  ShieldCheck, Target, Trophy, X
} from "lucide-react";
import { isSupabaseConfigured, supabase } from "./supabase";

type Lesson = { id: number; title: string; detail: string; duration: string; done: boolean };

const initialLessons: Lesson[] = [
  { id: 1, title: "Mengenal Muaythai", detail: "Sejarah, karakteristik, dan etika latihan", duration: "8 menit", done: true },
  { id: 2, title: "Perlengkapan dan keselamatan", detail: "Peralatan dasar serta prinsip latihan aman", duration: "10 menit", done: true },
  { id: 3, title: "Basic stance dan guard", detail: "Posisi tubuh, keseimbangan, dan perlindungan", duration: "12 menit", done: false },
  { id: 4, title: "Basic footwork", detail: "Langkah maju, mundur, dan pergeseran", duration: "11 menit", done: false },
  { id: 5, title: "Jab dan cross", detail: "Mekanika pukulan dasar", duration: "14 menit", done: false },
];

const weeks = [
  { title: "Minggu 1", subtitle: "Pengenalan & fundamental", items: ["Pengenalan Muaythai", "Perlengkapan dan keselamatan", "Basic stance dan guard", "Basic footwork"] },
  { title: "Minggu 2", subtitle: "Basic striking", items: ["Jab dan cross", "Hook dan uppercut", "Teep", "Roundhouse kick"] },
  { title: "Minggu 3", subtitle: "Defense & combinations", items: ["Basic blocking", "Parrying dan evasion", "Kombinasi pukulan", "Kombinasi tangan dan kaki"] },
  { title: "Minggu 4", subtitle: "Integrasi & evaluasi", items: ["Shadowboxing", "Pengenalan clinch", "Rangkaian teknik", "Evaluasi akhir"] },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [lessons, setLessons] = useState(initialLessons);
  const [activeTab, setActiveTab] = useState<"roadmap" | "materi">("roadmap");
  const completed = lessons.filter((lesson) => lesson.done).length;
  const progress = Math.round((completed / lessons.length) * 100);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthMessage("");
    if (!supabase) {
      setAuthMessage("Login belum diaktifkan. Hubungkan project Supabase terlebih dahulu.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthMessage(error ? error.message : "Login berhasil. Halaman akun akan diaktifkan pada tahap berikutnya.");
  }

  function toggleLesson(id: number) {
    setLessons((current) => current.map((lesson) => lesson.id === id ? { ...lesson, done: !lesson.done } : lesson));
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="JCL Academy home">
          <span className="brand-mark">JCL</span>
          <span className="brand-copy"><strong>JCL ACADEMY</strong><small>LEARN · TRAIN · PROGRESS</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#program" onClick={() => setMenuOpen(false)}>Program</a>
          <a href="#roadmap" onClick={() => setMenuOpen(false)}>Kurikulum</a>
          <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
          <button className="button button-outline nav-login" onClick={() => setShowLogin(true)}>Masuk</button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dot" /> PLATFORM PEMBELAJARAN MUAYTHAI</div>
            <h1>Mulai dari dasar.<br /><em>Bangun kemampuan.</em></h1>
            <p>Belajar Muaythai dengan jalur pembelajaran yang terstruktur, materi bertahap, dan target latihan yang jelas.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#program">Jelajahi program <ArrowRight size={17} /></a>
              <a className="button button-quiet" href="#roadmap">Lihat kurikulum</a>
            </div>
            <div className="hero-proof"><ShieldCheck size={17} /> Dirancang untuk pembelajaran pemula yang bertahap</div>
          </div>
          <div className="hero-visual" aria-label="Ilustrasi latihan Muaythai">
            <div className="visual-frame">
              <div className="visual-topline"><span>JCL TRAINING SYSTEM</span><span>01 / 30</span></div>
              <div className="fighter-silhouette"><Dumbbell size={76} strokeWidth={1.1} /></div>
              <div className="visual-caption"><span>FUNDAMENTALS</span><strong>Technique before intensity.</strong></div>
            </div>
            <div className="floating-note"><Target size={19} /><span><strong>Belajar terarah</strong><small>Satu langkah setiap hari</small></span></div>
          </div>
        </section>

        <section className="stats-strip">
          <div><strong>30 hari</strong><span>Rencana belajar</span></div>
          <div><strong>4 tahap</strong><span>Kurikulum bertingkat</span></div>
          <div><strong>Praktik</strong><span>Fokus pada keterampilan</span></div>
        </section>

        <section className="section program-section" id="program">
          <div className="section-heading">
            <div><div className="eyebrow">PROGRAM PILIHAN</div><h2>Bangun fondasi yang benar.</h2></div>
            <span className="section-index">01 — PROGRAM</span>
          </div>
          <article className="program-card">
            <div className="program-art"><div className="program-art-label">JCL / MUAYTHAI</div><div className="program-art-center">30<span>DAYS</span></div><div className="program-art-bottom">FUNDAMENTALS PROGRAM</div></div>
            <div className="program-info">
              <span className="tag">LEVEL PEMULA</span>
              <h3>Muaythai Fundamentals<br />— 30 Days</h3>
              <p>Program pengenalan teknik dan prinsip dasar Muaythai. Cocok untuk pemula yang ingin belajar secara sistematis sebelum meningkatkan intensitas latihan.</p>
              <ul className="feature-list"><li><Check size={16} /> Roadmap belajar 30 hari</li><li><Check size={16} /> Materi teori dan demonstrasi</li><li><Check size={16} /> Checklist latihan mandiri</li><li><Check size={16} /> Evaluasi pemahaman</li></ul>
              <div className="program-bottom"><div><small>PROGRAM PERTAMA</small><strong>Segera hadir</strong></div><button className="button button-dark" onClick={() => setShowLogin(true)}>Mulai belajar <ArrowRight size={16} /></button></div>
            </div>
          </article>
        </section>

        <section className="section roadmap-section" id="roadmap">
          <div className="section-heading">
            <div><div className="eyebrow">JALUR PEMBELAJARAN</div><h2>Belajar selangkah demi selangkah.</h2></div>
            <span className="section-index">02 — ROADMAP</span>
          </div>
          <div className="roadmap-grid">
            {weeks.map((week, index) => <article className="week-card" key={week.title}>
              <div className="week-number">0{index + 1}</div><h3>{week.title}</h3><p>{week.subtitle}</p>
              <ul>{week.items.map((item) => <li key={item}><Circle size={12} />{item}</li>)}</ul>
            </article>)}
          </div>
        </section>

        <section className="section preview-section">
          <div className="preview-copy"><div className="eyebrow">PANTAU PERKEMBANGAN</div><h2>Progres yang bisa kamu lihat.</h2><p>Materi, latihan, dan target pembelajaran disusun dalam satu dashboard agar perjalanan belajarmu lebih terarah.</p></div>
          <div className="dashboard-preview">
            <div className="preview-header"><div><span className="preview-kicker">LEARNING DASHBOARD</span><h3>Perjalanan belajarmu</h3></div><span className="avatar">A</span></div>
            <div className="progress-panel"><div className="progress-top"><span>Muaythai Fundamentals</span><strong>{progress}%</strong></div><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><small>{completed} dari {lessons.length} materi contoh diselesaikan</small></div>
            <div className="preview-tabs"><button className={activeTab === "roadmap" ? "active" : ""} onClick={() => setActiveTab("roadmap")}>Roadmap</button><button className={activeTab === "materi" ? "active" : ""} onClick={() => setActiveTab("materi")}>Materi</button></div>
            {activeTab === "roadmap" ? <div className="lesson-list">{lessons.slice(0, 4).map((lesson) => <button className="lesson-row" key={lesson.id} onClick={() => toggleLesson(lesson.id)}><span className={lesson.done ? "lesson-check done" : "lesson-check"}>{lesson.done ? <Check size={13} /> : lesson.id}</span><span className="lesson-text"><strong>{lesson.title}</strong><small>{lesson.detail}</small></span><span className="lesson-state">{lesson.done ? "Selesai" : "Tandai selesai"}</span></button>)}</div> : <div className="lesson-list"><div className="lesson-row"><span className="lesson-check"><Play size={13} /></span><span className="lesson-text"><strong>Materi video demonstrasi</strong><small>Contoh format konten pembelajaran</small></span><ChevronRight size={17} /></div><div className="lesson-row"><span className="lesson-check"><BookOpen size={13} /></span><span className="lesson-text"><strong>Modul pembelajaran</strong><small>Teori, poin penting, dan latihan</small></span><ChevronRight size={17} /></div></div>}
            <div className="preview-footnote"><LockKeyhole size={13} /> Contoh tampilan dashboard — data belum tersimpan ke akun.</div>
          </div>
        </section>

        <section className="cta-section" id="tentang"><div className="cta-symbol"><GraduationCap size={32} /></div><div><div className="eyebrow light">JCL ACADEMY</div><h2>Latihan dengan arah.<br />Berkembang dengan proses.</h2><p>Bangun fondasi Muaythai bersama sistem pembelajaran JCL.</p></div><button className="button button-light" onClick={() => setShowLogin(true)}>Masuk ke platform <ArrowRight size={16} /></button></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">JCL</span><span className="brand-copy"><strong>JCL ACADEMY</strong><small>LEARN · TRAIN · PROGRESS</small></span></a><span>© 2026 Jawara Combat Lab. All rights reserved.</span><span>Belajar. Berlatih. Berkembang.</span></footer>

      {showLogin && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowLogin(false); }}>
        <form className="login-modal" onSubmit={handleLogin}>
          <button type="button" className="modal-close" onClick={() => setShowLogin(false)} aria-label="Tutup"><X size={19} /></button>
          <div className="modal-mark">JCL</div><div className="eyebrow">MEMBER AREA</div><h2>Selamat datang kembali.</h2><p>Masuk untuk melanjutkan pembelajaranmu.</p>
          <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" /></label>
          <label>Password<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password" /></label>
          <button className="button button-primary full-button" type="submit">Masuk <ArrowRight size={16} /></button>
          {authMessage && <div className="auth-message">{authMessage}</div>}
          <small className="modal-note">{isSupabaseConfigured ? "Koneksi Supabase terdeteksi." : "Demo antarmuka. Login aktif setelah konfigurasi Supabase."}</small>
        </form>
      </div>}
    </div>
  );
}