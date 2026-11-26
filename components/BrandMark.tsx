import Image from "next/image";
export function BrandMark({className=""}:{className?:string}) {
  return <span className={`brand-mark ${className}`}><Image src="/images/mavnova-official-logo.jpeg" alt="MAVNOVA official logo" width={1600} height={872} priority /></span>;
}
