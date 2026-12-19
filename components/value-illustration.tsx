export function ValueIllustration({ index }: { index: number }) {
  return <div className="overflow-hidden bg-brand/10 px-6 py-3">
    <svg viewBox="0 0 240 110" className="mx-auto h-24 w-full max-w-64 text-brand" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="120" cy="55" r="43" fill="#d9eb79" stroke="none" />
      {index === 0 ? <>
        <g className="value-float"><circle cx="110" cy="47" r="21" fill="#fffdf7" /><path d="m126 63 19 20" strokeWidth="7" /><path d="M99 46q2-10 12-11" /></g>
        <path d="M158 26v12m-6-6h12M74 68v8m-4-4h8" />
      </> : index === 1 ? <>
        <g className="value-float"><path d="M75 29h53q9 0 9 9v18q0 9-9 9h-24l-13 11V65H75q-8 0-8-9V38q0-9 8-9z" fill="#fffdf7" /><path d="M82 43h39m-39 9h25" /></g>
        <path d="M144 45h15q10 0 10 10v13q0 8-9 8h-5v10l-13-10h-12" fill="#91b5a5" />
      </> : <>
        <path d="M78 42h76v43H78z" fill="#91b5a5" />
        <g className="value-float"><rect x="92" y="23" width="49" height="52" rx="5" fill="#fffdf7" /><path d="m102 39 4 4 7-8m-11 20 4 4 7-8m7-12h12m-12 16h12" /></g>
        <path d="M70 85h92" />
      </>}
    </svg>
  </div>
}
