import React, { useEffect, useState } from 'react'

const START_LINES = [
  "Yo, what’s up? I’m Jesse Jarvis — JJ if you want.",
  "Think Jesse Pinkman energy + Jarvis intelligence.",
  "I’ll keep it real. Ready to do something useful or just vibe?"
]

export default function App(){
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  useEffect(()=>{
    let i = 0
    const id = setInterval(()=>{
      if(i < START_LINES.length){
        setMessages(m => [...m, {who:'JJ', text: START_LINES[i]}])
        i++
      } else clearInterval(id)
    }, 700)
    return ()=> clearInterval(id)
  },[])

  function pushUser(text){
    setMessages(m => [...m, {who:'You', text}])
  }

  function pushJJ(text){
    setMessages(m => [...m, {who:'JJ', text}])
  }

  function handleSend(){
    if(!input.trim()) return
    const t = input.trim()
    pushUser(t)
    const lower = t.toLowerCase()
    if(lower.includes('post')) pushJJ('Honestly? Could be better. Shorten it and try again.')
    else if(lower.includes('skip')) pushJJ('Skipping again? Classic. Don\'t cry when your streak dies.')
    else if(lower.includes('game')) pushJJ('Starting a 30s challenge — no mercy.')
    else pushJJ('Alright. Keep going. I\'m watching.')
    setInput('')
  }

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#f7f7ff'}}>
      <div style={{width:980,background:'#fff',borderRadius:12,boxShadow:'0 8px 30px rgba(0,0,0,0.08)',overflow:'hidden'}}>
        <div style={{padding:18,borderBottom:'1px solid #f1f1f5',fontWeight:700,color:'#6d28d9'}}>LIMITLESS — JJ</div>
        <div style={{display:'flex',gap:16,padding:18}}>
          <div style={{flex:2}}>
            <div style={{padding:12,borderRadius:10,minHeight:300,maxHeight:420,overflow:'auto',background:'linear-gradient(180deg,#fbfbff,#fff)'}}>
              {messages.map((m,i)=>(
                <div key={i} style={{marginBottom:8, textAlign: m.who==='JJ'?'left':'right'}}>
                  <div style={{fontSize:12,color:'#6b7280'}}>{m.who}</div>
                  <div style={{background: m.who==='JJ'? '#eef2ff':'#fff7ed', display:'inline-block', padding:8, borderRadius:8, marginTop:4}}>{m.text}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:8,marginTop:12}}>
              <button onClick={()=>{pushUser("Let's be productive"); pushJJ('Top 3: Glow-Up micro task, post in People, 10-min lesson')}} style={{padding:'8px 12px',borderRadius:8,background:'#6d28d9',color:'#fff',border:'none'}}>Let's be productive</button>
              <button onClick={()=>{pushUser('Just vibing'); pushJJ('Chill mode: memes, quick game, or music recs')}} style={{padding:'8px 12px',borderRadius:8,background:'#f3f4f6',border:'none'}}>Just vibing</button>
              <button onClick={()=>{pushUser('Surprise me'); pushJJ('Surprise: post a throwback or start a quick challenge')}} style={{padding:'8px 12px',borderRadius:8,background:'#ffedd5',border:'none'}}>Surprise me</button>
            </div>
            <div style={{display:'flex',gap:8,marginTop:12}}>
              <input value={input} onChange={e=>setInput(e.target.value)} placeholder='Talk to JJ... (post / skip / game)' style={{flex:1,padding:10,borderRadius:8,border:'1px solid #e6e6f0'}}/>
              <button onClick={handleSend} style={{padding:'10px 14px',borderRadius:8,background:'#10b981',color:'#fff',border:'none'}}>Send</button>
            </div>
          </div>
          <aside style={{flex:1,display:'flex',flexDirection:'column',gap:12}}>
            <div style={{padding:12,borderRadius:10,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.03)'}}><strong>Stuff</strong><div style={{color:'#6b7280',fontSize:13}}>Daily snapshot — streaks, tasks</div></div>
            <div style={{padding:12,borderRadius:10,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.03)'}}><strong>People</strong><div style={{color:'#6b7280',fontSize:13}}>See friends & hot posts</div></div>
            <div style={{padding:12,borderRadius:10,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.03)'}}><strong>Glow-Up</strong><div style={{color:'#6b7280',fontSize:13}}>Habits & micro-tasks</div></div>
            <div style={{padding:12,borderRadius:10,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.03)'}}><strong>Mess Around</strong><div style={{color:'#6b7280',fontSize:13}}>Games & dares</div></div>
          </aside>
        </div>
        <div style={{padding:12,borderTop:'1px solid #f1f1f5',color:'#6b7280'}}>Demo prototype — ready for Vercel</div>
      </div>
    </div>
  )
}
