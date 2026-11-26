import Link from "next/link";
import { ArrowDown, ArrowUpRight, BrainCircuit, GraduationCap, Network, Sparkles } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export default function Home(){
 return <PageShell>
  <section className="home-hero" id="top"><div className="hero-grid-bg"/><div className="hero-copy">
   <div className="eyebrow"><span className="eyebrow-dot"/> AN INNOVATION ECOSYSTEM</div>
   <h1>THE FUTURE<br/>ISN'T <em>WAITING.</em><br/><span>IT'S OURS TO BUILD.</span></h1>
   <p>We bring technology, people and possibility together — turning curiosity into capability and bold ideas into meaningful progress.</p>
   <div className="hero-buttons"><Link className="button button-primary" href="/about">Discover MAVNOVA <ArrowUpRight size={16}/></Link><Link className="button button-ghost" href="/innovation">Explore our worlds <ArrowDown size={15}/></Link></div>
   <div className="hero-meta"><span>INNOVATE · ELEVATE · TRANSCEND</span><span>EST. TO EXPLORE WHAT'S NEXT</span></div>
  </div><HeroVisual/><div className="hero-bottom-note">SCROLL TO DISCOVER <span>↓</span></div></section>
  <section className="ticker"><div>THINK FORWARD <b>✳</b> BUILD BOLD <b>✳</b> LEARN TOGETHER <b>✳</b> MAKE AN IMPACT <b>✳</b> THINK FORWARD <b>✳</b> BUILD BOLD <b>✳</b></div></section>
  <section className="content-section home-intro"><SectionHeading eyebrow="01 / THE MAVNOVA IDEA" title="NOT HERE TO FOLLOW" accent="THE FUTURE." description="MAVNOVA is an emerging innovation ecosystem at the intersection of technology, education and human potential."/><Reveal className="intro-statement"><span>OUR BELIEF</span><p>The future becomes more accessible when people have the space, tools and confidence to <em>build it themselves.</em></p><Link href="/about" className="inline-link">Our story <ArrowUpRight size={15}/></Link></Reveal></section>
  <section className="content-section worlds-section"><SectionHeading eyebrow="02 / OUR FRONTIERS" title="THREE WORLDS." accent="ONE DIRECTION." description="A connected ecosystem designed to make innovation approachable, practical and collaborative."/><div className="feature-grid">
   <Reveal className="feature-card"><div className="feature-icon"><BrainCircuit size={28}/></div><span>01 / INTELLIGENCE</span><h3>AI & EMERGING TECH</h3><p>Explore emerging tools and technologies through practical, human-centred learning.</p><Link href="/innovation">Explore <ArrowUpRight size={15}/></Link></Reveal>
   <Reveal className="feature-card"><div className="feature-icon"><GraduationCap size={28}/></div><span>02 / EXPERIENCE</span><h3>LEARNING BY DOING</h3><p>Workshops and experiences that turn complex concepts into confidence and capability.</p><Link href="/experiences">Explore <ArrowUpRight size={15}/></Link></Reveal>
   <Reveal className="feature-card"><div className="feature-icon"><Network size={28}/></div><span>03 / ECOSYSTEM</span><h3>PEOPLE & PARTNERSHIPS</h3><p>Connect students, institutions, creators and innovators around shared possibilities.</p><Link href="/collaborations">Explore <ArrowUpRight size={15}/></Link></Reveal>
  </div></section>
  <section className="statement-band"><div className="eyebrow">THE MAVNOVA MINDSET</div><h2>INNOVATE.<br/><em>ELEVATE.</em><br/>TRANSCEND.</h2><p>Curiosity deserves a platform. Ideas deserve a chance. And tomorrow deserves builders.</p><Link className="button button-light" href="/community">Find your place <ArrowUpRight size={16}/></Link></section>
  <section className="content-section final-cta"><Reveal><div className="eyebrow">YOUR NEXT MOVE STARTS HERE</div><h2>HAVE A BIG IDEA?<br/><em>LET'S BUILD.</em></h2><p>Bring a question, a challenge or a collaboration idea. Let's explore what's possible together.</p><Link className="button button-primary" href="/contact">Start a conversation <ArrowUpRight size={16}/></Link></Reveal></section>
 </PageShell>
}
