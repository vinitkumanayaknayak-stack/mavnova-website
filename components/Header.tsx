 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { navigation } from "@/lib/site";
import { useTheme } from "./ThemeProvider";
import { BrandMark } from "./BrandMark";

export function Header(){
 const path=usePathname(); const [open,setOpen]=useState(false); const {theme,toggle}=useTheme();
 return <header className="header">
  <Link href="/" className="brand-lockup" aria-label="MAVNOVA home"><BrandMark/><span>MAVNOVA</span></Link>
  <nav className={`nav ${open?"nav-open":""}`}>{navigation.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} className={path===n.href?"active":""}>{n.label}</Link>)}</nav>
  <div className="header-tools"><button className="theme-button" onClick={toggle} aria-label="Toggle colour theme">{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>}<span>{theme==="dark"?"Light":"Dark"}</span></button><Link href="/contact" className="nav-cta">Let's talk <ArrowUpRight size={15}/></Link><button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>
 </header>
}
