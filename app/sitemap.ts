import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base="https://www.mavnova.in";
 return ["","about","innovation","experiences","collaborations","community","leadership","contact"].map(p=>({url:p?`${base}/${p}`:base,lastModified:new Date()}));
}
