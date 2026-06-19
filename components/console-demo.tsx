"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Bell, Braces, ChevronRight, CircleUserRound, Database, FolderClosed, Home, KeyRound, Radio, Search, Settings2 } from "lucide-react";
import { Logo } from "./logo";

const rows = [
  ["Maya Chen", "maya@acme.dev", "Pro", "Active"],
  ["Noah Williams", "noah@linear.dev", "Pro", "Active"],
  ["Ishaan Gupta", "ishaan@orbit.ai", "Free", "Active"],
  ["Sofia Rossi", "sofia@north.co", "Team", "Invited"],
];

export function ConsoleDemo() {
  const [live, setLive] = useState(1248);
  useEffect(() => {
    const timer = setInterval(() => setLive((value) => value + Math.ceil(Math.random() * 3)), 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div className="console-shell" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>
      <div className="console-top">
        <div className="traffic"><i /><i /><i /></div>
        <span>console.dataknit.in</span>
        <div className="top-icons"><Search size={13} /><Bell size={13} /><CircleUserRound size={15} /></div>
      </div>
      <div className="console-body">
        <aside className="console-side">
          <Logo compact />
          {[Home, Database, KeyRound, Braces, FolderClosed, Radio, Activity].map((Icon, i) => <button key={i} className={i === 1 ? "active" : ""}><Icon size={16} /></button>)}
          <button className="side-last"><Settings2 size={16} /></button>
        </aside>
        <main className="console-main">
          <div className="breadcrumbs"><span>Acme Inc.</span><ChevronRight /><span>Frontend</span><ChevronRight /><strong>Database</strong></div>
          <div className="console-heading"><div><h3>Database</h3><p>Manage your data, schemas and relationships.</p></div><button>+ New table</button></div>
          <div className="metrics">
            <div><span>Database size</span><b>2.48 GB</b><small><em>+12.5%</em> this month</small></div>
            <div><span>API requests</span><b>{live.toLocaleString()}</b><small><em>+8.2%</em> this week</small></div>
            <div><span>Avg. response</span><b>38 ms</b><small><em>−14.1%</em> faster</small></div>
          </div>
          <div className="table-card">
            <div className="table-bar"><div><b>users</b><span>12,480 rows</span></div><button>⋯</button></div>
            <div className="data-table">
              <div className="data-row table-head"><span>name</span><span>email</span><span>plan</span><span>status</span></div>
              {rows.map((row, i) => <div className="data-row" key={i}>{row.map((cell, j) => <span key={j} className={j === 3 ? cell.toLowerCase() : ""}>{cell}</span>)}</div>)}
            </div>
          </div>
        </main>
      </div>
    </motion.div>
  );
}
