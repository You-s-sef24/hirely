export default function Badge({ logo, value }) {
  return (
    <span className="text-sm flex items-center justify-center gap-1 rounded-4xl px-3 py-1 bg-zinc-100">
      {logo}
      {value}
    </span>
  );
}
