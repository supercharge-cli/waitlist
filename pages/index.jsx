import Head from 'next/head'
import fs from 'node:fs'

export function getStaticProps(){
 const read=f=>fs.readFileSync(f,'utf8')
 const asset=file=>'data:image/'+(file.endsWith('.svg')?'svg+xml':'png')+';base64,'+fs.readFileSync('public/brand/'+file).toString('base64')
 const mark=asset('mark.svg')
 const hero=read('hero.html').replace('{{wordmark}}','<img class="wordmark" alt="Vektail" src="'+asset('dark.svg')+'">')
 const join=read('join.html').replace('{{mark}}','<img width="24" height="24" alt="" src="'+mark+'">')
 return {props:{hero,join,mark,icon:asset('app-icon.svg'),touch:asset('apple-touch-icon.png'),css:read('original.css')+read('story.css'),js:read('original.js')+read('story.js')}}
}
const steps=[
 ['Chat','Ask for a change.','Tell Chief what you want. When a task needs your repo, Chief hands it to Supercharge and keeps the conversation open.','M3 4h18v13H9l-6 4z'],
 ['Terminal','Watch the checks run.','Supercharge edits the trail list and runs the tests in your cloud workspace. Follow the output as it comes in.','M4 6l6 6-6 6m9 0h7'],
 ['Preview','Try the new filter.','Open the running app on port 3000. Pick Easy to see which trails make the cut.','M2 5h20v15H2zM2 10h20M5 7.5h2'],
 ['Desktop','Take the controls.','Open the same workspace on the remote Linux desktop. Taking control pauses the agent on that desktop until you hand it back.','M2 3h20v14H2zM12 17v4m-5 0h10']
]
function Landscape(){
 return <svg className="mountains" viewBox="0 0 600 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="600" height="220" fill="#ff9962"/><circle cx="415" cy="94" r="67" fill="#ffe6ac"/>
 <path fill="#e66a40" d="M0 70L55 95 130 70 191 103 233 83 300 113 347 82 394 110 461 69 510 90 600 50V220H0"/>
 <path fill="#983d34" d="M0 75L76 97 112 91 165 128 220 116 267 142 354 104 381 118 449 89 481 92 525 48 551 68 600 23V220H0"/>
 <path fill="#492a30" d="M0 98L93 138 143 140 217 164 312 163 397 135 423 138 495 98 512 110 600 63V220H0"/>
 <path fill="#ffab6f" d="M142 169h286l-86 12 62 8-175 31H110l199-31-63-9z"/>
 <path fill="#191f20" d="M0 123L156 178 267 198 186 220H0M600 96L480 158 371 187 422 201 287 220H600"/>
 {Array.from({length:98},(_,i)=>{let x=i*6.2;return <path key={i} fill="#191f20" transform={`translate(${x} ${x<300?128+x*.32:100+(600-x)*.54}) scale(${.23+(i*73%29)/29*Math.abs(x-300)/210})`} d="M0 0h-10l6-13h-4l6-14h-3l5-21 5 21H2l6 14H4L10 0z"/>})}
 <path stroke="#372520" strokeWidth="2" fill="none" d="M319 52q6-2 11 3 3-7 11-8m-2-12q4 0 7 3 3-5 8-5"/>
 </svg>
}
function Trail({mini=false}){
 return <div className="trail"><div className="poster"><Landscape/><b>▲ Ridge</b><strong>Find your<br/>trail.</strong></div>
 <div className="filters">Trails <span>{mini?'Easy':'All'}</span>{!mini&&['All','Easy','Hard'].map((t,i)=><button key={t} aria-pressed={!i}>{t}</button>)}</div>
 {['Pine Loop','Summit Pass','Lake Bend'].map((name,i)=>mini&&i===1?null:<div className="row" key={i} data-level={i===1?'Hard':'Easy'}><i>↗</i>{name}<small>{['2.4','9.8','3.1'][i]} km</small><em>{i===1?'Hard':'Easy'}</em></div>)}</div>
}
function Screen({mark}){
 return <div className="machine">
 <div className="tabs" role="group" aria-label="Workspace views">{steps.map(([name,,,path],i)=><button key={name} aria-pressed={i===0}><svg viewBox="0 0 24 24"><path d={path}/></svg>{name}</button>)}</div>
 <div className="window">
 <div className="scene chat"><div className="bar"> <img className="avatar" src={mark} alt="Vektail"/> Chief <small>ridge-web</small></div>
 <div className="talk"><p>Add a difficulty filter to the trail guide. Open a preview when it’s ready.</p>
 <b>Chief</b><p>I’ll ask Supercharge to add Easy and Hard filters and check the results.</p>
 <div className="job">⌘　Supercharge <small>● Running</small></div></div><div className="compose">＋　 Message Chief <b>↑</b></div></div>
 <div className="scene terminal" hidden><div className="bar">›_　Shell 1 <small>~/ridge-web</small></div>
 <pre><b>➜ ridge-web</b> git diff --stat<br/> src/Trails.tsx　 | 18 <b>++++++++++++</b><br/> src/Trails.test.tsx | 24 <b>++++++++</b><br/><br/><b>➜ ridge-web</b> npm test -- Trails<br/><br/><b> ✓</b> shows all trails by default<br/><b> ✓</b> filters trails by difficulty<br/><br/> Tests　 <b>2 passed</b> (2)<br/><br/><b>➜ ridge-web</b> npm run dev<br/> Local　 <u>http://localhost:3000</u> ▋</pre></div>
 <div className="scene preview" hidden><div className="bar">↻　 localhost:3000 <small>↗</small></div><Trail/></div>
 <div className="scene desktop" hidden><div className="bar"><span>●　Live view</span><button>Take control</button></div><div className="desk"><div className="browser"><div>● ● ●　　 localhost:3000</div><Trail mini/></div><div className="dock">▰　🌐　›_　▥</div><svg viewBox="0 0 26 32"><path stroke="white" strokeWidth="2" d="M2 2l21 16-10 1-6 10z"/></svg></div></div>
 </div>
 <div className="caption">Illustrated workspace <span>●　Vektail Cloud</span></div></div>
}
function Verdict({value}){
 const yes=value===1
 return <svg className={'verdict '+(yes?'yes':'no')} viewBox="0 0 24 24" role="img" aria-label={yes?'Yes':'No or not documented'}>
  <path pathLength="1" d={yes?'M5 12l5 5L20 7':'M7 7L17 17'}/>
  {!yes&&<path pathLength="1" d="M17 7L7 17"/>}
 </svg>
}
function Stack(){
 return <svg className="stack" viewBox="0 0 540 440" aria-hidden="true">{[2,1,0].map(i=><g key={i} className={'board b'+i} style={{'--offset':(1-i)*90+'px'}} transform={`translate(270 ${115+100*i})`}>
 <g className="float"><path d="M-224 0V14L0 122 224 14V0" fill="#191916" stroke="#a29f91"/>
 <g transform="matrix(1 .48 -1 .48 0 -107.52)" stroke={['#f18c54','#def07d','#bbb5a4'][i]} fill="#171715">
 <rect width="224" height="224"/>{Array.from({length:20},(_,j)=><path key={j} opacity=".15" d={`M0 ${j*11}h224M${j*11} 0v224`}/>)}
 {i===0?<><rect x="34" y="39" width="156" height="146" rx="9"/><path d="M34 67H190M52 53h7m5 0h7M53 91h72v27H53zm36 41h83v29H89z"/></>:i===1?<>{Array.from({length:12},(_,j)=><path key={j} d={`M${61+j*9} 24v176M24 ${61+j*9}h176`}/>)}<rect x="52" y="52" width="120" height="120"/><path strokeWidth="6" fill="none" d="M80 87l26 26-26 26m34 0h32"/></>:Array.from({length:6},(_,j)=><rect key={j} x="24" y={24+j*30} width="176" height="22"/>)}</g>
 <path className="pulse" pathLength="1" d="M-224 0L0 108 224 0 0 -108Z" fill="none" stroke="currentColor" strokeWidth="2.5"/>
 <circle className="led" cy="115" r="3.5" fill="currentColor"/>
 {i<2&&<path className="packet" pathLength="1" d="M0 119v89" stroke="currentColor" strokeWidth="3"/>}
 </g></g>)}</svg>
}
export default function Home({hero,join,css,js,mark,icon,touch}){
 return <><Head><link rel="icon" type="image/svg+xml" href={icon}/><link rel="apple-touch-icon" href={touch}/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Vektail — Give AI a computer</title><meta name="theme-color" content="#0e0e0d"/><meta name="description" content="Vektail pairs an AI conversation with a cloud computer. Request early access."/><style dangerouslySetInnerHTML={{__html:css}}/></Head>
 <main id="main"><div dangerouslySetInnerHTML={{__html:hero}}/>
 <section id="workflow"><div className="pin"><div className="layout">
 <div className="copy" aria-live="polite"><div className="mono">Vektail　/　Workspace tour</div>
 {steps.map(([name,title,body],i)=><div key={name} className="chapter" hidden={i!==0}><h2>{title}</h2><p>{body}</p></div>)}
 <div className="progress"><button aria-label="Previous view">←</button><span>01 / 04</span><button aria-label="Next view">→</button></div></div>
 <Screen mark={mark}/></div></div></section>
 <section className="architecture wrap"><div className="assembly"><Stack/><button type="button" className="motion" aria-label="Pause layer animation">Ⅱ</button></div><div><div className="mono">Inside the workspace</div><h2>One computer.<br/>In the cloud.</h2>
 <p>Start on your phone and pick up on a bigger screen. Your files, shell and running app stay together.</p>
 {['Vektail|Chat and controls','Supercharge|Code and tests','Vektail Cloud|Linux workspace'].map((t,i)=><div key={t} className={"layer b"+i}>{t.split('|')[0]}<span>{t.split('|')[1]}</span></div>)}</div></section>
 <section className="choice wrap" aria-labelledby="choice-title">
 <div><div className="mono">Why Vektail</div><h2 id="choice-title">One workspace.<br/><span>Your choice of AI.</span></h2></div>
 <div><p>Bring your own API key (BYOK). Use a free or lower-cost model for routine edits when your provider offers one, then switch to a stronger one for a stubborn bug. Your files stay right where they are.</p>
 <p>Run multiple agents on one cloud computer. Give one agent the code and another the tests without setting up a second VM.</p>
 <strong>No five-hour or weekly AI caps from Vektail.</strong>
 <p className="limits">Your provider’s usage limits still apply.</p></div>
 </section>
 <section className="compare wrap" aria-labelledby="compare-heading">
 <h2 id="compare-heading">How we compare.</h2>
 <table aria-labelledby="compare-heading">
 <thead><tr><th scope="col">Feature</th><th scope="col">Vektail</th><th scope="col">Grok Bot</th><th scope="col">OpenAI dots</th></tr></thead>
 <tbody>{[
 ['Bring your own API key',1,-1,-1],
 ['Choose a free or cheaper model',1,-1,-1],
 ['Pick the model yourself',1,-1,-1],
 ['Multiple agents on one VM',1,1,-1],
 ['No weekly platform cap on coding tasks*',1,-1,-1],
 ['Cloud computer',1,1,1]
 ].map(([label,...values],i)=><tr key={label} style={{'--row':i}}><th scope="row">{label}</th>{values.map((value,j)=><td key={j}><Verdict value={value}/></td>)}</tr>)}</tbody>
 </table>
 <div className="keyline"><span><Verdict value={1}/>Yes</span><span><Verdict value={-1}/>No or not documented</span></div>
 <p className="fineprint">* Your API provider’s limits apply. Grok Bot on X uses a weekly pool. Tasks a dot sends to ChatGPT or Codex can have weekly and five-hour limits. A dot’s own work is exempt from that shared allowance.</p>
 <div className="sources">Sources <a href="https://docs.grok.com/grok-bot/faq">Grok Bot ↗</a><a href="https://openai.com/index/introducing-dots/">OpenAI dots ↗</a><a href="https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits">Usage limits ↗</a></div>
 </section>
 <section className="faq wrap"><h2>Questions?</h2><div>{['How can I keep AI costs down?|If you’re updating dozens of files, try a lower-cost model on one file first. Check the result, then use it for the rest. Switch models for the parts that need more reasoning. Savings depend on your provider and usage.','Where does my code run?|Supercharge works in a Linux workspace managed by Vektail Cloud. Your device connects to that computer.','Can I step in while the agent works?|Yes. Open Desktop and choose Take control. Choose Return control when you’re done.','What happens when I join?|We save your email for Vektail early-access updates. Joining the waitlist doesn’t create an account.'].map(q=><details key={q}><summary>{q.split('|')[0]}</summary><p>{q.split('|')[1]}</p></details>)}</div></section>
 <section id="access"><canvas aria-hidden="true"/><svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">{Array.from({length:52},(_,i)=><path key={i} d={`M-10 ${i*7} Q160 ${260+i*5} 410 ${310+i*3} T850 ${290-i*2} T1210 ${i*8-60}`}/>)}</svg>
 <div className="mono">Vektail / Early access</div><h2>Bring a task.</h2><button className="cta" data-join=""><i/><span className="mono">Join waitlist</span><span className="descriptor">Request early access</span><span className="button-mark" aria-hidden="true">+</span></button></section></main>
 <footer><strong aria-label="VEKTAIL">{"VEKTAIL".split("").map((letter,i)=><span aria-hidden="true" key={i}>{letter}</span>)}</strong><a href="https://superchargeai.in/">Supercharge AI ↗</a></footer>
 <div dangerouslySetInnerHTML={{__html:join}}/><script id="interaction" dangerouslySetInnerHTML={{__html:js}}/></>
}
