 "use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
export function HeroVisual(){
 const ref=useRef<HTMLDivElement>(null); const x=useMotionValue(0), y=useMotionValue(0);
 const sx=useSpring(useTransform(y,[-.5,.5],[9,-9]),{stiffness:70,damping:18});
 const sy=useSpring(useTransform(x,[-.5,.5],[-12,12]),{stiffness:70,damping:18});
 return <div ref={ref} className="hero-visual" onMouseMove={e=>{const r=ref.current?.getBoundingClientRect();if(r){x.set((e.clientX-r.left)/r.width-.5);y.set((e.clientY-r.top)/r.height-.5)}}} onMouseLeave={()=>{x.set(0);y.set(0)}}>
  <motion.div className="visual-orbit orbit-one" style={{rotateX:sx,rotateY:sy}}/><motion.div className="visual-orbit orbit-two" style={{rotateX:sy,rotateY:sx}}/>
  <motion.div className="visual-core" style={{x:useSpring(useTransform(x,[-.5,.5],[-10,10])),y:useSpring(useTransform(y,[-.5,.5],[10,-10]))}}><span>M</span><i>✦</i></motion.div>
  <div className="visual-ring ring-a"/><div className="visual-ring ring-b"/>
  <span className="visual-caption cap-a">HUMAN × TECHNOLOGY</span><span className="visual-caption cap-b">FUTURE IN MOTION / 001</span>
  <span className="visual-cross cross-a">+</span><span className="visual-cross cross-b">+</span>
 </div>
}
