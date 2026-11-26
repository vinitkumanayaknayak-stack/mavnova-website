 "use client";
import { motion } from "framer-motion";
import { Watermark } from "./Watermark";
export function PageShell({children}:{children:React.ReactNode}){
 return <><Watermark/><motion.main initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55,ease:[.22,1,.36,1]}} className="page-main">{children}</motion.main></>
}
