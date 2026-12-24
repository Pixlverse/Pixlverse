import React, { useRef } from "react";
import { Phone, kindOf } from "../../components/SiteSketch";

/** Three apps side by side in space; they open out towards the pointer. */
export default function PhoneFan() {
  const ref = useRef(null);
  const lean = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    ref.current.style.setProperty("--x", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
  };
  return (
    <div className="sv-fan" onPointerMove={lean} aria-hidden="true">
      <div ref={ref}>
        {["store", "app", "booking"].map((id) => <Phone key={id} kind={kindOf(id)} name={kindOf(id).sample} />)}
      </div>
    </div>
  );
}
