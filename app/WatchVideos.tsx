"use client";

import {useEffect,useRef,useState} from "react";
import {ChevronLeft,ChevronRight,Pause,Play} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card} from "@/components/ui/card";
import {translateText,type Language} from "./i18n";
import {filmOffset,filmPose} from "./watch-film-layout";
import "./watch-films.css";

export const watchVideos=Array.from({length:9},(_,index)=>({src:`/products/watch-films/film-${index+1}.mp4`,poster:`/products/watch-films/film-${index+1}.webp`}));

export default function WatchVideos({language}:{language:Language}){
 const t=(text:string)=>translateText(text,language),rtl=language==="ar";
 const root=useRef<HTMLElement>(null),video=useRef<HTMLVideoElement>(null),touch=useRef<{x:number;y:number}|null>(null),requestedPlay=useRef(false);
 const [active,setActive]=useState(0),[near,setNear]=useState(false),[paused,setPaused]=useState(false);
 const move=(delta:number)=>{setActive(current=>(current+delta+watchVideos.length)%watchVideos.length);setPaused(false);};
 useEffect(()=>{const element=root.current;if(!element)return;const observer=new IntersectionObserver(([entry])=>setNear(entry.isIntersecting),{rootMargin:"150px"});observer.observe(element);return()=>observer.disconnect();},[]);
 useEffect(()=>{if(!near)return;let cancelled=false;const tweens:{kill:()=>void}[]=[];import("gsap").then(({gsap})=>{if(cancelled||!root.current)return;const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;root.current.querySelectorAll<HTMLElement>(".film-card").forEach((element,index)=>{tweens.push(gsap.to(element,{x:0,...filmPose(filmOffset(index,active,watchVideos.length),rtl),duration:reduced?0:.75,ease:"power3.inOut",overwrite:"auto",force3D:true}));});});return()=>{cancelled=true;tweens.forEach(tween=>tween.kill());};},[active,near,rtl]);
 useEffect(()=>{const element=video.current;if(!element)return;if(!near||paused){element.pause();return;}if(!requestedPlay.current&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){element.pause();setPaused(true);return;}element.muted=true;element.play().catch(()=>setPaused(true));},[active,near,paused]);
 useEffect(()=>{const stop=()=>{if(document.hidden){video.current?.pause();setPaused(true);}};document.addEventListener("visibilitychange",stop);return()=>document.removeEventListener("visibilitychange",stop);},[]);
 return <section id="watch-videos" className="watch-films" ref={root} aria-labelledby="watch-video-title">
  <header className="film-heading"><span className="eyebrow">AURORA ATELIER · FILMS</span><h2 id="watch-video-title">{t("The watch in motion")}</h2><p>{t("Explore every angle in our original videos.")}</p></header>
  <div className="film-carousel" role="region" aria-roledescription="carousel" aria-label={t("Watch videos")} tabIndex={0} onKeyDown={event=>{if(event.target!==event.currentTarget)return;if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();move((event.key==="ArrowRight"?1:-1)*(rtl?-1:1));}}} onTouchStart={event=>{touch.current={x:event.touches[0].clientX,y:event.touches[0].clientY};}} onTouchEnd={event=>{if(!touch.current)return;const dx=event.changedTouches[0].clientX-touch.current.x,dy=event.changedTouches[0].clientY-touch.current.y;touch.current=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move((dx<0?1:-1)*(rtl?-1:1));}}>
   <Button type="button" variant="outline" size="icon" className="film-arrow film-arrow-left" aria-label={t(rtl?"Next video":"Previous video")} onClick={()=>move(rtl?1:-1)}><ChevronLeft/></Button>
   <div className="film-stage" dir="ltr">{watchVideos.map((film,index)=>{const offset=filmOffset(index,active,watchVideos.length),selected=index===active,initial=filmPose(filmOffset(index,0,watchVideos.length),rtl);return <Card key={film.src} className={`film-card${selected?" film-selected":""}`} style={{transform:`translateX(${initial.xPercent}%) translateZ(${initial.z}px) rotateY(${initial.rotationY}deg) scale(${initial.scale})`,opacity:initial.opacity,zIndex:10-Math.abs(offset),pointerEvents:Math.abs(offset)>2?"none":"auto"}} role="group" aria-roledescription="slide" aria-label={`${index+1} / ${watchVideos.length}`} aria-hidden={Math.abs(offset)>2}>
    <div className="film-media"><img src={film.poster} alt={`${t("Watch video")} ${index+1}`} width={450} height={800} loading="lazy" decoding="async"/>{selected&&near&&<video key={film.src} ref={video} src={film.src} poster={film.poster} muted loop playsInline preload="none" aria-label={`${t("Watch video")} ${index+1}`} onTimeUpdate={event=>{const current=event.currentTarget;root.current?.style.setProperty("--film-progress",`${current.duration?current.currentTime/current.duration*100:0}%`);}}/>}</div>
    {!selected?<button type="button" className="film-select" tabIndex={Math.abs(offset)>2?-1:0} aria-label={`${t("View video")} ${index+1}`} onClick={()=>{setActive(index);setPaused(false);}}/>:<div className="film-caption"><span dir={rtl?"rtl":"ltr"}>{t("Golden Hour Watch")}<small>{t("Watch video")} {String(index+1).padStart(2,"0")}</small></span><Button type="button" variant="ghost" size="icon" className="film-play" aria-label={t(paused?"Play video":"Pause video")} onClick={()=>{requestedPlay.current=true;setPaused(current=>!current);}}>{paused?<Play size={16}/>:<Pause size={16}/>}</Button></div>}
   </Card>;})}</div>
   <Button type="button" variant="outline" size="icon" className="film-arrow film-arrow-right" aria-label={t(rtl?"Previous video":"Next video")} onClick={()=>move(rtl?-1:1)}><ChevronRight/></Button>
  </div>
  <footer className="film-footer"><span className="film-counter" aria-live="polite" aria-atomic="true">{String(active+1).padStart(2,"0")} <i>/</i> {String(watchVideos.length).padStart(2,"0")}</span><div className="film-dots" role="group" aria-label={t("Choose a video")}>{watchVideos.map((film,index)=><Button key={film.src} type="button" variant="ghost" className="film-dot" aria-label={`${t("View video")} ${index+1}`} aria-pressed={index===active} onClick={()=>{setActive(index);setPaused(false);}}><span/></Button>)}</div><span className="film-silent">{t("Sound-free viewing")}</span></footer>
 </section>;
}
