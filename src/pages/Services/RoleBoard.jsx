import React, { useState } from "react";
import { Desk, kindOf } from "../../components/SiteSketch";

const BASE = kindOf("dashboard");
/* the same system, as each person who signs in would see it (sample data) */
const ROLES = [
  { ...BASE, role: "The owner", title: () => "Is the business healthy?", links: ["Revenue", "Teams", "Reports"], action: "Export report",
    figures: [["£48.2k", "this month"], ["+12%", "on last month"], ["3", "need attention"]],
    rows: [["North branch", "Ahead of plan"], ["City branch", "On plan"], ["South branch", "Needs a look"]] },
  { ...BASE, role: "The team", title: () => "What needs doing now?", links: ["Orders", "Drivers", "Stock"], action: "New order",
    figures: [["24", "to pack"], ["9", "on the road"], ["18 min", "average wait"]],
    chart: "M0 20C20 26 36 58 60 54S94 22 118 30 150 64 176 56 214 14 240 22 280 50 300 40" },
  { ...BASE, role: "A customer", title: () => "Where is my order?", links: ["Orders", "Invoices", "Help"], action: "Order again",
    figures: [["14:20", "arriving"], ["2 stops", "before you"], ["£86", "paid"]],
    chart: "M0 72C40 70 60 68 90 60S140 46 170 44 220 30 250 22 285 8 300 8",
    rows: [["Packed", "11:05"], ["Picked up", "12:40"], ["Out for delivery", "13:15"]] },
];

/** One web app, seen by whoever is signed in. */
export default function RoleBoard() {
  const [at, setAt] = useState(0);
  return (
    <div className="sv-roles">
      <div role="group" aria-label="See it as">
        <span>See it as</span>
        {ROLES.map((r, i) => (
          <button key={r.role} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{r.role}</button>
        ))}
      </div>
      <div aria-hidden="true"><Desk kind={ROLES[at]} id={ROLES[at].role} name={BASE.sample} /></div>
      <p>An example with sample data.</p>
    </div>
  );
}
