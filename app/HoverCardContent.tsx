import type {ReactNode} from "react";

// Adapted from Ryan Mulligan's MIT-licensed Card Hover Interactions.
export default function HoverCardContent({title,copy,children}:{title:string;copy:string;children?:ReactNode}){
 return <div className="aurora-hover-content"><span className="aurora-hover-title">{title}</span><span className="aurora-hover-copy">{copy}</span>{children&&<span className="aurora-hover-action">{children}</span>}</div>;
}
