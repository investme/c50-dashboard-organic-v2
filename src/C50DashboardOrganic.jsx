import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#A8E6CF","#34D399","#86EFAC","#D4AF37","#8BBF9F","#C6E7D6"];

export default function C50DashboardOrganic(){
  const [connected, setConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [coins, setCoins] = useState(null);
  const [priceHistory, setPriceHistory] = useState(null);
  const [bots, setBots] = useState(null);
  const [proposals, setProposals] = useState(null);
  const [staked, setStaked] = useState(1000);
  const [rewards, setRewards] = useState(12.4);

  useEffect(()=>{
    setTimeout(async ()=>{
      try{
        const c = await fetch("/mock-api/coins.json").then(r=>r.json());
        const p = await fetch("/mock-api/priceHistory.json").then(r=>r.json());
        const b = await fetch("/mock-api/bots.json").then(r=>r.json());
        const pr = await fetch("/mock-api/proposals.json").then(r=>r.json());
        setCoins(c); setPriceHistory(p); setBots(b); setProposals(pr);
      }catch(e){
        console.error(e);
      }
    },600);
  },[]);

  function handleConnect(){ setConnected(true); setWalletAddress("5f7a...C50WALLET"); }
  function handleDisconnect(){ setConnected(false); setWalletAddress(""); }
  function handleStake(amount){ setStaked(s=>s+amount); }
  function handleClaim(){ setRewards(0); alert("Rewards claimed (prototype)"); }

  return (
    <div className="container">
      <aside className="sidebar card">
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="logo">
          <img src="/logo.png" alt="C50" />
          <div>
            <div className="title">C50</div>
            <div className="small">Organic Growth. Real Impact.</div>
          </div>
        </motion.div>

        <nav className="nav">
          <li>Dashboard</li>
          <li>Portfolio</li>
          <li>Bots</li>
          <li>Staking</li>
          <li>Governance</li>
          <li>Reports</li>
          <li>Settings</li>
        </nav>

        <div style={{marginTop:18}}>
          {!connected ? (
            <motion.button whileHover={{scale:1.03}} whileTap={{scale:0.98}} onClick={handleConnect} style={{width:"100%",background:"#34D399",color:"#fff",padding:10,borderRadius:8,border:"none"}}>Connect Wallet</motion.button>
          ) : (
            <div style={{fontSize:13,color:"#08321a"}}>{walletAddress}</div>
          )}
        </div>

        <div className="footer">© 2025 C50 • www.C50.ai</div>
      </aside>

      <main className="main">
        <header className="header">
          <motion.div initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{duration:0.6}}>
            <div style={{fontSize:20,fontWeight:700,color:"#08321a"}}>C50 Dashboard</div>
            <div className="small">The SPY of Crypto — index + passive income</div>
          </motion.div>
          <motion.div initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} transition={{duration:0.6}} className="small">Live prototype • Light Organic Theme</motion.div>
        </header>

        <div className="kpi-grid">
          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="card">
            <div className="small">C50 Price</div>
            <div style={{fontSize:20,fontWeight:700}}>$105.23 <span style={{color:"#2E7D67",fontSize:14}}>+1.9%</span></div>
            <div className="small" style={{marginTop:8}}>Market Cap: $12.4M</div>
          </motion.div>

          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="card">
            <div className="small">SPY Comparison</div>
            <div style={{height:56, marginTop:8}}>
              {priceHistory ? (
                <LineChart width={220} height={56} data={priceHistory}>
                  <Line type="monotone" dataKey="aum" stroke="#2E7D67" strokeWidth={2} dot={false} />
                </LineChart>
              ) : <div className="loader" />}
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="card">
            <div className="small">Your Wallet</div>
            <div style={{fontSize:20,fontWeight:700}}>1,250 C50 = $131,537</div>
            <div style={{marginTop:6,color:"#D97706"}}>Rewards claimable: {rewards} C50</div>
          </motion.div>
        </div>

        <div className="charts">
          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.35}} className="card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontWeight:700,color:"#08321a"}}>Portfolio Allocation (sample top 10)</div>
              <div className="small">Allocation overview</div>
            </div>

            <div style={{display:"flex",marginTop:12,alignItems:"center"}}>
              <div style={{width:260,height:220}}>
                {coins ? (
                  <PieChart width={260} height={220}>
                    <Pie data={coins} dataKey="value" nameKey="name" cx={120} cy={100} outerRadius={80} label>
                      {coins.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                ) : <div style={{width:260,height:220}} className="loader" />}
              </div>
              <div style={{marginLeft:18}}>
                {(coins||[]).slice(0,6).map((d,i)=>(
                  <div key={d.name} style={{display:"flex",alignItems:"center",marginBottom:10}}>
                    <div style={{width:12,height:12,background:COLORS[i],borderRadius:3,marginRight:8}}></div>
                    <div style={{fontWeight:600,marginRight:10}}>{d.name}</div>
                    <div className="small">$1,000</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{marginTop:12}} className="small">Note: Initial portfolio = $50K evenly distributed across 50 coins; monthly rebalancing and admin-driven swaps.</div>
          </motion.div>

          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="card">
            <div style={{fontWeight:700,color:"#08321a"}}>Performance vs Benchmark</div>
            <div style={{marginTop:8}}>
              {priceHistory ? (
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef4ee" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="aum" stroke="#2E7D67" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <div className="loader" style={{height:220}} />}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.45}} style={{marginTop:16}} className="card">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{fontWeight:700}}>Passive Income Bots</div>
            <div className="small">Total monthly yield: 3.9%</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginTop:12}}>
            {bots ? bots.map(b=>(
              <motion.div key={b.id} whileHover={{scale:1.03}} className="card" style={{padding:12}}>
                <div className="small">{b.name}</div>
                <div style={{fontWeight:700}}>{b.apr}</div>
                <div className="small" style={{marginTop:6}}>{b.status}</div>
              </motion.div>
            )) : <div className="loader" style={{height:80}} />}
          </div>
        </motion.div>

        <div style={{marginTop:12,display:"flex",gap:12}}>
          <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.5}} className="card" style={{flex:1}}>
            <div style={{fontWeight:700}}>Weekly Market Analysis</div>
            <div className="small" style={{marginTop:8}}>Sentiment report & outlook — downloadable every Saturday.</div>
            <div style={{marginTop:12}}><button style={{background:"#D97706",color:"#fff",padding:"8px 12px",borderRadius:8,border:"none"}}>Download PDF</button></div>
          </motion.div>

          <aside style={{width:340}}>
            <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.55}} className="card">
              <div className="small">Staking</div>
              <div style={{fontSize:20,fontWeight:700}}>{staked} C50</div>
              <div style={{color:"#D97706",marginTop:6}}>Rewards: {rewards} C50</div>
              <div style={{marginTop:10,display:"flex",gap:8}}>
                <motion.button whileHover={{scale:1.03}} onClick={()=>handleStake(100)} style={{flex:1,background:"#34D399",color:"#fff",padding:8,borderRadius:8,border:"none"}}>Stake +100</motion.button>
                <motion.button whileHover={{scale:1.03}} onClick={handleClaim} style={{flex:1,background:"#D97706",color:"#fff",padding:8,borderRadius:8,border:"none"}}>Claim</motion.button>
              </div>
            </motion.div>

            <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.6}} style={{marginTop:12}} className="card">
              <div className="small">Active Proposals</div>
              <div style={{marginTop:8}}>
                {proposals ? proposals.map(p=>(
                  <div key={p.id} style={{marginBottom:10,borderRadius:8,padding:8,border:"1px solid #eef4ee"}}>
                    <div style={{fontWeight:600}}>{p.title}</div>
                    <div className="small">Ends: {p.ends}</div>
                    <div style={{height:8,background:"#f1f5f9",borderRadius:999,overflow:"hidden",marginTop:6}}>
                      <div style={{width:`{p.yes}%`,height:8,background:"#34D399"}} />
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",marginTop:8,fontSize:12}}><div>{p.yes}% Yes</div><div>{p.no}% No</div></div>
                    <div style={{marginTop:8}}><button style={{width:"100%",padding:8,borderRadius:8,background:"#34D399",color:"#fff",border:"none"}}>Vote</button></div>
                  </div>
                )) : <div className="loader" style={{height:120}} />}
              </div>
            </motion.div>

            <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.65}} style={{marginTop:12}} className="card small">
              <div style={{fontWeight:600,color:"#08321a"}}>Quick Actions</div>
              <div style={{marginTop:8,display:"grid",gap:8}}>
                <button style={{padding:8,borderRadius:8,border:"1px solid #eef4ee"}}>Send C50</button>
                <button style={{padding:8,borderRadius:8,border:"1px solid #eef4ee"}}>View Transactions</button>
                <button style={{padding:8,borderRadius:8,border:"1px solid #eef4ee"}}>Manage Bots</button>
              </div>
            </motion.div>

            <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{delay:0.7}} style={{marginTop:12}} className="card small">
              <div style={{fontWeight:600,color:"#08321a"}}>Notes</div>
              <div style={{marginTop:8}}>Admin chooses the 50 coins. Monthly rebalancing and covered call strategies run automatically. Prediction bot available to subscribers.</div>
            </motion.div>
          </aside>
        </div>

        <footer className="footer">© 2025 C50 Token • Experimental project. Not financial advice.</footer>
      </main>
    </div>
  );
}