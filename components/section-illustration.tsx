const symbols: Record<string, string> = {
  book: 'M4 5q4-2 8 1 4-3 8-1v13q-4-2-8 1-4-3-8-1zM12 6v13',
  people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19v-2a6 6 0 0 1 12 0v2zM16 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5',
  building: 'M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 10h1m4 0h1',
  art: 'M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4 2 2 0 0 1 1-4h2a3 3 0 0 0 3-3c-1-4-5-7-9-7zM7 10h.1M11 7h.1M16 8h.1',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5m-9 6h3m3 0h3m-9 3h3',
  document: 'M6 3h9l4 4v14H6zM15 3v5h4M9 12h7m-7 4h5',
  search: 'M10 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM14 14l7 7',
}

function symbolFor(title: string) {
  if (/facilit|campus|school|building|classroom/i.test(title)) return 'building'
  if (/teacher|faculty|family|student|life|team|respect/i.test(title)) return 'people'
  if (/gallery|art|creative|culture/i.test(title)) return 'art'
  if (/event|calendar|schedule|notice/i.test(title)) return 'calendar'
  if (/exam|syllabus|document|admission|apply|certificate/i.test(title)) return 'document'
  if (/search|question|curiosity/i.test(title)) return 'search'
  return 'book'
}

export function SectionIllustration({ title }: { title: string }) {
  return <svg aria-hidden="true" viewBox="0 0 100 76" className="h-16 w-24 shrink-0 text-brand" fill="none">
    <circle cx="47" cy="38" r="30" fill="#d9eb79" />
    <g className="value-float" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="25" y="15" width="44" height="46" rx="9" fill="#fffdf7" />
      <g transform="translate(34 24) scale(1.15)"><path d={symbols[symbolFor(title)]} /></g>
    </g>
    <path d="M77 13v10m-5-5h10M12 53v7m-3.5-3.5h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
}
