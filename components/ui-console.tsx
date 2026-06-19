import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, MoreHorizontal } from "lucide-react";

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description: string; actions?: ReactNode }) {
  return <div className="page-header"><div>{eyebrow && <span>{eyebrow}</span>}<h1>{title}</h1><p>{description}</p></div>{actions && <div className="page-actions">{actions}</div>}</div>;
}

export function StatCard({ label, value, change, positive = true, detail }: { label: string; value: string; change?: string; positive?: boolean; detail?: string }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><button><MoreHorizontal /></button></div><b>{value}</b>{change && <small className={positive ? "positive" : "negative"}>{positive ? <ArrowUpRight /> : <ArrowDownRight />}{change} <em>{detail}</em></small>}</div>;
}

export function Sparkline({ values, color = "#26b77e" }: { values: number[]; color?: string }) {
  const max = Math.max(...values); const min = Math.min(...values); const points = values.map((v,i) => `${(i/(values.length-1))*100},${36-((v-min)/(max-min||1))*32}`).join(" ");
  return <svg className="sparkline" viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>;
}

export function Badge({ children, tone = "green" }: { children: ReactNode; tone?: "green"|"blue"|"amber"|"red"|"gray" }) { return <span className={`console-badge ${tone}`}>{children}</span>; }
