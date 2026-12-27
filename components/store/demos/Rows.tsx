export function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="st-rows">
      {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd className="mono">{value}</dd></div>)}
    </dl>
  );
}
