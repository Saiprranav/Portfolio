"use client";

export function PrintButton() {
  return (
    <button className="btn solid" onClick={() => print()}>
      Print or save as PDF
    </button>
  );
}
