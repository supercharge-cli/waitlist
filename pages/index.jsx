import {filmUrl} from '../lib/confirmation.mjs'
import Head from 'next/head'
import fs from 'node:fs'

export function getStaticProps(){
 const read=file=>fs.readFileSync(file,'utf8')
 const css=read('story.css')
 return {props:{css,js:read('story.js')}}
}

const bots=[
 ['coding-agent','Coder','Fix the checkout bug and run the tests.','I fixed the empty cart redirect. All 18 checkout tests passed.'],
 ['chief-of-staff','Chief','Give me a morning briefing every weekday.','You have two calls today. I pulled the notes from last week and flagged three decisions for the first one.'],
 ['sales-outbound','Sales','Find five design studios that work with startups.','I compared their portfolios and put five matches in a spreadsheet with contact details.'],
 ['inbox-manager','Inbox','Which messages need a reply today?','The venue needs a final headcount by noon. I drafted a reply for you to review.'],
 ['account-manager','Accounts','Get me ready for the renewal call.','I checked the account history and found two open requests. Here’s an agenda with both at the top.']
]
const features=[
 ['Templates','Skip the setup.','Start with an inbox assistant, a morning briefing or a code reviewer. Give it instructions in your own words.','templates','Bot templates with sample briefings, inbox triage and pull request reviews'],
 ['Custom bots','Build your crew.','Give each bot a job. For a launch, put a strategist, a copywriter and a creative director on the same brief.','blue','New bot with Creative Director entered and the blue avatar selected'],
 ['Collaboration','Brief Chief once.','Ask Chief to divide the work. Follow the handoffs in chat as your bots compare notes.','handoff','Messages exchanged between the Creative Director, Ad Strategist and Copywriter'],
 ['Skills','Teach a specialty.','Add a skill to help a bot find a domain, research recent conversations or build a practice plan.','skills','Skill library with Teaching and Find a Domain'],
 ['Models','Choose your model.','Connect a supported subscription or use your own provider key. Pick the model that fits the task.','providers','Model provider picker with ChatGPT, Anthropic, OpenAI and OpenRouter'],
 ['Integrations','Bring your apps.','Connect Gmail, Drive or Slack so your bots can find the brief, draft a reply and share the result.','apps','Integrations picker with Google apps, Slack, GitHub and more'],
 ['Inbox','Find urgent replies.','Have your inbox bot flag messages that need you and draft responses for review.','inbox','Inbox triage showing messages that need a reply'],
 ['Code review','Catch bugs early.','Ask your reviewer to check a pull request for risky changes and suggest missing tests.','review','Sample review of a webhook retry change'],
 ['Routines','Wake up to a briefing.','Schedule a 7 AM inbox sweep. Get a summary of urgent messages and review draft replies over coffee.','schedule','Weekday routine with a 7 AM inbox sweep'],
 ['Dashboards','See what changed.','Ask for a growth dashboard with signups, revenue and churn. Share the page with your team.','dashboard','Sample weekly growth dashboard with charts'],
 ['Web search','Check the latest.','Ask for recent launch reviews. Your bot can search for sources and open the original pages to check details.','search','Web search example from the launch film'],
 ['Cloud computer','Watch it work.','Your bots can browse the web, edit files and run commands. Open live view to watch or take control.','computer','Browser, terminal and live view illustrated in the launch film'],
 ['Voice','Talk it through.','Start a voice chat with Chief. Talk through a rough idea and ask for a plan while your hands are busy.','voice','Voice waveform from the launch film'],
 ['Approvals','Keep the final say.','Choose when your bots need permission before acting on your behalf.','control','Approvals and rules for actions that require permission'],
 ['Mobile','Take your crew along.','Pick up a conversation on your phone, check a briefing or give your bots their next task between meetings.','phone','Mobile bot list and a weekly briefing in chat']
]
const faq=[
 ['How does web search work?','Ask for a quick lookup or a comparison. A bot can search the web for results and open pages in its browser to check the details.'],
 ['What can a bot do on its computer?','A bot can browse websites, work with files and run commands in a terminal. Open the live view to watch, take control to sign in, then hand the computer back.'],
 ['Can I use my own model?','Yes. Connect a supported subscription such as ChatGPT or Claude, sign in with Nous Research or Mistral, or bring a provider key from OpenRouter, OpenAI or Anthropic. Your provider’s limits and charges still apply.'],
 ['Can I set up my own bots?','Start with a template or give a bot a role, instructions and skills. Connect the apps it needs, set approval rules and schedule recurring work. You can review saved memories in Settings.'],
 ['What happens after I join?','We’ll send a confirmation to your email and let you know when early access is ready.']
]
function Brand(){
 return <a className="brand" href="#top"><img src="/brand/email.png" width="38" height="38" alt=""/>Ryzo Bot</a>
}
export default function Home({css,js}){
 const title='Ryzo Bot by Supercharge AI'
 const description='Give your AI crew a cloud computer to research, write code and manage your inbox. Join the Ryzo Bot waitlist.'
 return <>
 <Head><title>{title}</title><meta name="description" content={description}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:type" content="website"/><meta property="og:site_name" content="Ryzo Bot"/><meta property="og:image" content="/brand/ryzo-bot-pebble-v1.png"/><meta property="og:image:width" content="1200"/><meta property="og:image:height" content="630"/><meta property="og:image:alt" content={title}/><meta name="twitter:card" content="summary_large_image"/><meta name="twitter:title" content={title}/><meta name="twitter:description" content={description}/><meta name="twitter:image" content="/brand/ryzo-bot-pebble-v1.png"/><meta name="twitter:image:alt" content={title}/><link rel="icon" href="/brand/email.png"/></Head>
 <style dangerouslySetInnerHTML={{__html:css}}/>
 <header id="top"><Brand/><nav><a href="#crew">Meet the crew</a><a href="#tour">How it works</a><a href="#faq">FAQ</a><a className="cta" href="#email">Join waitlist ↗</a></nav></header>
 <main>
 <section className="hero">
 <small><i/> Early access waitlist</small>
 <h1>Meet your AI <em>crew.</em></h1>
 <p>Give Chief a brief. Your bots can research, write code and work together on a cloud computer while you’re away.</p>
 <form action="/api/waitlist" method="post">
 <input type="email" name="email" autoComplete="email" id="email" placeholder="Enter your email" aria-label="Email address" maxLength="254" required/>
 <input type="text" name="website" hidden tabIndex="-1" autoComplete="off"/>
 <button className="submit">Join waitlist <span>→</span></button></form>
 <div className="status" role="status"/>
 <button className="watch"><span>▶</span> Watch the film <time>0:28</time></button>
 </section>
 <section id="crew" aria-label="Explore example tasks">
 <div className="lineup">{bots.map(([id,name],i)=>
 <button key={id} aria-pressed={i===2} aria-controls="example">
 <strong>{name}</strong>
 <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 3Q5 23 30 31M19 33L32 32 28 20"/></svg>
 <img src={'/brand/'+id+'.webp'} alt=""/></button>)}</div>
 <div id="example" aria-live="polite">{bots.map(([id,name,task,result],i)=>
 <article key={id} hidden={i!==2}><div className="question">{task}</div>
 <div className="reply"><img width="44" height="44" src={'/brand/'+id+'.webp'} alt=""/><div><b>{name}</b><p>{result}</p></div></div></article>)}
 <small>Example conversation</small></div>
 </section>
 <section id="film" aria-labelledby="film-title">
 <div className="film-copy">
 <h2 id="film-title">Ryzo in <em>28 seconds.</em></h2>
 <div className="chapters" role="group" aria-label="Jump to a scene">
 {[[0,'Meet Ryzo'],[2.5,'Custom bots and teamwork'],[7,'Skills and model choice'],[10,'Connected apps and inbox'],[13,'Code review and routines'],[15.2,'Dashboards and search'],[18,'Cloud computer and voice'],[21.5,'Approvals and mobile']].map(([start,name])=>
 <button key={name} data-start={start} aria-controls="launch" aria-current={start===0?'true':'false'}><time>0:{String(Math.floor(start)).padStart(2,'0')}</time>{name}</button>)}
 </div>
 </div>
 <video id="launch" aria-label="Ryzo Bot launch film" controls playsInline preload="none" poster="/screens/film.jpg">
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
 <img src={'/screens/'+id+'.jpg'} alt={alt}/>
 <span aria-hidden="true">↗</span>
 </button>
 </div>)}
 </div></section>
 <dialog className="large" aria-label="Product screenshot"><button aria-label="Close screenshot">×</button><img alt=""/></dialog>
 <section id="faq"><h2>Good to know.</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </main>
 <footer><Brand/><span>By Supercharge AI</span><a href="#email">Join waitlist ↑</a></footer>
 <script id="interaction" dangerouslySetInnerHTML={{__html:js}}/></>
}
