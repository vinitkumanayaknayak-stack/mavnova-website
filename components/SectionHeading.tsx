export function SectionHeading({eyebrow,title,accent,description}:{eyebrow:string;title:string;accent?:string;description?:string}) {
 return <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot"/> {eyebrow}</div><h2>{title} {accent&&<em>{accent}</em>}</h2></div>{description&&<p>{description}</p>}</div>;
}
