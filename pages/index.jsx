import {filmUrl} from '../lib/confirmation.mjs'
import Head from 'next/head'
import fs from 'node:fs'
import {createHash} from 'node:crypto'

export function getStaticProps(){
 const read=file=>fs.readFileSync(file,'utf8')
 const css=read('story.css')
 const screenVersions=Object.fromEntries(features.map(([, , ,id])=>[
  id,createHash('sha256').update(fs.readFileSync('public/screens/'+id+'.jpg')).digest('hex').slice(0,10)
 ]))
 screenVersions.film=createHash('sha256').update(fs.readFileSync('public/screens/film.jpg')).digest('hex').slice(0,10)
 return {props:{css,js:read('story.js'),screenVersions}}
}

const bots=[
 ['mascot-code-bot','Code','Fix the checkout bug and run the tests.','I fixed the empty cart redirect. All 18 checkout tests passed.'],
 ['mascot-main-bot','Chief','Give me a morning briefing every weekday.','You have two calls today. I pulled the notes from last week and flagged three decisions for the first one.'],
 ['mascot-sales-bot','Sales','Find five design studios that work with startups.','I compared their portfolios and put five matches in a spreadsheet with contact details.'],
 ['mascot-mail-bot','Mail','Which messages need a reply today?','The venue needs a final headcount by noon. I drafted a reply for you to review.'],
 ['mascot-ops-bot','Ops','Get me ready for the renewal call.','I checked the account history and found two open requests. Here’s an agenda with both at the top.']
]
const crew=[
 ['main','Main'],['code','Code'],['research','Research'],['design','Design'],['launch','Launch'],
 ['ops','Ops'],['data','Data'],['writer','Writer'],['security','Security'],['mail','Mail'],
 ['calendar','Calendar'],['support','Support'],['sales','Sales'],['marketing','Marketing'],['qa','QA'],
 ['cloud','Cloud'],['voice','Voice'],['browser','Browser'],['finance','Finance'],['creative','Creative']
]
const features=[
 ['Templates','Skip the setup.','Start with an inbox assistant, a morning briefing or a code reviewer. Give it instructions in your own words.','templates','Bot templates in Ryzo with morning briefing, inbox triage, PR reviewer and topic watch'],
 ['Custom bots','Build your crew.','Give each bot a job and pick its icon. For a launch, put a strategist, a copywriter and a creative director on the same brief.','blue','New bot dialog showing the Main Bot, crew mascots and color swatches'],
 ['Collaboration','Brief Chief once.','Ask Chief to divide the work. Put your bots in a group chat and follow along as they compare notes.','handoff','Group chat with Chief, Creative Director, Marketing and Writer bots'],
 ['Skills','Teach a specialty.','Add a skill to help a bot find a domain, research recent conversations or build a practice plan.','skills','Skills library in Ryzo with Find a Domain, Find Skills and last30days'],
 ['Models','Choose your model.','Connect a supported subscription or use your own provider key. Pick the model that fits the task.','providers','Model settings in Ryzo with the provider picker open'],
 ['Integrations','Bring your apps.','Connect Gmail, Drive or Slack so your bots can find the brief, draft a reply and share the result.','apps','Integrations in Ryzo with Gmail, Google apps, Slack, GitHub and Notion'],
 ['Inbox','Find urgent replies.','Have your inbox bot flag messages that need you and draft responses for review.','inbox','Mail bot listing the messages that need a reply today'],
 ['Code review','Catch bugs early.','Ask your code bot to make a change, run the tests and open a pull request.','review','Code bot reporting a CSV export change, passing tests and a pull request'],
 ['Routines','Wake up to a briefing.','Schedule a weekday morning briefing. Get meetings, replies that need you and what the crew finished overnight.','schedule','Weekday morning briefing routine scheduled in Ryzo'],
 ['Dashboards','See what changed.','Ask for a weekly report on signups, revenue and churn, and have it show up on a schedule.','dashboard','Ops bot scheduling a weekly report on signups, revenue and churn'],
 ['Web search','Check the latest.','Ask for a comparison. Your research bot can check pricing pages and recent reviews, then write up the findings.','search','Research bot searching the web for the latest reviews of a launch'],
 ['Cloud computer','Watch it work.','Your bots can browse the web, edit files and run commands on a cloud computer, then report back in chat.','computer','Writer bot drafting a launch announcement that mentions the crew’s cloud computer'],
 ['Voice','Talk it through.','Start a voice chat with Chief. Talk through a rough idea and ask for a plan while your hands are busy.','voice','Voice bot listening during a voice call, with waveform bars'],
 ['Approvals','Keep the final say.','Choose when your bots need permission before acting on your behalf.','control','Approvals settings with Never ask, Auto and Ask modes'],
 ['Mobile','Take your crew along.','Pick up a conversation on your phone, check a briefing or give your bots their next task between meetings.','phone','Ryzo on two phones showing the crew mascots and Chief’s weekly briefing']
]
const faq=[
 ['How does web search work?','Ask for a quick lookup or a comparison. A bot can search the web for results and open pages in its browser to check the details.'],
 ['What can a bot do on its computer?','A bot can browse websites, work with files and run commands in a terminal. Open the live view to watch, take control to sign in, then hand the computer back.'],
 ['Can I use my own model?','Yes. Connect a supported subscription such as ChatGPT or Claude, sign in with Nous Research or Mistral, or bring a provider key from OpenRouter, OpenAI or Anthropic. Your provider’s limits and charges still apply.'],
 ['Can I set up my own bots?','Start with a template or give a bot a role, instructions and skills. Pick any crew icon for it, connect the apps it needs, set approval rules and schedule recurring work. You can review saved memories in Settings.'],
 ['What happens after I join?','We’ll send a confirmation to your email and follow up with early access updates.']
]
const themeInit="(()=>{\n let theme='light'\n try{const saved=localStorage.getItem('ryzo-theme');if(saved==='light'||saved==='dark')theme=saved}catch{}\n const query=new URLSearchParams(location.search).get('theme')\n if(query==='light'||query==='dark')theme=query\n document.documentElement.dataset.theme=theme\n const meta=document.querySelector('meta[name=\"theme-color\"]')\n if(meta)meta.setAttribute('content',theme==='dark'?'#0B0B0C':'#FAF9F6')\n})()"
function Brand(){
 return <a className="brand" href="#top"><img src="/brand/mascot-main-bot.webp" width="38" height="38" alt=""/>Ryzo Bot</a>
}
export default function Home({css,js,screenVersions}){
 const title='Ryzo Bot by Supercharge AI'
 const description='Give your AI crew a cloud computer to research, write code and manage your inbox. Join the Ryzo Bot waitlist.'
 return <>
 <Head><title>{title}</title><meta name="description" content={description}/><meta name="theme-color" content="#FAF9F6"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:type" content="website"/><meta property="og:site_name" content="Ryzo Bot"/><meta property="og:image" content="/brand/og-image.png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content={title}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content="/brand/og-image.png"/><meta name="twitter:image:alt" content={title}/><link rel="icon" href="/brand/favicon.ico" sizes="any"/><link rel="icon" href="/brand/favicon.png" type="image/png"/><link rel="apple-touch-icon" href="/brand/apple-touch-icon.png"/></Head>
 <style dangerouslySetInnerHTML={{__html:css}}/>
 <script id="theme-init" dangerouslySetInnerHTML={{__html:themeInit}}/>
 <header id="top"><Brand/><nav><a href="#crew">Meet the crew</a><a href="#icons">Bot icons</a><a href="#tour">How it works</a><a href="#faq">FAQ</a><button className="theme-toggle" type="button" aria-label="Switch color theme" title="Switch color theme"><svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg><svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg></button><a className="cta" href="#email">Join waitlist</a></nav></header>
 <main>
 <section className="hero">
  <h1>Meet your AI crew.</h1>
 <p>Give Chief a brief. Your bots can research, write code and work together on a cloud computer while you’re away.</p>
 <form action="/api/waitlist" method="post">
 <input type="email" name="email" autoComplete="email" id="email" placeholder="Enter your email" aria-label="Email address" maxLength="254" required/>
 <input type="text" name="website" hidden tabIndex="-1" autoComplete="off"/>
 <button className="submit">Join waitlist</button></form>
 <div className="status" role="status"/>
 <button className="watch"><span>▶</span> Watch the film <time>0:28</time></button>
 </section>
 <section id="crew" aria-label="Explore example tasks">
 <div className="lineup">{bots.map(([id,name],i)=>
 <button key={id} aria-pressed={i===2} aria-controls="example">
 <strong>{name}</strong>
 <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 3Q5 23 30 31M19 33L32 32 28 20"/></svg>
 <span className="mascot"><img src={'/brand/'+id+'.webp'} alt=""/><span className="typing" aria-hidden="true"><b/><b/><b/></span></span></button>)}</div>
 <div id="example" aria-live="polite">{bots.map(([id,name,task,result],i)=>
 <article key={id} hidden={i!==2}><div className="question">{task}</div>
 <div className="reply"><img width="52" height="52" src={'/brand/'+id+'.webp'} alt=""/><div><b>{name}</b><p>{result}</p></div></div></article>)}
 <small>Example conversation</small></div>
 </section>
 <section id="icons" aria-labelledby="icons-title">
 <h2 id="icons-title">Pick an icon for every bot.</h2>
 <p>Chief starts the crew, then creates more bots when you ask. Give each one an icon that fits the job, from code and research to mail, design and ops.</p>
 <ul className="icon-grid">{crew.map(([id,name],i)=>
 <li key={id} style={{'--i':i}}><img src={'/brand/mascot-'+id+'-bot.webp'} alt="" width="88" height="88"/><span>{name}</span></li>)}</ul>
 </section>
 <section id="film" aria-labelledby="film-title">
 <div className="film-copy">
 <h2 id="film-title">Ryzo in 28 seconds.</h2>
 <div className="chapters" role="group" aria-label="Jump to a scene">
 {[[0,'Meet Ryzo'],[2.5,'Custom bots and teamwork'],[7,'Skills and model choice'],[10,'Connected apps and inbox'],[13,'Code review and routines'],[15.2,'Dashboards and search'],[18,'Cloud computer and voice'],[21.5,'Approvals and mobile']].map(([start,name])=>
 <button key={name} data-start={start} aria-controls="launch" aria-current={start===0?'true':'false'}><time>0:{String(Math.floor(start)).padStart(2,'0')}</time>{name}</button>)}
 </div>
 </div>
 <video id="launch" aria-label="Ryzo Bot launch film" controls playsInline preload="none" poster={'/screens/film.jpg?v='+screenVersions.film}>
 <source src={filmUrl} type="video/mp4"/>
 <source src="/ryzo.mp4" type="video/mp4"/>
 </video>
 </section>
 <section id="tour" aria-label="How Ryzo works">
 <div className="stage">
 <div className="track" aria-hidden="true"><div/></div>
 <div className="tour-controls">
 <button aria-label="Previous feature">←</button>
 <select aria-label="Jump to feature">{features.map(([label],i)=><option key={label} value={i}>{i+1} / {features.length} · {label}</option>)}</select>
 <button aria-label="Next feature">→</button>
 <a href="#faq">Skip tour ↓</a>
 </div>
 {features.map(([label,title,copy,id,alt],n)=>
 <div className="slide" key={label}>
 <div><small>{String(n+1).padStart(2,'0')}　/　{label}</small><h2>{title}</h2><p>{copy}</p></div>
 <button className={'capture '+id} aria-label={'Enlarge '+label+' preview'}>
 <img src={'/screens/'+id+'.jpg?v='+screenVersions[id]} alt={alt}/>
 <span aria-hidden="true">↗</span>
 </button>
 </div>)}
 </div></section>
 <dialog className="large" aria-label="Product screenshot"><button aria-label="Close screenshot">×</button><img alt=""/></dialog>
 <section id="faq"><h2>Good to know.</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </main>
 <footer><Brand/><span>By Supercharge AI</span><a href="#email">Join waitlist</a></footer>
 <script id="interaction" dangerouslySetInnerHTML={{__html:js}}/></>
}
