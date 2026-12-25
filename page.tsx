"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Search, Sparkles, HeartHandshake, ShieldCheck } from "lucide-react";

type Tool = { name:string; category:string; pricing:"Free"|"Freemium"|"Open source"; description:string; url:string; checked:string; note:string };
const tools: Tool[] = [
  {name:"Visual Studio Code",category:"Coding",pricing:"Free",description:"A flexible code editor with a large extension ecosystem for building software.",url:"https://code.visualstudio.com/",checked:"Verify before relying",note:"Free editor; some extensions and connected services have separate terms."},
  {name:"GitHub",category:"Coding",pricing:"Freemium",description:"Host code, collaborate through issues and pull requests, and maintain public repositories.",url:"https://github.com/",checked:"Verify before relying",note:"Free plan with limits; paid plans and usage-based features also exist."},
  {name:"Penpot",category:"Design",pricing:"Open source",description:"An open-source design and prototyping platform for teams and independent creators.",url:"https://penpot.app/",checked:"Verify before relying",note:"Check current hosted-plan limits and self-hosting requirements."},
  {name:"GIMP",category:"Design",pricing:"Open source",description:"A free, open-source image editor for photo manipulation and graphic design.",url:"https://www.gimp.org/",checked:"Verify before relying",note:"Desktop software; review its licence and platform requirements."},
  {name:"LibreOffice",category:"Productivity",pricing:"Open source",description:"A free office suite for documents, spreadsheets, presentations and more.",url:"https://www.libreoffice.org/",checked:"Verify before relying",note:"Desktop software; compatibility can vary with proprietary formats."},
  {name:"Khan Academy",category:"Learning",pricing:"Free",description:"Free educational lessons and practice across a range of school subjects.",url:"https://www.khanacademy.org/",checked:"Verify before relying",note:"Availability and features can vary by region and course."},
  {name:"freeCodeCamp",category:"Learning",pricing:"Free",description:"Learn web development and programming through interactive lessons and projects.",url:"https://www.freecodecamp.org/",checked:"Verify before relying",note:"Free learning platform; always check course details and prerequisites."},
  {name:"Audacity",category:"Media",pricing:"Open source",description:"Record and edit audio with a free, open-source desktop application.",url:"https://www.audacityteam.org/",checked:"Verify before relying",note:"Desktop application; review privacy and telemetry settings."},
  {name:"Obsidian",category:"Productivity",pricing:"Freemium",description:"A note-taking app built around local Markdown files and linked ideas.",url:"https://obsidian.md/",checked:"Verify before relying",note:"Core app is free for personal use; commercial use and sync may cost extra."},
  {name:"Ollama",category:"AI",pricing:"Free",description:"Run supported open models locally on your own computer.",url:"https://ollama.com/",checked:"Verify before relying",note:"Software is free; hardware, electricity and model licences still matter."},
  {name:"Hugging Face",category:"AI",pricing:"Freemium",description:"Explore machine-learning models, datasets and community tools.",url:"https://huggingface.co/",checked:"Verify before relying",note:"Free access has limits; individual model and dataset licences differ."},
  {name:"Canva",category:"Design",pricing:"Freemium",description:"Create presentations, posters and social graphics using a browser-based editor.",url:"https://www.canva.com/",checked:"Verify before relying",note:"Free tier has limits; some assets and features require payment."}
];
const categories = ["All","AI","Coding","Design","Learning","Productivity","Media"];
export default function Home() {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const [submitted,setSubmitted] = useState(false);
  const filtered = useMemo(()=>tools.filter(t=>(category==="All"||t.category===category)&&`${t.name} ${t.description} ${t.category}`.toLowerCase().includes(query.toLowerCase())),[query,category]);
  function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setSubmitted(true);e.currentTarget.reset();}
  return <main>
    <div className="shell">
      <nav className="nav"><a className="brand" href="#">open<span>access</span>.</a><div className="navlinks"><a href="#directory">Explore tools</a><a href="#submit">Suggest a tool</a><a href="https://github.com/ojasverma112-ux/openaccess" target="_blank" rel="noreferrer">GitHub ↗</a></div></nav>
      <section className="hero">
        <div className="eyebrow"><span className="dot"/> BUILT FOR THE CURIOUS, NOT JUST THE WELL-FUNDED</div>
        <h1>Good tools should be<br/><em>within everyone's reach.</em></h1>
        <p className="lead">Discover useful free and open-source tools for learning, creating and building. A community-maintained starting point for people who want to do more without paying for every subscription.</p>
        <div className="searchbar"><Search size={19} color="#7b8498" style={{alignSelf:"center",marginLeft:8}}/><input aria-label="Search tools" placeholder="Search tools, categories or use cases..." value={query} onChange={e=>setQuery(e.target.value)}/><button className="btn" onClick={()=>document.getElementById("directory")?.scrollIntoView({behavior:"smooth"})}>Explore directory</button></div>
      </section>
      <section id="directory">
        <div className="sectionhead"><div><h2>Explore the directory</h2><div className="muted" style={{fontSize:14}}>A starting collection of useful digital resources.</div></div><div className="muted" style={{fontSize:13}}>{filtered.length} resources</div></div>
        <div className="filters" aria-label="Filter by category">{categories.map(c=><button key={c} className={`filter ${category===c?"active":""}`} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="grid">{filtered.length?filtered.map(t=><article className="toolcard" key={t.name}>
          <div className="cardtop"><div className="toolicon">{t.name.slice(0,1)}</div><span className={`tag ${t.pricing.toLowerCase().replace(" ","")}`}>{t.pricing}</span></div>
          <h3>{t.name}</h3><p>{t.description}</p><div className="cardbottom"><span>{t.category} · {t.checked}</span><a className="visit" href={t.url} target="_blank" rel="noreferrer">Visit site <ArrowUpRight size={13} style={{verticalAlign:"middle"}}/></a></div>
        </article>):<div className="empty">No resources match that search. Try another term or category.</div>)}</div>
        <div className="note"><strong>Important:</strong> Listings are starter examples and have not been live-verified for this release. Pricing, limits, availability and licences can change. Check each provider's official terms before relying on a listing. “Free”, “freemium” and “open source” mean different things.</div>
      </section>
      <section className="submitbox" id="submit">
        <div><div className="eyebrow"><HeartHandshake size={14}/> COMMUNITY-POWERED</div><h2>Know a tool people should know about?</h2><p>Help make this directory more useful. Suggest a resource with clear details and an official link. Submissions in this demo are not sent to a server; they simply demonstrate the form experience.</p><div style={{display:"flex",gap:18,flexWrap:"wrap",fontSize:13,color:"#c2c8da"}}><span><ShieldCheck size={15} style={{verticalAlign:"middle"}}/> Evidence over hype</span><span><Sparkles size={15} style={{verticalAlign:"middle"}}/> Beginner friendly</span></div></div>
        <form className="form" onSubmit={submit}><input required placeholder="Tool or resource name"/><input required type="url" placeholder="Official website URL"/><select defaultValue=""><option value="" disabled>Choose a category</option>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select><textarea required placeholder="What does it help people do? Include pricing limits if known."/><button className="btn" type="submit">Submit suggestion</button><small>Demo only: no information is transmitted or stored. A moderated backend should be added before accepting real public submissions.</small>{submitted&&<div className="status" role="status">Thanks — your demo submission was received locally. Connect a backend and moderation workflow to accept real submissions.</div>}</form>
      </section>
      <footer className="footer"><div><strong>openaccess.</strong> Made for people building on a budget.</div><div>Open source · Community maintained · Verify before use</div></footer>
    </div>
  </main>;
}
