export type Design = "chalk" | "folio" | "signal";

export const designs = [
  { id: "chalk", name: "01 / Chalk", description: "The talk palette, after dark. Chalk-white type, blue links and a graph drawn across the page." },
  { id: "folio", name: "02 / Folio", description: "An academic folio with generous margins, serif typography and coloured annotations on white." },
  { id: "signal", name: "03 / Signal", description: "A graphic split composition: charcoal masthead, oversized type and sharp bands of colour." },
] as const;

export function DesignBar({ design, activities = false }: { design: Design; activities?: boolean }) {
  return <aside className="design-bar" aria-label="Design comparison">
    <a className="design-index-link" href="/designs">Design studies</a>
    <nav aria-label="Choose a design">{designs.map(item => <a key={item.id} href={`/designs/${item.id}${activities ? "/activities" : ""}`} aria-current={design === item.id ? "page" : undefined}>{item.name}</a>)}</nav>
    <a className="design-original" href={activities ? "/activities" : "/"}>Current site ↗</a>
  </aside>;
}

// A decorative schematic, rather than a claim about a particular theorem.
export function GraphSketch() {
  const points = [[35,120],[100,35],[155,145],[240,55],[285,190],[380,105],[435,240],[335,310],[205,285],[105,340],[35,245]];
  const edges = [[0,1],[0,2],[0,10],[1,2],[1,3],[2,3],[2,4],[2,8],[2,10],[3,4],[3,5],[4,5],[4,6],[4,7],[4,8],[5,6],[6,7],[7,8],[8,9],[9,10],[8,10]];
  return <svg className="graph-sketch" viewBox="0 0 480 390" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.5">{edges.map(([a,b]) => <path key={`${a}-${b}`} d={`M${points[a].join(",")} L${points[b].join(",")}`} />)}</g>
    <path className="graph-loop" d="M12 100 C10 0 250 -15 270 65 S340 240 255 295 S70 300 12 240 Z" strokeWidth="2" strokeDasharray="7 9" />
    {points.map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i === 2 || i === 4 ? 7 : 4} className={`graph-node graph-node-${i % 3}`} />)}
  </svg>;
}
