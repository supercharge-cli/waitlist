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
 <Head><title>{title}</title><meta name="description" content={description}/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:image" content="/brand/sales-outbound.webp"/><link rel="icon" href="/brand/email.png"/></Head>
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
 <source src="https://anisurge-reels.s3.us-east-005.backblazeb2.com/Ryzo-Fast.mp4" type="video/mp4"/>
 <source src="/ryzo.mp4" type="video/mp4"/>
 </video>
 </section>
 <section id="tour" aria-label="How Ryzo works">
 <div className="stage">
 <div className="track" aria-hidden="true"><div/></div>
 {[
 ['Templates','Skip the setup.','Start with an inbox assistant, a morning briefing or a code reviewer. Give it instructions in your own words.','templates','Bot templates with sample briefings, inbox triage and pull request reviews'],
 ['Custom bots','Build your crew.','Give each bot a job. For a launch, put a strategist, a copywriter and a creative director on the same brief.','blue','New bot with Creative Director entered and the blue avatar selected'],
 ['Integrations','Bring your apps.','Connect Gmail, Drive or Slack so your bots can find the brief, draft a reply and share the result.','apps','Integrations picker with Google apps, Slack, GitHub and more'],
 ['Collaboration','Brief Chief once.','Ask Chief to divide the work. Follow the handoffs in chat as your bots compare notes.','handoff','Messages exchanged between the Creative Director, Ad Strategist and Copywriter'],
 ['Approvals','Keep the final say.','Choose when your bots need permission before acting on your behalf.','control','Approvals and rules for actions that require permission']
 ].map(([label,title,copy,id,alt],n)=>
 <div className="slide" key={label}>
 <div><small>0{n+1}　/　{label}</small><h2>{title}</h2><p>{copy}</p></div>
 <button className={'capture '+id} aria-label={'Enlarge '+label+' screenshot'}>
 <img src={'/screens/'+id+'.jpg'} alt={alt}/>
 <span aria-hidden="true">↗</span>
 </button>
 </div>)}
 </div></section>
 <section id="day">
 <h2>A day with <em>Ryzo.</em></h2>
 <div className="daily">
 {[
 ['schedule','Wake up to a briefing.','Schedule an inbox sweep for 7 AM. Get a summary of urgent messages and review draft replies over coffee.','Weekday routine with a 7 AM inbox sweep'],
 ['dashboard','See what changed.','Ask for a growth dashboard with signups, revenue and churn. Share the page with your team.','Sample weekly growth dashboard with charts'],
 ['phone','Take the conversation along.','Check in on mobile between meetings. Use voice chat to ask a follow-up or give Chief the next task.','Mobile bot list and a weekly briefing in chat']
 ].map(([id,title,copy,alt])=>
 <article key={id} className={id}>
 <div><h3>{title}</h3><p>{copy}</p></div>
 <button className="capture" aria-label={'Enlarge '+alt}><img loading="lazy" src={'/screens/'+id+'.jpg'} alt={alt}/><span aria-hidden="true">↗</span></button>
 </article>)}
 </div>
 </section>
 <dialog className="large" aria-label="Product screenshot"><button aria-label="Close screenshot">×</button><img alt=""/></dialog>
 <section id="faq"><h2>Good to know.</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
 </main>
 <footer><Brand/><span>By Supercharge AI</span><a href="#email">Join waitlist ↑</a></footer>
 <script id="interaction" dangerouslySetInnerHTML={{__html:js}}/></>
}
