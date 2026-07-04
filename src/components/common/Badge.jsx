import { ST } from "../../data/mock-data";

export default function Badge({ status }) {
  const s = ST[status] || ST.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-pill text-xs font-semibold animate-fade-in ${s.text} ${s.bg}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.dot}`} />
      {s.label}
    </span>
  );
}
