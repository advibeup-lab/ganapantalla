import { useState, useEffect, createContext, useContext, useReducer } from "react";

// ─────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Baloo+2:wght@700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --brand: #FF6B35;
    --brand-dark: #E55A25;
    --brand-light: #FFF0EA;
    --accent: #4ECDC4;
    --accent-dark: #38B2AA;
    --purple: #9B5DE5;
    --yellow: #FFD93D;
    --green: #06D6A0;
    --red: #EF476F;
    --bg: #F8F6FF;
    --surface: #FFFFFF;
    --surface2: #F3F0FF;
    --text: #1A1033;
    --text-2: #6B6383;
    --border: #E8E4F3;
    --radius: 18px;
    --radius-sm: 10px;
    --shadow: 0 4px 24px rgba(26,16,51,0.08);
    --shadow-lg: 0 8px 40px rgba(26,16,51,0.14);
  }

  body { font-family: 'Nunito', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

  .app-shell {
    max-width: 430px;
    min-height: 100vh;
    margin: 0 auto;
    background: var(--bg);
    position: relative;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
  }

  /* ── BUTTONS ── */
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 14px 24px; border-radius: 50px; font-family: inherit;
    font-size: 15px; font-weight: 800; cursor: pointer; border: none;
    transition: all .18s cubic-bezier(.34,1.56,.64,1);
    white-space: nowrap;
  }
  .btn:active { transform: scale(.96); }
  .btn-primary { background: var(--brand); color: #fff; }
  .btn-primary:hover { background: var(--brand-dark); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(255,107,53,.35); }
  .btn-accent { background: var(--accent); color: #fff; }
  .btn-accent:hover { background: var(--accent-dark); }
  .btn-ghost { background: transparent; color: var(--brand); border: 2px solid var(--brand); }
  .btn-ghost:hover { background: var(--brand-light); }
  .btn-green { background: var(--green); color: #fff; }
  .btn-red { background: var(--red); color: #fff; }
  .btn-yellow { background: var(--yellow); color: var(--text); }
  .btn-sm { padding: 8px 16px; font-size: 13px; }
  .btn-full { width: 100%; }
  .btn-disabled { opacity: .45; pointer-events: none; }

  /* ── CARD ── */
  .card {
    background: var(--surface);
    border-radius: var(--radius);
    padding: 20px;
    box-shadow: var(--shadow);
    border: 1px solid var(--border);
  }

  /* ── INPUTS ── */
  .input-group { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
  .input-label { font-size: 13px; font-weight: 700; color: var(--text-2); text-transform: uppercase; letter-spacing: .06em; }
  .input {
    padding: 13px 16px; border-radius: var(--radius-sm); border: 2px solid var(--border);
    font-family: inherit; font-size: 15px; color: var(--text); background: var(--surface);
    transition: border-color .15s;
    outline: none;
  }
  .input:focus { border-color: var(--brand); }
  select.input { cursor: pointer; }

  /* ── NAV ── */
  .bottom-nav {
    position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
    width: 430px; max-width: 100%;
    background: var(--surface); border-top: 1px solid var(--border);
    display: flex; padding: 8px 0 max(8px, env(safe-area-inset-bottom));
    z-index: 100; box-shadow: 0 -4px 20px rgba(26,16,51,.07);
  }
  .nav-item {
    flex: 1; display: flex; flex-direction: column; align-items: center; gap: 3px;
    cursor: pointer; padding: 4px; transition: all .15s;
    font-size: 11px; font-weight: 700; color: var(--text-2);
    background: none; border: none; font-family: inherit;
  }
  .nav-item.active { color: var(--brand); }
  .nav-icon { font-size: 22px; }
  .nav-badge {
    position: absolute; top: -2px; right: -4px;
    background: var(--red); color: #fff; font-size: 9px; font-weight: 900;
    width: 16px; height: 16px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .nav-icon-wrap { position: relative; }

  /* ── HEADER ── */
  .page-header {
    padding: 20px 20px 0;
    display: flex; align-items: center; justify-content: space-between;
  }
  .page-title { font-family: 'Baloo 2', cursive; font-size: 26px; font-weight: 800; color: var(--text); }
  .page-subtitle { font-size: 13px; color: var(--text-2); font-weight: 600; margin-top: 2px; }

  /* ── HERO BADGE ── */
  .hero-banner {
    margin: 20px; padding: 22px;
    border-radius: var(--radius);
    background: linear-gradient(135deg, var(--brand) 0%, var(--purple) 100%);
    color: #fff; position: relative; overflow: hidden;
  }
  .hero-banner::before {
    content: ''; position: absolute; top: -30px; right: -30px;
    width: 140px; height: 140px; background: rgba(255,255,255,.1);
    border-radius: 50%;
  }
  .hero-banner::after {
    content: ''; position: absolute; bottom: -40px; right: 40px;
    width: 100px; height: 100px; background: rgba(255,255,255,.07);
    border-radius: 50%;
  }
  .hero-label { font-size: 12px; font-weight: 700; opacity: .8; text-transform: uppercase; letter-spacing: .08em; }
  .hero-value { font-family: 'Baloo 2', cursive; font-size: 42px; font-weight: 800; line-height: 1; }
  .hero-sub { font-size: 13px; opacity: .85; margin-top: 4px; }

  /* ── TASK CARD ── */
  .task-card {
    background: var(--surface); border-radius: var(--radius);
    border: 2px solid var(--border); padding: 16px;
    display: flex; gap: 14px; align-items: flex-start;
    transition: all .2s; cursor: pointer;
  }
  .task-card:hover { border-color: var(--brand); transform: translateY(-1px); box-shadow: var(--shadow); }
  .task-category-dot {
    width: 44px; height: 44px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; flex-shrink: 0;
  }
  .task-title { font-size: 15px; font-weight: 800; margin-bottom: 3px; }
  .task-meta { font-size: 12px; color: var(--text-2); font-weight: 600; display: flex; gap: 10px; flex-wrap: wrap; }
  .reward-badge {
    display: inline-flex; align-items: center; gap: 4px;
    background: var(--brand-light); color: var(--brand);
    padding: 3px 10px; border-radius: 20px;
    font-size: 12px; font-weight: 800;
  }
  .status-badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 20px;
    font-size: 11px; font-weight: 800;
  }
  .status-pending { background: #FFF8E1; color: #F59E0B; }
  .status-submitted { background: #E0F2FE; color: #0284C7; }
  .status-approved { background: #D1FAE5; color: #059669; }
  .status-rejected { background: #FEE2E2; color: #DC2626; }

  /* ── CHILD CARD ── */
  .child-card {
    background: var(--surface); border-radius: var(--radius);
    border: 2px solid var(--border); padding: 16px;
    display: flex; align-items: center; gap: 14px;
  }
  .avatar {
    width: 52px; height: 52px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 26px; flex-shrink: 0;
  }
  .child-name { font-size: 16px; font-weight: 800; }
  .child-stats { font-size: 12px; color: var(--text-2); font-weight: 600; margin-top: 2px; }

  /* ── PROGRESS ── */
  .progress-bar { height: 10px; background: var(--border); border-radius: 99px; overflow: hidden; }
  .progress-fill {
    height: 100%; border-radius: 99px;
    background: linear-gradient(90deg, var(--brand), var(--purple));
    transition: width .5s cubic-bezier(.34,1.56,.64,1);
  }

  /* ── STREAK ── */
  .streak-row { display: flex; gap: 6px; }
  .streak-day {
    flex: 1; height: 32px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 700;
  }
  .streak-day.done { background: var(--green); color: #fff; }
  .streak-day.missed { background: var(--border); color: var(--text-2); }
  .streak-day.today { background: var(--brand); color: #fff; }

  /* ── SECTIONS ── */
  .section { padding: 0 20px; margin-bottom: 24px; }
  .section-title {
    font-size: 13px; font-weight: 800; color: var(--text-2);
    text-transform: uppercase; letter-spacing: .07em;
    margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;
  }
  .stack { display: flex; flex-direction: column; gap: 10px; }

  /* ── ONBOARDING ── */
  .onboarding-screen {
    min-height: 100vh; display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    padding: 32px 24px; text-align: center;
    background: linear-gradient(160deg, #FFF0EA 0%, #F3F0FF 60%, #E0F2FE 100%);
  }
  .onboarding-logo {
    font-family: 'Baloo 2', cursive; font-size: 36px; font-weight: 800;
    background: linear-gradient(135deg, var(--brand), var(--purple));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  }
  .onboarding-tagline { font-size: 16px; color: var(--text-2); font-weight: 600; margin-bottom: 40px; }
  .role-cards { display: flex; gap: 16px; width: 100%; margin-bottom: 32px; }
  .role-card {
    flex: 1; padding: 28px 16px; border-radius: var(--radius);
    border: 3px solid var(--border); background: var(--surface);
    cursor: pointer; transition: all .2s cubic-bezier(.34,1.56,.64,1);
    display: flex; flex-direction: column; align-items: center; gap: 10px;
  }
  .role-card:hover, .role-card.selected {
    border-color: var(--brand); background: var(--brand-light);
    transform: scale(1.03);
  }
  .role-emoji { font-size: 44px; }
  .role-label { font-size: 14px; font-weight: 800; color: var(--text); }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(26,16,51,.5);
    z-index: 200; display: flex; align-items: flex-end; justify-content: center;
    animation: fadeIn .15s;
  }
  .modal-sheet {
    width: 100%; max-width: 430px;
    background: var(--surface); border-radius: 24px 24px 0 0;
    padding: 24px; max-height: 85vh; overflow-y: auto;
    animation: slideUp .25s cubic-bezier(.34,1.56,.64,1);
  }
  .modal-handle {
    width: 40px; height: 4px; background: var(--border);
    border-radius: 99px; margin: 0 auto 20px;
  }
  .modal-title { font-family: 'Baloo 2', cursive; font-size: 22px; font-weight: 800; margin-bottom: 20px; }
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  @keyframes slideUp { from { transform: translateY(80px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }

  /* ── MISSION COMPLETE ── */
  .celebrate {
    text-align: center; padding: 24px 0;
  }
  .celebrate-emoji { font-size: 72px; animation: bounce .6s ease infinite alternate; }
  @keyframes bounce { from { transform: translateY(0) scale(1) } to { transform: translateY(-12px) scale(1.06) } }

  /* ── TABS ── */
  .tabs { display: flex; gap: 6px; padding: 0 20px 16px; }
  .tab {
    flex: 1; padding: 10px 4px; border-radius: 50px; border: none;
    font-family: inherit; font-size: 13px; font-weight: 800;
    cursor: pointer; transition: all .15s;
    background: var(--surface); color: var(--text-2);
    border: 2px solid var(--border);
  }
  .tab.active { background: var(--brand); color: #fff; border-color: var(--brand); }

  /* ── EMPTY STATE ── */
  .empty-state { text-align: center; padding: 40px 20px; }
  .empty-state-emoji { font-size: 48px; margin-bottom: 12px; }
  .empty-state-text { font-size: 15px; font-weight: 700; color: var(--text-2); }

  /* ── SCROLLABLE CONTENT ── */
  .page-content { flex: 1; overflow-y: auto; padding-bottom: 90px; }

  /* ── REWARD LIST ── */
  .reward-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 12px 0; border-bottom: 1px solid var(--border);
  }
  .reward-row:last-child { border-bottom: none; }

  /* ── CHIP ── */
  .chip {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 5px 12px; border-radius: 20px;
    font-size: 12px; font-weight: 700;
    border: 2px solid var(--border); cursor: pointer;
    transition: all .15s; background: var(--surface);
  }
  .chip.selected { background: var(--brand); color: #fff; border-color: var(--brand); }

  /* ── PROFILE ── */
  .profile-hero {
    background: linear-gradient(135deg, var(--purple), var(--accent));
    padding: 32px 24px; margin: 0; color: #fff; text-align: center;
  }
  .profile-avatar-big {
    width: 80px; height: 80px; border-radius: 50%; font-size: 40px;
    display: flex; align-items: center; justify-content: center;
    background: rgba(255,255,255,.2); margin: 0 auto 12px;
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }
`;

// ─────────────────────────────────────────────
// DATA & STATE
// ─────────────────────────────────────────────

const CATEGORIES = {
  colegio: { emoji: "📚", label: "Colegio", color: "#E0F2FE" },
  casa: { emoji: "🏠", label: "Casa", color: "#FEF9C3" },
  higiene: { emoji: "🛁", label: "Higiene", color: "#D1FAE5" },
  lectura: { emoji: "📖", label: "Lectura", color: "#F3E8FF" },
  deporte: { emoji: "⚽", label: "Deporte", color: "#FFEDD5" },
  ayuda: { emoji: "🤝", label: "Ayuda", color: "#FCE7F3" },
};

const DAYS = ["L", "M", "X", "J", "V", "S", "D"];

const INITIAL_STATE = {
  currentUser: null,
  screen: "onboarding", // onboarding | setup | parent | child
  family: {
    id: "f1",
    name: "Familia García",
    parents: [
      { id: "p1", name: "Ana García", role: "parent", avatar: "👩", email: "ana@demo.com" }
    ],
    children: [
      { id: "c1", name: "Marco", role: "child", avatar: "🧒", age: 9, familyId: "f1", screenMinutesBalance: 45, weeklyCompleted: 4, currentStreak: 3 },
      { id: "c2", name: "Sofía", role: "child", avatar: "👧", age: 7, familyId: "f1", screenMinutesBalance: 20, weeklyCompleted: 2, currentStreak: 1 },
    ]
  },
  tasks: [
    { id: "t1", childId: "c1", createdByParentId: "p1", title: "Hacer los deberes", description: "Matemáticas y lengua del día", category: "colegio", rewardMinutes: 20, frequency: "daily", dueTime: "17:00", requiresPhoto: false, status: "submitted", proofImageUrl: null, rejectionReason: null, createdAt: "2026-05-27", completedAt: "2026-05-28" },
    { id: "t2", childId: "c1", createdByParentId: "p1", title: "Ordenar la habitación", description: "Cama hecha y juguetes recogidos", category: "casa", rewardMinutes: 15, frequency: "daily", dueTime: null, requiresPhoto: true, status: "pending", proofImageUrl: null, rejectionReason: null, createdAt: "2026-05-27", completedAt: null },
    { id: "t3", childId: "c1", createdByParentId: "p1", title: "Leer 20 minutos", description: "Libro de la lista de lectura", category: "lectura", rewardMinutes: 25, frequency: "daily", dueTime: "21:00", requiresPhoto: false, status: "approved", proofImageUrl: null, rejectionReason: null, createdAt: "2026-05-26", completedAt: "2026-05-27", approvedAt: "2026-05-27" },
    { id: "t4", childId: "c2", createdByParentId: "p1", title: "Lavarse los dientes", description: "Mañana y noche", category: "higiene", rewardMinutes: 10, frequency: "daily", dueTime: null, requiresPhoto: false, status: "pending", proofImageUrl: null, rejectionReason: null, createdAt: "2026-05-27" },
    { id: "t5", childId: "c2", createdByParentId: "p1", title: "Ayudar a poner la mesa", description: "Antes de cada comida", category: "ayuda", rewardMinutes: 15, frequency: "daily", dueTime: "14:00", requiresPhoto: false, status: "submitted", proofImageUrl: null, rejectionReason: null, createdAt: "2026-05-27", completedAt: "2026-05-28" },
    { id: "t6", childId: "c1", createdByParentId: "p1", title: "Entrenamiento de fútbol", description: "No olvidar la botella de agua", category: "deporte", rewardMinutes: 30, frequency: "weekly", dueTime: null, requiresPhoto: false, status: "rejected", proofImageUrl: null, rejectionReason: "No fue al entreno según el entrenador 😕", createdAt: "2026-05-26", completedAt: "2026-05-27" },
  ],
  transactions: [
    { id: "r1", childId: "c1", taskId: "t3", minutes: 25, type: "earned", createdAt: "2026-05-27" },
    { id: "r2", childId: "c1", taskId: null, minutes: -20, type: "spent", createdAt: "2026-05-27" },
    { id: "r3", childId: "c2", taskId: null, minutes: 20, type: "earned", createdAt: "2026-05-26" },
  ],
  notifications: [
    { id: "n1", text: "Marco ha enviado 'Hacer los deberes' para revisión", read: false, time: "hace 5 min" },
    { id: "n2", text: "Sofía ha enviado 'Ayudar a poner la mesa' para revisión", read: false, time: "hace 12 min" },
    { id: "n3", text: "¡Marco ha ganado 25 minutos hoy!", read: true, time: "ayer" },
  ]
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, currentUser: action.user, screen: action.user.role === "parent" ? "parent" : "child" };
    case "LOGOUT":
      return { ...state, currentUser: null, screen: "onboarding" };
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, { ...action.task, id: "t" + Date.now(), createdAt: "2026-05-28" }] };
    case "SUBMIT_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.taskId ? { ...t, status: "submitted", completedAt: "2026-05-28" } : t) };
    case "APPROVE_TASK": {
      const task = state.tasks.find(t => t.id === action.taskId);
      const child = state.family.children.find(c => c.id === task.childId);
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.taskId ? { ...t, status: "approved", approvedAt: "2026-05-28" } : t),
        family: {
          ...state.family,
          children: state.family.children.map(c => c.id === task.childId ? { ...c, screenMinutesBalance: c.screenMinutesBalance + task.rewardMinutes } : c)
        },
        transactions: [...state.transactions, { id: "r" + Date.now(), childId: task.childId, taskId: task.id, minutes: task.rewardMinutes, type: "earned", createdAt: "2026-05-28" }],
        notifications: [{ id: "n" + Date.now(), text: `¡${child.name} ha ganado ${task.rewardMinutes} minutos por "${task.title}"! 🎉`, read: false, time: "ahora" }, ...state.notifications]
      };
    }
    case "REJECT_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.taskId ? { ...t, status: "rejected", rejectionReason: action.reason } : t) };
    case "SPEND_MINUTES": {
      const child = state.family.children.find(c => c.id === action.childId);
      if (!child || child.screenMinutesBalance < action.minutes) return state;
      return {
        ...state,
        family: { ...state.family, children: state.family.children.map(c => c.id === action.childId ? { ...c, screenMinutesBalance: c.screenMinutesBalance - action.minutes } : c) },
        transactions: [...state.transactions, { id: "r" + Date.now(), childId: action.childId, taskId: null, minutes: -action.minutes, type: "spent", createdAt: "2026-05-28" }]
      };
    }
    case "MARK_NOTIFS_READ":
      return { ...state, notifications: state.notifications.map(n => ({ ...n, read: true })) };
    default:
      return state;
  }
}

const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = { pending: ["status-pending", "⏳", "Pendiente"], submitted: ["status-submitted", "📨", "Enviada"], approved: ["status-approved", "✅", "Aprobada"], rejected: ["status-rejected", "❌", "Rechazada"] };
  const [cls, icon, label] = map[status] || map.pending;
  return <span className={`status-badge ${cls}`}>{icon} {label}</span>;
}

function TaskCard({ task, onClick }) {
  const cat = CATEGORIES[task.category] || CATEGORIES.casa;
  return (
    <div className="task-card" onClick={() => onClick && onClick(task)}>
      <div className="task-category-dot" style={{ background: cat.color }}>{cat.emoji}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          <span className="reward-badge">⏱ +{task.rewardMinutes} min</span>
          <StatusBadge status={task.status} />
        </div>
        {task.rejectionReason && <div style={{ fontSize: 12, color: "var(--red)", marginTop: 6, fontWeight: 600 }}>💬 {task.rejectionReason}</div>}
      </div>
    </div>
  );
}

function ChildCard({ child, pendingCount, onClick }) {
  return (
    <div className="child-card" style={{ cursor: "pointer" }} onClick={onClick}>
      <div className="avatar" style={{ background: "var(--brand-light)" }}>{child.avatar}</div>
      <div style={{ flex: 1 }}>
        <div className="child-name">{child.name}, {child.age} años</div>
        <div className="child-stats">⏱ {child.screenMinutesBalance} min · 🔥 {child.currentStreak} días · ✅ {child.weeklyCompleted}/7 esta semana</div>
        <div style={{ marginTop: 8 }}>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.min(child.weeklyCompleted / 7 * 100, 100)}%` }} /></div>
        </div>
      </div>
      {pendingCount > 0 && <div style={{ background: "var(--red)", color: "#fff", borderRadius: "50%", width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900 }}>{pendingCount}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREENS — ONBOARDING
// ─────────────────────────────────────────────
function OnboardingScreen() {
  const { dispatch, state } = useApp();
  const [step, setStep] = useState(0);
  const [role, setRole] = useState(null);

  const handleLogin = () => {
    if (role === "parent") {
      dispatch({ type: "LOGIN", user: state.family.parents[0] });
    } else {
      dispatch({ type: "LOGIN", user: state.family.children[0] });
    }
  };

  if (step === 0) return (
    <div className="onboarding-screen">
      <div style={{ fontSize: 64, marginBottom: 16 }}>🎮</div>
      <div className="onboarding-logo">GanaPantalla</div>
      <div className="onboarding-tagline">Completa tus tareas,<br />gana tiempo de pantalla 🚀</div>
      <div className="role-cards">
        <div className={`role-card ${role === "parent" ? "selected" : ""}`} onClick={() => setRole("parent")}>
          <div className="role-emoji">👩‍👧</div>
          <div className="role-label">Soy padre/madre</div>
        </div>
        <div className={`role-card ${role === "child" ? "selected" : ""}`} onClick={() => setRole("child")}>
          <div className="role-emoji">🧒</div>
          <div className="role-label">Soy hijo/a</div>
        </div>
      </div>
      <button className={`btn btn-primary btn-full ${!role ? "btn-disabled" : ""}`} onClick={() => setStep(1)}>
        Continuar →
      </button>
      <div style={{ marginTop: 16, fontSize: 12, color: "var(--text-2)", fontWeight: 600 }}>Demo: sin registro necesario</div>
    </div>
  );

  return (
    <div className="onboarding-screen">
      <div style={{ fontSize: 56, marginBottom: 16 }}>
        {role === "parent" ? "👩‍👧" : "🧒"}
      </div>
      <div className="onboarding-logo">¡Hola!</div>
      <div className="onboarding-tagline" style={{ marginBottom: 32 }}>
        {role === "parent" ? "Accede al panel familiar de la Familia García" : "¡Marco, tus misiones de hoy te esperan!"}
      </div>
      <div style={{ width: "100%", marginBottom: 20 }}>
        <div className="input-group">
          <div className="input-label">Email</div>
          <input className="input" defaultValue={role === "parent" ? "ana@demo.com" : "marco@demo.com"} readOnly />
        </div>
        <div className="input-group">
          <div className="input-label">Contraseña</div>
          <input className="input" type="password" defaultValue="••••••••" readOnly />
        </div>
      </div>
      <button className="btn btn-primary btn-full" onClick={handleLogin}>Entrar 🚀</button>
      <button className="btn btn-ghost btn-full" style={{ marginTop: 10 }} onClick={() => setStep(0)}>← Volver</button>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCREENS — PARENT
// ─────────────────────────────────────────────
function ParentDashboard() {
  const { state, dispatch } = useApp();
  const [tab, setTab] = useState("home");
  const [modal, setModal] = useState(null); // null | "newTask" | "approveTask" | "childDetail"
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  const submittedTasks = state.tasks.filter(t => t.status === "submitted");
  const unreadNotifs = state.notifications.filter(n => !n.read).length;

  const childPendingCount = (childId) => state.tasks.filter(t => t.childId === childId && t.status === "submitted").length;

  return (
    <>
      <div className="app-shell">
        <div className="page-content">

          {tab === "home" && <ParentHome
            onApproveTask={(task) => { setSelectedTask(task); setModal("approveTask"); }}
            onSelectChild={(child) => { setSelectedChild(child); setModal("childDetail"); }}
            childPendingCount={childPendingCount}
          />}

          {tab === "tasks" && <ParentTasks
            onApproveTask={(task) => { setSelectedTask(task); setModal("approveTask"); }}
          />}

          {tab === "add" && <CreateTask onClose={() => setTab("home")} />}

          {tab === "rewards" && <ParentRewards />}

          {tab === "profile" && <ParentProfile />}
        </div>

        <nav className="bottom-nav">
          {[
            ["home", "🏠", "Inicio"],
            ["tasks", "📋", "Tareas"],
            ["add", "➕", "Nueva"],
            ["rewards", "⏱", "Tiempo"],
            ["profile", "👨‍👩‍👧", "Familia"],
          ].map(([key, icon, label]) => (
            <button key={key} className={`nav-item ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
              <div className="nav-icon-wrap">
                <span className="nav-icon">{icon}</span>
                {key === "tasks" && submittedTasks.length > 0 && <span className="nav-badge">{submittedTasks.length}</span>}
              </div>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {modal === "approveTask" && selectedTask && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            <div className="modal-title">Revisar tarea</div>
            <TaskCard task={selectedTask} />
            <div style={{ marginTop: 16, padding: "14px", background: "var(--surface2)", borderRadius: "var(--radius-sm)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", marginBottom: 4 }}>DESCRIPCIÓN</div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{selectedTask.description}</div>
              {selectedTask.requiresPhoto && <div style={{ marginTop: 10, fontSize: 13, color: "var(--text-2)" }}>📷 Requería foto — ninguna enviada</div>}
            </div>
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button className="btn btn-green btn-full" onClick={() => { dispatch({ type: "APPROVE_TASK", taskId: selectedTask.id }); setModal(null); }}>
                ✅ Aprobar +{selectedTask.rewardMinutes} min
              </button>
            </div>
            <div style={{ marginTop: 10 }}>
              <input className="input" placeholder="Motivo del rechazo (opcional)..." value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
              <button className="btn btn-red btn-full" style={{ marginTop: 8 }} onClick={() => { dispatch({ type: "REJECT_TASK", taskId: selectedTask.id, reason: rejectReason || "Tarea no completada correctamente" }); setModal(null); setRejectReason(""); }}>
                ❌ Rechazar
              </button>
            </div>
          </div>
        </div>
      )}

      {modal === "childDetail" && selectedChild && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 56 }}>{selectedChild.avatar}</div>
              <div className="modal-title" style={{ margin: "8px 0 0" }}>{selectedChild.name}</div>
              <div style={{ fontSize: 14, color: "var(--text-2)", fontWeight: 600 }}>{selectedChild.age} años · {selectedChild.currentStreak} días seguidos 🔥</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[["⏱", "Saldo", `${selectedChild.screenMinutesBalance} min`, "var(--brand-light)", "var(--brand)"],
                ["✅", "Esta semana", `${selectedChild.weeklyCompleted}/7 tareas`, "#D1FAE5", "#059669"]].map(([ico, label, val, bg, col]) => (
                <div key={label} style={{ background: bg, borderRadius: "var(--radius-sm)", padding: "14px", textAlign: "center" }}>
                  <div style={{ fontSize: 24 }}>{ico}</div>
                  <div style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 700, textTransform: "uppercase", letterSpacing: ".05em" }}>{label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: col }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <div className="section-title">Racha semanal</div>
              <div className="streak-row">
                {DAYS.map((d, i) => <div key={d} className={`streak-day ${i < selectedChild.currentStreak ? "done" : i === selectedChild.currentStreak ? "today" : "missed"}`}>{d}</div>)}
              </div>
            </div>
            <button className="btn btn-primary btn-full" onClick={() => setModal(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </>
  );
}

function ParentHome({ onApproveTask, onSelectChild, childPendingCount }) {
  const { state } = useApp();
  const submittedTasks = state.tasks.filter(t => t.status === "submitted");

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Hola, Ana 👋</div>
          <div className="page-subtitle">Miércoles, 28 de mayo de 2026</div>
        </div>
        <div style={{ fontSize: 28 }}>👩</div>
      </div>

      <div className="hero-banner" style={{ margin: "16px 20px" }}>
        <div className="hero-label">Pendientes de aprobar</div>
        <div className="hero-value">{submittedTasks.length}</div>
        <div className="hero-sub">tareas esperando tu revisión</div>
      </div>

      <div className="section">
        <div className="section-title">Tus hijos</div>
        <div className="stack">
          {state.family.children.map(child => (
            <ChildCard key={child.id} child={child} pendingCount={childPendingCount(child.id)} onClick={() => onSelectChild(child)} />
          ))}
        </div>
      </div>

      {submittedTasks.length > 0 && (
        <div className="section">
          <div className="section-title">Por revisar ahora</div>
          <div className="stack">
            {submittedTasks.map(task => (
              <TaskCard key={task.id} task={task} onClick={onApproveTask} />
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <div className="section-title">Resumen semanal</div>
        <div className="card">
          {state.family.children.map(child => {
            const approved = state.tasks.filter(t => t.childId === child.id && t.status === "approved").length;
            const total = state.tasks.filter(t => t.childId === child.id).length;
            return (
              <div key={child.id} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 700 }}>{child.avatar} {child.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{approved}/{total} tareas</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: total > 0 ? `${approved / total * 100}%` : "0%" }} /></div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function ParentTasks({ onApproveTask }) {
  const { state } = useApp();
  const [filterChild, setFilterChild] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = state.tasks.filter(t =>
    (filterChild === "all" || t.childId === filterChild) &&
    (filterStatus === "all" || t.status === filterStatus)
  );

  return (
    <>
      <div className="page-header" style={{ marginBottom: 16 }}>
        <div><div className="page-title">Tareas</div></div>
      </div>
      <div style={{ padding: "0 20px", marginBottom: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[["all", "Todos"], ...state.family.children.map(c => [c.id, c.name])].map(([key, label]) => (
          <button key={key} className={`chip ${filterChild === key ? "selected" : ""}`} onClick={() => setFilterChild(key)}>{label}</button>
        ))}
      </div>
      <div style={{ padding: "0 20px", marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[["all", "Todos"], ["submitted", "Por revisar"], ["approved", "Aprobadas"], ["pending", "Pendientes"], ["rejected", "Rechazadas"]].map(([key, label]) => (
          <button key={key} className={`chip ${filterStatus === key ? "selected" : ""}`} onClick={() => setFilterStatus(key)}>{label}</button>
        ))}
      </div>
      <div className="section">
        <div className="stack">
          {filtered.length === 0 && <div className="empty-state"><div className="empty-state-emoji">🔍</div><div className="empty-state-text">No hay tareas con estos filtros</div></div>}
          {filtered.map(task => {
            const child = state.family.children.find(c => c.id === task.childId);
            return (
              <div key={task.id}>
                <div style={{ fontSize: 11, color: "var(--text-2)", fontWeight: 700, marginBottom: 4, textTransform: "uppercase" }}>{child?.avatar} {child?.name}</div>
                <TaskCard task={task} onClick={task.status === "submitted" ? onApproveTask : null} />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function CreateTask({ onClose }) {
  const { state, dispatch } = useApp();
  const [form, setForm] = useState({ title: "", description: "", childId: state.family.children[0]?.id || "", category: "colegio", rewardMinutes: 15, frequency: "daily", dueTime: "", requiresPhoto: false });
  const [done, setDone] = useState(false);

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    dispatch({ type: "ADD_TASK", task: { ...form, status: "pending", proofImageUrl: null, rejectionReason: null, completedAt: null } });
    setDone(true);
    setTimeout(onClose, 2000);
  };

  if (done) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", padding: 32 }}>
      <div className="celebrate-emoji">🎯</div>
      <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 28, fontWeight: 800, marginTop: 16 }}>¡Misión creada!</div>
      <div style={{ fontSize: 15, color: "var(--text-2)", marginTop: 8, textAlign: "center" }}>
        La tarea ya está disponible para {state.family.children.find(c => c.id === form.childId)?.name}
      </div>
    </div>
  );

  return (
    <>
      <div className="page-header" style={{ marginBottom: 16 }}>
        <div><div className="page-title">Nueva Misión</div></div>
        <button className="btn btn-ghost btn-sm" onClick={onClose}>Cancelar</button>
      </div>
      <div className="section">
        <div className="input-group">
          <div className="input-label">Nombre de la tarea</div>
          <input className="input" placeholder="Ej: Hacer los deberes" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="input-group">
          <div className="input-label">Descripción</div>
          <input className="input" placeholder="Detalles opcionales..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="input-group">
          <div className="input-label">Asignar a</div>
          <select className="input" value={form.childId} onChange={e => setForm({ ...form, childId: e.target.value })}>
            {state.family.children.map(c => <option key={c.id} value={c.id}>{c.avatar} {c.name}</option>)}
          </select>
        </div>
        <div className="input-group">
          <div className="input-label">Categoría</div>
          <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v.emoji} {v.label}</option>)}
          </select>
        </div>
        <div className="input-group">
          <div className="input-label">Recompensa (minutos)</div>
          <select className="input" value={form.rewardMinutes} onChange={e => setForm({ ...form, rewardMinutes: Number(e.target.value) })}>
            {[5, 10, 15, 20, 25, 30, 45, 60].map(m => <option key={m} value={m}>⏱ {m} minutos</option>)}
          </select>
        </div>
        <div className="input-group">
          <div className="input-label">Frecuencia</div>
          <select className="input" value={form.frequency} onChange={e => setForm({ ...form, frequency: e.target.value })}>
            <option value="once">Una vez</option>
            <option value="daily">Diaria</option>
            <option value="weekly">Semanal</option>
          </select>
        </div>
        <div className="input-group">
          <div className="input-label">Hora límite (opcional)</div>
          <input className="input" type="time" value={form.dueTime} onChange={e => setForm({ ...form, dueTime: e.target.value })} />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "var(--radius-sm)", marginBottom: 24 }}>
          <div>
            <div style={{ fontWeight: 700 }}>📷 Requiere foto</div>
            <div style={{ fontSize: 12, color: "var(--text-2)" }}>El niño debe enviar evidencia</div>
          </div>
          <div style={{ width: 48, height: 28, background: form.requiresPhoto ? "var(--brand)" : "var(--border)", borderRadius: 99, position: "relative", cursor: "pointer", transition: "background .2s" }} onClick={() => setForm({ ...form, requiresPhoto: !form.requiresPhoto })}>
            <div style={{ position: "absolute", top: 3, left: form.requiresPhoto ? 23 : 3, width: 22, height: 22, background: "#fff", borderRadius: "50%", transition: "left .2s", boxShadow: "0 1px 4px rgba(0,0,0,.2)" }} />
          </div>
        </div>
        <button className={`btn btn-primary btn-full ${!form.title.trim() ? "btn-disabled" : ""}`} onClick={handleSubmit}>
          🚀 Crear Misión (+{form.rewardMinutes} min)
        </button>
      </div>
    </>
  );
}

function ParentRewards() {
  const { state, dispatch } = useApp();
  return (
    <>
      <div className="page-header" style={{ marginBottom: 16 }}>
        <div><div className="page-title">Tiempo Ganado</div></div>
      </div>
      <div className="section">
        <div className="stack" style={{ marginBottom: 24 }}>
          {state.family.children.map(child => (
            <div key={child.id} className="card" style={{ borderLeft: `4px solid var(--brand)` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div className="avatar" style={{ background: "var(--brand-light)", width: 44, height: 44, fontSize: 22 }}>{child.avatar}</div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>{child.name}</div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "var(--brand)" }}>⏱ {child.screenMinutesBalance} min</div>
                </div>
              </div>
              <button className="btn btn-primary btn-sm btn-full" onClick={() => dispatch({ type: "SPEND_MINUTES", childId: child.id, minutes: 30 })}>
                Canjear 30 min
              </button>
            </div>
          ))}
        </div>
        <div className="section-title">Historial de transacciones</div>
        <div className="card">
          {[...state.transactions].reverse().map(tx => {
            const child = state.family.children.find(c => c.id === tx.childId);
            return (
              <div key={tx.id} className="reward-row">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{tx.type === "earned" ? "✅ Ganados" : tx.type === "spent" ? "🎮 Canjeados" : "🔧 Ajuste"}</div>
                  <div style={{ fontSize: 12, color: "var(--text-2)" }}>{child?.avatar} {child?.name} · {tx.createdAt}</div>
                </div>
                <div style={{ fontWeight: 900, fontSize: 16, color: tx.minutes > 0 ? "var(--green)" : "var(--red)" }}>
                  {tx.minutes > 0 ? "+" : ""}{tx.minutes} min
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function ParentProfile() {
  const { state, dispatch } = useApp();
  return (
    <>
      <div className="profile-hero">
        <div className="profile-avatar-big">👩‍👧</div>
        <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 24, fontWeight: 800 }}>{state.family.name}</div>
        <div style={{ fontSize: 14, opacity: .8, marginTop: 4 }}>{state.family.parents.length} padre/madre · {state.family.children.length} hijos</div>
      </div>
      <div className="section" style={{ marginTop: 20 }}>
        <div className="section-title">Miembros</div>
        <div className="stack" style={{ marginBottom: 24 }}>
          {[...state.family.parents, ...state.family.children].map(member => (
            <div key={member.id} className="child-card">
              <div className="avatar" style={{ background: member.role === "parent" ? "var(--purple)" : "var(--brand-light)", width: 44, height: 44, fontSize: 22 }}>{member.avatar}</div>
              <div>
                <div style={{ fontWeight: 800 }}>{member.name}</div>
                <div style={{ fontSize: 12, color: "var(--text-2)", textTransform: "capitalize", fontWeight: 600 }}>
                  {member.role === "parent" ? "👑 Padre/Madre" : `🧒 ${member.age} años`}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="section-title">Accesos rápidos</div>
        <div className="stack">
          {[["🔔", "Notificaciones", `${state.notifications.filter(n => !n.read).length} sin leer`],
            ["🛡️", "Privacidad y seguridad", "Configurar"],
            ["📊", "Exportar historial", "Últimos 30 días"]].map(([icon, label, sub]) => (
            <div key={label} className="child-card" style={{ cursor: "pointer" }}>
              <div style={{ fontSize: 24 }}>{icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{label}</div>
                <div style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 600 }}>{sub}</div>
              </div>
              <div style={{ color: "var(--text-2)", fontSize: 18 }}>›</div>
            </div>
          ))}
        </div>
        <button className="btn btn-ghost btn-full" style={{ marginTop: 24 }} onClick={() => dispatch({ type: "LOGOUT" })}>
          Cerrar sesión
        </button>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// SCREENS — CHILD
// ─────────────────────────────────────────────
function ChildDashboard() {
  const { state, dispatch } = useApp();
  const child = state.family.children.find(c => c.id === state.currentUser.id) || state.family.children[0];
  const [tab, setTab] = useState("missions");
  const [modal, setModal] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  const myTasks = state.tasks.filter(t => t.childId === child.id);
  const todayTasks = myTasks.filter(t => t.status !== "approved");
  const doneTasks = myTasks.filter(t => t.status === "approved");

  const handleSubmit = (task) => {
    dispatch({ type: "SUBMIT_TASK", taskId: task.id });
    setCelebrating(true);
    setTimeout(() => { setCelebrating(false); setModal(null); }, 2500);
  };

  return (
    <>
      <div className="app-shell">
        <div className="page-content">
          {tab === "missions" && (
            <>
              <div style={{ background: "linear-gradient(135deg, #FF6B35, #9B5DE5)", padding: "24px 20px 20px", color: "#fff" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, opacity: .8, textTransform: "uppercase" }}>¡Hola, explorador!</div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 28, fontWeight: 800 }}>{child.name} {child.avatar}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, opacity: .8 }}>Saldo actual</div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 32, fontWeight: 800 }}>⏱ {child.screenMinutesBalance}</div>
                    <div style={{ fontSize: 11, opacity: .8 }}>minutos</div>
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,.15)", borderRadius: 12, padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>🔥 Racha: {child.currentStreak} días</span>
                  <div className="streak-row" style={{ gap: 4 }}>
                    {DAYS.slice(0, 5).map((d, i) => (
                      <div key={d} style={{ width: 24, height: 24, borderRadius: 6, background: i < child.currentStreak ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.2)", color: i < child.currentStreak ? "#FF6B35" : "rgba(255,255,255,.7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 900 }}>{d}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="tabs" style={{ paddingTop: 16 }}>
                <button className={`tab ${tab === "missions" ? "active" : ""}`} onClick={() => setTab("missions")}>🎯 Misiones ({todayTasks.length})</button>
                <button className="tab" onClick={() => setTab("done")}>🏆 Logros ({doneTasks.length})</button>
              </div>

              <div className="section">
                {todayTasks.length === 0 && (
                  <div className="empty-state">
                    <div className="empty-state-emoji">🎉</div>
                    <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 22, fontWeight: 800, color: "var(--text)" }}>¡Todo listo!</div>
                    <div className="empty-state-text">Has completado todas tus misiones de hoy</div>
                  </div>
                )}
                <div className="stack">
                  {todayTasks.map(task => (
                    <div key={task.id} className="task-card" onClick={() => { if (task.status === "pending") { setSelectedTask(task); setModal("doTask"); } }}>
                      <div className="task-category-dot" style={{ background: CATEGORIES[task.category]?.color }}>{CATEGORIES[task.category]?.emoji}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="task-title">{task.title}</div>
                        <div className="task-meta">
                          <span className="reward-badge">⏱ +{task.rewardMinutes} min</span>
                          <StatusBadge status={task.status} />
                        </div>
                        {task.status === "rejected" && task.rejectionReason && <div style={{ fontSize: 12, color: "var(--red)", marginTop: 4, fontWeight: 600 }}>💬 {task.rejectionReason}</div>}
                      </div>
                      {task.status === "pending" && <span style={{ fontSize: 22 }}>›</span>}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {tab === "done" && (
            <>
              <div className="page-header" style={{ marginBottom: 16 }}>
                <div><div className="page-title">Mis Logros 🏆</div></div>
                <button className="btn btn-ghost btn-sm" onClick={() => setTab("missions")}>← Volver</button>
              </div>
              <div className="section">
                {doneTasks.length === 0 && <div className="empty-state"><div className="empty-state-emoji">🌟</div><div className="empty-state-text">Completa misiones para ganar logros</div></div>}
                <div className="stack">
                  {doneTasks.map(task => <TaskCard key={task.id} task={task} />)}
                </div>
              </div>
            </>
          )}

          {tab === "rewards" && <ChildRewards child={child} onBack={() => setTab("missions")} />}
        </div>

        <nav className="bottom-nav">
          {[
            ["missions", "🎯", "Misiones"],
            ["done", "🏆", "Logros"],
            ["rewards", "⏱", "Mi tiempo"],
          ].map(([key, icon, label]) => (
            <button key={key} className={`nav-item ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>
              <span className="nav-icon">{icon}</span>
              <span>{label}</span>
            </button>
          ))}
          <button className="nav-item" onClick={() => dispatch({ type: "LOGOUT" })}>
            <span className="nav-icon">🚪</span>
            <span>Salir</span>
          </button>
        </nav>
      </div>

      {modal === "doTask" && selectedTask && (
        <div className="modal-overlay" onClick={() => { if (!celebrating) setModal(null); }}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()}>
            <div className="modal-handle" />
            {celebrating ? (
              <div className="celebrate">
                <div className="celebrate-emoji">🚀</div>
                <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 28, fontWeight: 800, marginTop: 16 }}>¡Misión enviada!</div>
                <div style={{ fontSize: 15, color: "var(--text-2)", marginTop: 8 }}>Esperando que papá/mamá la apruebe 🤞</div>
                <div style={{ fontSize: 32, marginTop: 16 }}>⏱ +{selectedTask.rewardMinutes} min pronto</div>
              </div>
            ) : (
              <>
                <div className="modal-title">{CATEGORIES[selectedTask.category]?.emoji} {selectedTask.title}</div>
                <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: 16, marginBottom: 20 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-2)" }}>{selectedTask.description || "Completa esta misión para ganar tiempo de pantalla."}</div>
                </div>
                <div style={{ background: "var(--brand-light)", borderRadius: 12, padding: "16px", textAlign: "center", marginBottom: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>RECOMPENSA</div>
                  <div style={{ fontFamily: "'Baloo 2', cursive", fontSize: 36, fontWeight: 800, color: "var(--brand)" }}>⏱ +{selectedTask.rewardMinutes} min</div>
                </div>
                {selectedTask.requiresPhoto && (
                  <button className="btn btn-ghost btn-full" style={{ marginBottom: 12 }}>📷 Subir foto (opcional en demo)</button>
                )}
                <button className="btn btn-primary btn-full" style={{ fontSize: 17 }} onClick={() => handleSubmit(selectedTask)}>
                  ¡He terminado! 🎯
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function ChildRewards({ child, onBack }) {
  const { state } = useApp();
  const myTx = state.transactions.filter(t => t.childId === child.id);

  return (
    <>
      <div className="page-header" style={{ marginBottom: 16 }}>
        <div><div className="page-title">Mi Tiempo ⏱</div></div>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>← Volver</button>
      </div>

      <div className="hero-banner" style={{ margin: "0 20px 20px" }}>
        <div className="hero-label">Minutos disponibles</div>
        <div className="hero-value">{child.screenMinutesBalance}</div>
        <div className="hero-sub">¡Sigue así, campeón! 🏆</div>
      </div>

      <div className="section">
        <div className="section-title">Mi historial</div>
        <div className="card">
          {myTx.length === 0 && <div style={{ textAlign: "center", padding: "20px", color: "var(--text-2)", fontWeight: 600 }}>Aún no hay actividad</div>}
          {[...myTx].reverse().map(tx => (
            <div key={tx.id} className="reward-row">
              <div>
                <div style={{ fontWeight: 700 }}>{tx.type === "earned" ? "✅ Ganaste" : "🎮 Canjeaste"}</div>
                <div style={{ fontSize: 12, color: "var(--text-2)" }}>{tx.createdAt}</div>
              </div>
              <div style={{ fontWeight: 900, fontSize: 18, color: tx.minutes > 0 ? "var(--green)" : "var(--red)" }}>
                {tx.minutes > 0 ? "+" : ""}{tx.minutes} min
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// ROOT
// ─────────────────────────────────────────────
export default function GanaPantalla() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      <style>{styles}</style>
      <div className="app-shell">
        {state.screen === "onboarding" && <OnboardingScreen />}
        {state.screen === "parent" && <ParentDashboard />}
        {state.screen === "child" && <ChildDashboard />}
      </div>
    </AppContext.Provider>
  );
}
