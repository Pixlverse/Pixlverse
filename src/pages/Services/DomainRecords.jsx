import React, { useState } from "react";

/** Type a name and see what we set up behind it. Sample values throughout. */
export default function DomainRecords({ points }) {
  const [typed, setTyped] = useState("");
  const name = typed.toLowerCase().replace(/[^a-z0-9-]/g, "") || "yourbusiness";
  const values = [
    `${name}.in`,
    `www  CNAME  ${name}.in`,
    `${name}.in  A  203.0.113.10`,
    `https://${name}.in`,
  ];
  return (
    <div className="sv-dns">
      <label>
        <span>Try your name</span>
        <span className="sv-dns-field">
          <input
            type="text"
            value={typed}
            maxLength={22}
            placeholder="yourbusiness"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            onChange={(e) => setTyped(e.target.value)}
          />
          <b>.in</b>
        </span>
      </label>
      <ol>
        {points.map((p, i) => (
          <li key={p} style={{ "--i": i }}>
            <span>{p}</span>
            <code key={name}>{values[i]}</code>
          </li>
        ))}
      </ol>
      <small>Sample records. We check availability before you register.</small>
    </div>
  );
}
