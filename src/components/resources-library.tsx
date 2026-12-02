import { useMemo, useState } from 'react';
import { ExternalLink, Search, ChevronDown, BookOpen, SlidersHorizontal } from 'lucide-react';
import { studyGuides } from '../lib/curriculum';
import { Markdown } from './curriculum-ui';
import { studyResources, resourceModules, type StudyResource, type ResourceLevel } from '../lib/resources-data';
import './resources-library.css';

const levels: Array<'All' | ResourceLevel> = ['All', 'Foundation', 'Core', 'Advanced', 'Practice', 'Tournament'];
const byId = new Map(studyResources.map(resource => [resource.id,resource]));
const normalize = (s:string) => s.toLocaleLowerCase().normalize('NFKD');

function ResourceCard({ resource, context }: { resource:StudyResource; context?:string }) {
 return <a className="ccr-resource" href={resource.url} target="_blank" rel="noopener noreferrer">
  <div className="ccr-resource-body">
   <div className="ccr-labels"><span className={'ccr-level ccr-'+resource.level.toLowerCase()}>{resource.level}</span>{context&&<span className="ccr-context">{context}</span>}</div>
   <strong>{resource.title}</strong>
   <p>{resource.description}</p>
   <small><b>Best use:</b> {resource.howToUse}</small>
  </div>
  <ExternalLink size={16} aria-hidden="true"/>
 </a>;
}
function OriginalGuide({guide}:{guide:(typeof studyGuides)[number]}){
 return <details className="ccr-original-guide"><summary><BookOpen size={17}/><strong>{guide.title}</strong><ChevronDown size={18}/></summary><div className="ccr-guide-content">{guide.intro&&<Markdown source={guide.intro}/>}<div className="ccr-guide-sections">{guide.sections.map(s=><details key={s.title}><summary>{s.title}<ChevronDown size={16}/></summary><Markdown source={s.body}/></details>)}</div></div></details>;
}
export function ResourcesLibraryView(){
 const [moduleId,setModuleId]=useState('all');
 const [query,setQuery]=useState('');
 const [level,setLevel]=useState<'All'|ResourceLevel>('All');
 const [guideOpen,setGuideOpen]=useState(false);
 const needle=normalize(query.trim());
 const modules=useMemo(()=>resourceModules.filter(m=>moduleId==='all'||m.id===moduleId),[moduleId]);
 const sections=useMemo(()=>modules.map(m=>({
  ...m,
  topics:m.topics.map(t=>({...t,links:t.refs.map(id=>byId.get(id)).filter((r):r is StudyResource=>Boolean(r)).filter(r=>level==='All'||r.level===level).filter(r=>!needle||normalize([m.title,t.title,r.title,r.description,r.howToUse].join(' ')).includes(needle))})).filter(t=>t.links.length>0)
 })).filter(m=>m.topics.length>0),[modules,level,needle]);
 const resourceCount=new Set(sections.flatMap(m=>m.topics.flatMap(t=>t.links.map(r=>r.id)))).size;
 const topicCount=sections.reduce((n,m)=>n+m.topics.length,0);
 return <main className="page-content cc-main ccr-main">
  <header className="cc-heading"><p className="cc-eyebrow">Targeted study library</p><h1>Resources & source archives</h1><p>Find the right explanation for an exact competition-calculus technique. One topic at a time—then practice with real SMT/BMT problems.</p></header>
  <section className="ccr-controls" aria-label="Filter study resources">
   <label className="ccr-search"><Search size={18}/><input aria-label="Search topics and resources" placeholder="Search a technique, such as Jacobians or generating functions" value={query} onChange={e=>setQuery(e.target.value)}/></label>
   <label className="ccr-select"><SlidersHorizontal size={16}/><span>Level</span><select value={level} onChange={e=>setLevel(e.target.value as 'All'|ResourceLevel)} aria-label="Resource level">{levels.map(l=><option key={l} value={l}>{l==='All'?'All levels':l}</option>)}</select></label>
  </section>
  <div className="ccr-module-tabs" role="group" aria-label="Choose curriculum module"><button type="button" className={moduleId==='all'?'active':''} aria-pressed={moduleId==='all'} onClick={()=>setModuleId('all')}>All modules</button>{resourceModules.map((m,i)=><button type="button" key={m.id} className={moduleId===m.id?'active':''} aria-pressed={moduleId===m.id} onClick={()=>setModuleId(m.id)}>M{i+1}</button>)}</div>
  <div className="ccr-explainer"><strong>{topicCount} matching techniques · {resourceCount} unique references</strong><p>Each lesson has a short targeted shortlist. “Foundation” reviews prerequisites; “Core” teaches the technique; “Advanced” builds rigor; “Practice” offers exercises; “Tournament” provides actual tests. Links to whole courses point you to the relevant sessions, not an assertion that the entire course covers that exact topic.</p></div>
  {sections.length===0?<div className="cc-empty">No resources match those filters. Try another module or level.</div>:sections.map(m=><section key={m.id} className="ccr-module"><header><span className="cc-eyebrow">MODULE {String(resourceModules.findIndex(x=>x.id===m.id)+1).padStart(2,'0')}</span><h2>{m.title}</h2><p>{m.topics.length} matching technique groups</p></header><div className="ccr-topic-grid">{m.topics.map((t,j)=><details key={t.title} className="ccr-topic" open={moduleId!=='all'&&j===0?true:undefined}><summary><div><small>{String(j+1).padStart(2,'0')}</small><h3>{t.title}</h3><span>{t.links.length} recommended {t.links.length===1?'reference':'references'}</span></div><ChevronDown size={18}/></summary><div className="ccr-topic-links">{t.links.map(r=><ResourceCard key={r.id} resource={r}/>)}</div></details>)}</div></section>)}
  <section className="ccr-preserved-guides"><button className="ccr-guides-trigger" type="button" aria-expanded={guideOpen} onClick={()=>setGuideOpen(v=>!v)}><div><span className="cc-eyebrow">Study guides</span><h2>Prerequisites, formula sheets & study methods</h2><p>Prerequisite checklists, formula and decision sheets, the study workflow and proof standards.</p></div><ChevronDown size={20}/></button>{guideOpen&&<div className="ccr-guides-list">{studyGuides.map(g=><OriginalGuide key={g.id} guide={g}/>)}</div>}</section>
  <p className="ccr-note">External sites can change. The official competition PDFs are the authority for question text and organizer solutions; topic classifications and study recommendations are independent editorial guidance.</p>
 </main>
}
