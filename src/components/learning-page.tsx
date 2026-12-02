import { HomeView } from './curriculum-ui';
export function pageHead(title: string) {
 const description = title+' — competition calculus lessons, original practice, and official SMT/BMT problem archive.';
 return {meta:[{title:title+' · Competition Calculus'},{name:'description',content:description},{property:'og:title',content:title+' · Competition Calculus'},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
export function OverviewPage(){return <HomeView/>}
export function LearningPage({title}:{title:string}){return <main className="page-content"><h1 className="page-heading">{title}</h1></main>}
