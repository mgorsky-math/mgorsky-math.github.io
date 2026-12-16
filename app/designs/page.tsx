import { designs } from "./DesignElements";
import Link from "next/link";

export default function Designs() {
  return <main className="design-gallery">
    <Link href="/">← Current website</Link>
    <p className="gallery-kicker">Maximilian Gorsky / Website studies</p>
    <h1>A little more<br /><em>character.</em></h1>
    <p className="gallery-intro">Three directions, the same research. Explore each complete profile and its activities page, or switch between designs using the bar at the top.</p>
    <div className="gallery-palette" aria-label="Colours sampled from your talk slides">{["#302f30", "#fcfcfc", "#58b1ff", "#f59a23", "#ff1493", "#80d85b"].map(colour => <span key={colour} style={{ background: colour }} title={colour} />)}<small>From your talks</small></div>
    <div className="gallery-grid">{designs.map(item => <a href={`/designs/${item.id}`} className={`gallery-card gallery-${item.id}`} key={item.id}>
      <div className="gallery-sample"><span>Maximilian Gorsky</span><strong>Research on the<br /><em>structure<br />of graphs.</em></strong><i /><i /><i /></div>
      <h2>{item.name}</h2><p>{item.description}</p><b>Explore design ↗</b>
    </a>)}</div>
    <p className="gallery-note">Design previews · Existing text, publications, links and photographs retained.</p>
  </main>;
}
