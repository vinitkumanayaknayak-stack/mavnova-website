import Link from "next/link";
import { ArrowUpRight, Linkedin, Mail, Phone } from "lucide-react";
import { founder } from "@/lib/site";
import { BrandMark } from "./BrandMark";
export function Footer(){return <footer className="footer">
 <div className="footer-main"><div><Link href="/" className="brand-lockup footer-brand"><BrandMark/><span>MAVNOVA</span></Link><p>INNOVATE. ELEVATE. TRANSCEND.</p></div><div className="footer-col"><b>EXPLORE</b><Link href="/about">About</Link><Link href="/innovation">Innovation</Link><Link href="/experiences">Experiences</Link><Link href="/collaborations">Collaborations</Link></div><div className="footer-col"><b>CONNECT</b><Link href="/community">Community</Link><Link href="/leadership">Leadership</Link><Link href="/contact">Contact</Link><a href={founder.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a></div><div className="footer-col"><b>GET IN TOUCH</b><a href={`mailto:${founder.email}`}><Mail size={14}/>{founder.email}</a><a href={`tel:${founder.phoneLink}`}><Phone size={14}/>{founder.phone}</a></div></div>
 <div className="footer-bottom"><span>© {new Date().getFullYear()} MAVNOVA. ALL RIGHTS RESERVED.</span><span>INNOVATE · ELEVATE · TRANSCEND</span><a href="#top">BACK TO TOP ↑</a></div>
 </footer>}
