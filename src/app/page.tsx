"use client";

import { useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowDownRight, ArrowUpRight, Bell, Building2,
  CalendarClock, CheckCircle2, ChevronDown, ChevronRight, CircleHelp,
  ClipboardList, Clock3, FileCheck2, Files, Gauge, LayoutDashboard,
  LifeBuoy, ListFilter, Menu, Monitor, MoreHorizontal, Plus, Search,
  Server, Settings, ShieldCheck, Ticket, Users, X
} from "lucide-react";
import { banks, products, tasks, tickets } from "@/lib/demo-data";

type Section = "Overview" | "Banks" | "Tasks" | "DN Tickets" | "Products" | "Servers & Licenses" | "Fixes & Solutions" | "Knowledge Base" | "Team" | "Reports";
const nav: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard }, { label: "Banks", icon: Building2 },
  { label: "Tasks", icon: ClipboardList }, { label: "DN Tickets", icon: Ticket },
  { label: "Products", icon: Monitor }, { label: "Servers & Licenses", icon: Server },
  { label: "Fixes & Solutions", icon: FileCheck2 }, { label: "Knowledge Base", icon: Files },
  { label: "Team", icon: Users }, { label: "Reports", icon: Activity }
];

function Status({ value }: { value: string }) {
  const cls = value.toLowerCase().replaceAll(" ", "-");
  return <span className={`status ${cls}`}><i />{value}</span>;
}
function Avatar({ name, tone = "blue" }: { name: string; tone?: string }) {
  return <span className={`avatar ${tone}`}>{name.split(" ").map(p => p[0]).join("").slice(0, 2)}</span>;
}

export default function Home() {
  const [section, setSection] = useState<Section>("Overview");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const filteredTickets = useMemo(() => tickets.filter(t => [t.id, t.title, t.bank, t.product].join(" ").toLowerCase().includes(query.toLowerCase())), [query]);

  return <main className="app-shell">
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="brand"><div className="brand-mark">R</div><div><strong>RAYA</strong><small>BANKING SOLUTIONS</small></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace"><span className="workspace-dot"/> INTERNAL WORKSPACE <ChevronDown size={14}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(({ label, icon: Icon }) => <button key={label} className={section === label ? "nav-item active" : "nav-item"} onClick={() => { setSection(label); setMobileOpen(false); }}><Icon size={18}/><span>{label}</span>{label === "DN Tickets" && <b className="nav-count">4</b>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>Need a hand?</strong><p>Find guides and team resources.</p><button onClick={() => setSection("Knowledge Base")}>Open knowledge base <ChevronRight size={13}/></button></div><button className="nav-item"><Settings size={18}/>Settings</button><div className="profile"><Avatar name="Ahmed Maher"/><div><strong>Ahmed Maher</strong><small>Technical Lead</small></div><MoreHorizontal size={18}/></div></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <strong>{section}</strong></div><div className="top-actions"><span className="today"><CalendarClock size={15}/> Wed, Dec 09, 2026</span><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-user"><Avatar name="Ahmed Maher"/><span>Ahmed Maher</span><ChevronDown size={14}/></div></div></header>
      <div className="content">
        <div className="page-heading"><div><div className="eyebrow">BANKING OPERATIONS / {section.toUpperCase()}</div><h1>{section === "Overview" ? "Good afternoon, Ahmed" : section}</h1><p>{section === "Overview" ? "Here’s what’s happening across your banking operations today." : "Manage and track your team's banking operations in one place."}</p></div><button className="primary-btn" onClick={() => setSection(section === "Overview" ? "Tasks" : section)}><Plus size={17}/> {section === "Overview" ? "New task" : "Add new"}</button></div>

        {section === "Overview" ? <>
          <div className="metric-grid">
            <Metric label="Active Banks" value="12" detail="Across Egypt" icon={<Building2/>} trend="2 projects this month" positive/>
            <Metric label="Open DN Tickets" value="18" detail="4 awaiting DN response" icon={<Ticket/>} trend="3 updated today"/>
            <Metric label="Pending Tasks" value="07" detail="3 due this week" icon={<ClipboardList/>} trend="2 overdue" warning/>
            <Metric label="Licenses Expiring" value="03" detail="Within next 30 days" icon={<ShieldCheck/>} trend="Action required" warning/>
          </div>
          <div className="dashboard-grid">
            <section className="panel tasks-panel"><PanelTitle title="Priority tasks" subtitle="Tasks that need your attention" action="View all" onClick={() => setSection("Tasks")}/><div className="task-list">{tasks.slice(0,4).map((task,i)=><div className="task-row" key={task.title}><span className={`task-priority ${task.priority.toLowerCase()}`}/><div className="task-main"><strong>{task.title}</strong><small>{task.bank}</small></div><div className="task-owner"><Avatar name={task.owner}/><span>{task.owner}</span></div><div className="task-due"><small>Due</small><strong>{task.due}</strong></div><Status value={task.status}/></div>)}</div></section>
            <section className="panel tickets-panel"><PanelTitle title="Recent DN tickets" subtitle="Latest support activity" action="View all" onClick={() => setSection("DN Tickets")}/><div className="ticket-list">{tickets.slice(0,4).map(t=><div className="ticket-row" key={t.id}><div className="ticket-id">{t.id}</div><strong>{t.title}</strong><small>{t.bank} · {t.product}</small><div className="ticket-foot"><Status value={t.status}/><span>{t.updated}</span></div></div>)}</div></section>
            <section className="panel banks-panel"><PanelTitle title="Bank portfolio" subtitle="Selected institutions" action="All banks" onClick={() => setSection("Banks")}/><div className="bank-list">{banks.slice(0,5).map(b=><div className="bank-row" key={b.short}><div className={`bank-logo ${b.color}`}>{b.short}</div><div className="bank-main"><strong>{b.name}</strong><small>{b.projects} projects · {b.openTickets} open tickets</small></div><Status value={b.status}/><ChevronRight size={15}/></div>)}</div></section>
            <section className="panel products-panel"><PanelTitle title="Product landscape" subtitle="Installed product versions" action="Manage" onClick={() => setSection("Products")}/><div className="product-list">{products.map(p=><div className="product-row" key={p.name}><div className="product-icon"><Monitor size={18}/></div><div><strong>{p.name}</strong><small>{p.category}</small></div><span className="version">{p.version}</span></div>)}</div><div className="panel-note"><Activity size={15}/> Version inventory is demo data until connected to Supabase.</div></section>
          </div>
        </> : <section className="panel section-panel">
          <div className="section-toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={section === "DN Tickets" ? "Search ticket, bank or product..." : `Search ${section.toLowerCase()}...`}/></div><button className="filter-btn"><ListFilter size={16}/> Filters</button><button className="filter-btn"><Plus size={16}/> Add record</button></div>
          {section === "Banks" && <div className="table-wrap"><table><thead><tr><th>Bank</th><th>Projects</th><th>Open tickets</th><th>Status</th></tr></thead><tbody>{banks.map(b=><tr key={b.short}><td><div className="table-bank"><span className={`bank-logo small ${b.color}`}>{b.short}</span><strong>{b.name}</strong></div></td><td>{b.projects}</td><td>{b.openTickets}</td><td><Status value={b.status}/></td></tr>)}</tbody></table></div>}
          {section === "DN Tickets" && <div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Bank / Product</th><th>Owner</th><th>Last updated</th><th>Status</th></tr></thead><tbody>{filteredTickets.map(t=><tr key={t.id}><td><strong className="ticket-id">{t.id}</strong><small className="cell-sub">{t.title}</small></td><td>{t.bank}<small className="cell-sub">{t.product}</small></td><td>{t.owner}</td><td>{t.updated}</td><td><Status value={t.status}/></td></tr>)}</tbody></table>{filteredTickets.length===0&&<div className="empty">No matching tickets found.</div>}</div>}
          {section === "Tasks" && <div className="table-wrap"><table><thead><tr><th>Task</th><th>Bank</th><th>Owner</th><th>Due date</th><th>Priority</th><th>Status</th></tr></thead><tbody>{tasks.map(t=><tr key={t.title}><td><strong>{t.title}</strong></td><td>{t.bank}</td><td>{t.owner}</td><td>{t.due}</td><td><span className={`priority-text ${t.priority.toLowerCase()}`}>{t.priority}</span></td><td><Status value={t.status}/></td></tr>)}</tbody></table></div>}
          {section === "Products" && <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Current version</th><th>Bank coverage</th></tr></thead><tbody>{products.map(p=><tr key={p.name}><td><strong>{p.name}</strong></td><td>{p.category}</td><td><span className="version">{p.version}</span></td><td>{p.banks} banks</td></tr>)}</tbody></table></div>}
          {!["Banks","DN Tickets","Tasks","Products"].includes(section) && <div className="coming-soon"><div className="coming-icon"><Gauge size={25}/></div><h3>{section} workspace</h3><p>This module is included in the platform structure. Its data forms, permissions and Supabase workflows are part of the next implementation milestone.</p><span>Module scaffolded · Demo mode</span></div>}
        </section>}
        <footer>© 2026 RAYA Banking Solutions <span>Internal use only <i/> All activity should be auditable</span></footer>
      </div>
    </section>
  </main>;
}

function Metric({label,value,detail,icon,trend,positive=false,warning=false}:{label:string;value:string;detail:string;icon:React.ReactNode;trend:string;positive?:boolean;warning?:boolean}) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-icon">{icon}</span></div><div className="metric-value">{value}</div><div className="metric-detail">{detail}</div><div className={`metric-trend ${warning?"warning":positive?"positive":""}`}>{warning?<AlertCircle size={14}/>:positive?<ArrowUpRight size={14}/>:<ArrowDownRight size={14}/>} {trend}</div></div>;
}
function PanelTitle({title,subtitle,action,onClick}:{title:string;subtitle:string;action:string;onClick:()=>void}) {
  return <div className="panel-title"><div><h2>{title}</h2><p>{subtitle}</p></div><button onClick={onClick}>{action} <ChevronRight size={14}/></button></div>;
}
