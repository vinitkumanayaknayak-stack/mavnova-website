import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "./PageShell";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Item={number:string;title:string;body:string};
export function ContentPage({number,eyebrow,title,accent,lead,items,cta="Let's build what's next."}:{number:string;eyebrow:string;title:string;accent:string;lead:string;items:Item[];cta?:string}){
 return <PageShell><section className="inner-hero"><div className="eyebrow"><span className="eyebrow-dot"/>{number} / {eyebrow}</div><h1>{title}<br/><em>{accent}</em></h1><p>{lead}</p><div className="inner-hero-index">MAVNOVA / {number}</div></section>
 <section className="content-section inner-content"><SectionHeading eyebrow="THE WAY WE THINK" title="BUILT AROUND" accent="POSSIBILITY." description="We focus on practical exploration, meaningful connections and ideas that can move beyond the page."/><div className="detail-grid">{items.map(i=><Reveal key={i.number} className="detail-card"><span>{i.number}</span><h3>{i.title}</h3><p>{i.body}</p></Reveal>)}</div></section>
 <section className="inner-cta"><div className="eyebrow">THE NEXT CHAPTER</div><h2>{cta}</h2><Link href="/contact" className="button button-primary">Talk to MAVNOVA <ArrowUpRight size={16}/></Link></section></PageShell>
}
