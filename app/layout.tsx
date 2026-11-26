import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
 title: {default:"MAVNOVA — Innovate. Elevate. Transcend.",template:"%s | MAVNOVA"},
 description:"MAVNOVA brings together AI, emerging technology, learning and people to build what comes next.",
 icons:{icon:"/images/mavnova-official-logo.jpeg"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" data-theme="dark"><body><ThemeProvider><Header/>{children}<Footer/></ThemeProvider></body></html>;
}
