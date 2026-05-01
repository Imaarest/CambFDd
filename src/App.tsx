/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';

const translations = {
  en: {
    lang_btn: "🇰🇭 ខ្មែរ",
    title: "AI PREDICTOR",
    subtitle: "// CAMBODIA HACK SYSTEM ACTIVE //",
    accessEnds: "Free access ends in: ",
    getSignals: "GET AI SIGNALS",
    secureSsl: "SECURE SSL",
    fastData: "FAST DATA",
    users: "12k+ USERS",
    vipAccess: "VIP ACCESS",
    latency: "SERVER LATENCY: 42ms",
    logout: "LOGOUT",
    recentPayouts: "// RECENT PAYOUTS //",
    live: "LIVE",
    chooseStream: "// CHOOSE DATA STREAM //",
    scanningUsers: "users scanning live signals",
    vipSports: "VIP Sports",
    aviatorHack: "Aviator Hack",
    minesHack: "Mines Hack",
    penaltyShoot: "Penalty Shoot",
    slotEngines: "Slot Engines",
    aiConfidence: "AI Confidence",
    successRate: "Success Rate",
    securityMapping: "Security Mapping",
    goalIndex: "Goal Index",
    volatilitySync: "Volatility Sync",
    jackpotActivated: "JACKPOT ACTIVATED",
    analyzeStream: "Analyze Stream",
    unlockStream: "Unlock Stream",
    consoleTitle: "SYSTEM CONSOLE // CENTRAL_CORE_PHNOM_PENH",
    connected: "CONNECTED",
    feedTitle: "User Success Feed",
    testimonial1: "\"Finally caught the 15x signal in aviator! My 10 dollars turned into 150 instantly. Thanks guys!\"",
    testimonial2: "\"Was skeptical but the Mines hack actually works. Safe zones are 100% accurate.\"",
    testimonial3: "\"Made 2000 bucks over the weekend with Penalty signals. 1xbet had no idea!\"",
    version: "System Version: v3.4.1 (Cambodia Stable)",
    encrypted: "All data encrypted using RSA-2048",
    educational: "For educational purposes only. Hack responsibly.",
    paymentRequired: "PAYMENT REQUIRED",
    accessFile: "ACCESS UNENCRYPTED FILE",
    expiresIn: "Stream expires in: ",
    step1Title: "Register Official Account",
    step1Desc: "Only accounts from the link below are compatible with the hack.",
    step2Title: "Minimum Deposit 10$",
    step2Desc: "The deposit must be new to synchronize with the server's prediction cycles.",
    step3Title: "Activate Predictor",
    step3Desc: "Contact the admin with your 1xbet ID to receive the activation token.",
    btnRegister: "1. REGISTER & DEPOSIT",
    btnContact: "2. CONTACT BOT FOR KEY",
    btnChannel: "HACK CHANNEL",
    btnFree: "STAY ON FREE VERSION",
    scanning: "SCANNING SERVER",
    tunneling: "Establishing tunnel to central server...",
    won: "won",
    in: "in"
  },
  km: {
    lang_btn: "🇬🇧 English",
    title: "AI PREDICTOR",
    subtitle: "// ប្រព័ន្ធហែកកម្ពុជាសកម្ម //",
    accessEnds: "ការចូលប្រើដោយឥតគិតថ្លៃបញ្ចប់នៅ៖ ",
    getSignals: "ទទួលសញ្ញា AI",
    secureSsl: "សុវត្ថិភាព SSL",
    fastData: "ទិន្នន័យលឿន",
    users: "អ្នកប្រើប្រាស់ 12k+",
    vipAccess: "ចូល VIP",
    latency: "ភាពយឺតនៃម៉ាស៊ីនមេ៖ 42ms",
    logout: "ចាកចេញ",
    recentPayouts: "// ការទូទាត់ថ្មីៗសកម្ម //",
    live: "ផ្ទាល់",
    chooseStream: "// ជ្រើសរើសចរន្តទិន្នន័យ //",
    scanningUsers: "អ្នកប្រើប្រាស់កំពុងស្កេនសញ្ញាផ្ទាល់",
    vipSports: "កីឡា VIP",
    aviatorHack: "ហែក Aviator",
    minesHack: "ហែក Mines",
    penaltyShoot: "បាញ់ប៉េណាល់ទី",
    slotEngines: "ម៉ាស៊ីនស្លុត",
    aiConfidence: "ទំនុកចិត្ត AI",
    successRate: "អត្រាជោគជ័យ",
    securityMapping: "ផែនទីសុវត្ថិភាព",
    goalIndex: "សន្ទស្សន៍គោលដៅ",
    volatilitySync: "ការធ្វើសមកាលកម្ម",
    jackpotActivated: "បានបើក JACKPOT",
    analyzeStream: "វិភាគចរន្ត",
    unlockStream: "ដោះសោចរន្ត",
    consoleTitle: "កុងសូលប្រព័ន្ធ // CENTRAL_CORE_PHNOM_PENH",
    connected: "បានភ្ជាប់",
    feedTitle: "កំណត់ត្រាជោគជ័យរបស់អ្នកប្រើប្រាស់",
    testimonial1: "\"ទីបំផុតទទួលបានសញ្ញា 15x ក្នុង aviator! 10 ដុល្លាររបស់ខ្ញុំកើនដល់ 150 ភ្លាមៗ។ អរគុណ!\"",
    testimonial2: "\"ពីដំបូងមានការសង្ស័យ តែហែក Mines ពិតជាដំណើរការ។ តំបន់សុវត្ថិភាពគឺត្រឹមត្រូវ 100%។\"",
    testimonial3: "\"រកបាន 2000 ដុល្លារចុងសប្តាហ៍ជាមួយសញ្ញា Penalty។ 1xbet មិនដឹងអ្វីសោះ!\"",
    version: "កំណែប្រព័ន្ធ៖ v3.4.1 (ស្ថេរភាព កម្ពុជា)",
    encrypted: "ទិន្នន័យទាំងអស់ត្រូវបានអ៊ិនគ្រីបដោយប្រើ RSA-2048",
    educational: "សម្រាប់គោលបំណងអប់រំតែប៉ុណ្ណោះ។ ធ្វើការហែកដោយការទទួលខុសត្រូវ។",
    paymentRequired: "ទាមទារការបង់ប្រាក់",
    accessFile: "ចូលប្រើឯកសារមិនត្រូវបានអ៊ិនគ្រីប",
    expiresIn: "ចរន្តផុតកំណត់នៅ៖ ",
    step1Title: "ចុះឈ្មោះគណនីផ្លូវការ",
    step1Desc: "មានតែគណនីពីតំណខាងក្រោមទេដែលត្រូវគ្នាជាមួយប្រព័ន្ធហែកនេះ។",
    step2Title: "ការដាក់ប្រាក់អប្បបរមា 10$",
    step2Desc: "ការដាក់ប្រាក់ត្រូវតែជាការដាក់ប្រាក់ថ្មីដើម្បីធ្វើសមកាលកម្មជាមួយវដ្តទស្សន៍ទាយរបស់ម៉ាស៊ីនមេ។",
    step3Title: "ធ្វើឱ្យ Predictor សកម្ម",
    step3Desc: "ទាក់ទងអ្នកគ្រប់គ្រងដើម្បីទទួលបានលេខកូដធ្វើឱ្យសកម្មជាមួយ 1xbet ID របស់អ្នក។",
    btnRegister: "1. ចុះឈ្មោះ និង ដាក់ប្រាក់",
    btnContact: "2. ទាក់ទង BOT សម្រាប់លេខកូដ",
    btnChannel: "ឆានែលហែក",
    btnFree: "បន្តប្រើប្រាស់កំណែឥតគិតថ្លៃ",
    scanning: "កំពុងស្កេនម៉ាស៊ីនមេ",
    tunneling: "កំពុងបង្កើតផ្លូវទៅកាន់ម៉ាស៊ីនមេកណ្តាល...",
    won: "ឈ្នះ",
    in: "ក្នុង"
  }
};

const tgBot = "https://t.me/dara_cm_bot";
const tgChannel = "https://t.me/+U1wyghh_s1JhYWVi";
const registerLink = "https://reffpa.com/L?tag=d_5239195m_45853c_&site=5239195&ad=45853&r=registration";

export default function App() {
  const [lang, setLang] = useState<'en'|'km'>('km');
  const t = translations[lang];

  const [view, setView] = useState<'language' | 'landing' | 'app'>('language');
  const [booting, setBooting] = useState(false);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [timer, setTimer] = useState(300);
  
  const [scanVisible, setScanVisible] = useState(false);
  const [scanPct, setScanPct] = useState(0);
  const [scanLog, setScanLog] = useState('');
  
  const [paywallVisible, setPaywallVisible] = useState(false);
  
  const [toastData, setToastData] = useState<{user: string, amount: string, game: string} | null>(null);
  
  const [systemLogs, setSystemLogs] = useState([
    "[OK] SYSTEM CORE INITIALIZED...",
    "[OK] ENCRYPTED TUNNEL ESTABLISHED...",
    "[OK] LISTENING FOR EVENTS..."
  ]);

  const generateWinnerData = () => {
    const gamesList = [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqBdX8SuaC1Ws7ZYuCVQstQ4qRi9A_3SWujg&s",
      "https://rotativka.com/en/wp-content/uploads/sites/3/2021/06/Mines-Demo.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThYP5CGxc52hWd4ToMHI8MIJhun5BEjHh5LQ&s",
      "https://play-lh.googleusercontent.com/ezAY-TvV3PlhYWLs8k8czRjWWSdBwFtPrw72fNpS8p6wByC0xBG-Dgt0K5ojieZXrg"
    ];
    return {
      icon: gamesList[Math.floor(Math.random() * gamesList.length)],
      user: "user_" + Math.floor(Math.random() * 90000 + 10000),
      amount: Math.floor(Math.random() * 500 + 20).toLocaleString()
    };
  };

  const [winners, setWinners] = useState(() => Array.from({length: 6}).map(() => generateWinnerData()));

  const matrixBgRef = useRef<HTMLDivElement>(null);

  // Timer interval
  useEffect(() => {
    const int = setInterval(() => {
      setTimer(prev => prev > 0 ? prev - 1 : 300);
    }, 1000);
    return () => clearInterval(int);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s}`;
  };

  // Matrix Background Simulation
  useEffect(() => {
    if (!matrixBgRef.current) return;
    const bg = matrixBgRef.current;
    
    for (let i = 0; i < 30; i++) {
      createMatrixLine(bg);
    }
  }, []);

  const createMatrixLine = (parent: HTMLElement) => {
    const line = document.createElement('div');
    line.style.position = 'absolute';
    line.style.top = '-20px';
    line.style.left = Math.random() * 100 + '%';
    line.style.fontSize = '10px';
    line.style.whiteSpace = 'nowrap';
    line.style.fontFamily = 'monospace';
    line.style.color = '#003300';
    line.innerText = Array.from({length: 40}, () => Math.random() > 0.5 ? '0' : '1').join('\n');
    line.style.transform = `translateY(${Math.random() * 100}vh)`;
    line.style.animation = `fall ${5 + Math.random() * 10}s linear infinite`;
    parent.appendChild(line);
  };

  // Toast Interval
  useEffect(() => {
    const int = setInterval(() => {
      const gList = ["Aviator", "Mines", "Penalty", "Slots", "Sports"];
      const g = gList[Math.floor(Math.random() * gList.length)];
      const user = "user_" + Math.floor(Math.random() * 900 + 100);
      const amount = Math.floor(Math.random() * 200 + 10).toLocaleString();
      setToastData({ user, amount, game: g });
      setTimeout(() => setToastData(null), 4000);
    }, 12000);
    return () => clearInterval(int);
  }, []);

  // System Logs Interval
  useEffect(() => {
    if (view !== 'app') return;
    const int = setInterval(() => {
      const events = [
        "PACKET INTERCEPTED: socket_772",
        "AI TRAINING: Iteration #4922 complete",
        "SYNCING: Stable data stream",
        "NEW USER JOINED: 114.x.x.4",
        "SIGNAL UPDATED: Aviator model recalculation",
        "BOT ACTION: Clearing cache",
        "DATABASE: Indexing payment #4912"
      ];
      setSystemLogs(prev => {
        const next = [...prev, `[${new Date().toLocaleTimeString()}] ` + events[Math.floor(Math.random() * events.length)]];
        if (next.length > 50) next.shift();
        return next;
      });
    }, 4000);
    return () => clearInterval(int);
  }, [view]);

  // Feed Interval
  useEffect(() => {
    const int = setInterval(() => {
      setWinners(prev => {
        const next = [generateWinnerData(), ...prev];
        if (next.length > 15) next.pop();
        return next;
      });
    }, 4000);
    return () => clearInterval(int);
  }, []);

  const handleEnterApp = () => {
    setBooting(true);
    setBootLogs([]);
    const sequence = [
      "CPU CHECK: [OK]",
      "NETWORK: [TUNNEL]",
      "HACK_MODULE: [LOADED]",
      "ACCESS: [GRANTED]"
    ];
    
    let i = 0;
    const int = setInterval(() => {
      if (i < sequence.length) {
        setBootLogs(prev => [...prev, "> " + sequence[i]]);
        i++;
      } else {
        clearInterval(int);
        setTimeout(() => {
          setBooting(false);
          setView('app');
        }, 500);
      }
    }, 300);
  };

  const startScan = (gameName: string) => {
    setScanVisible(true);
    setScanPct(0);
    const logs = [
      "Bypassing firewall...",
      "Injecting SQL params...",
      "Decrypting session keys...",
      `Extracting upcoming result for ${gameName}...`,
      "Data packet intercepted!",
      "Finalizing server tunnel..."
    ];
    
    let pct = 0;
    const int = setInterval(() => {
      pct += Math.floor(Math.random() * 8) + 2;
      if (pct >= 100) {
        pct = 100;
        clearInterval(int);
        setTimeout(() => {
          setScanVisible(false);
          setPaywallVisible(true);
        }, 600);
      }
      setScanPct(pct);
      if (Math.random() > 0.7) setScanLog(logs[Math.floor(Math.random() * logs.length)]);
    }, 100);
  };

  return (
    <div className="relative min-h-screen">
      <div className="matrix-bg" ref={matrixBgRef}></div>

      {/* Toast Notification */}
      <div className={`toast-win ${toastData ? 'active' : ''}`}>
        <div className="bg-green-500/20 p-2 rounded-full">
          <i className="fas fa-check-circle text-green-500 text-xl"></i>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Live Payout</span>
          <span className="text-sm font-bold">
            {toastData ? `${toastData.user} ${t.won} $${toastData.amount} ${t.in} ${toastData.game}` : ''}
          </span>
        </div>
      </div>

      {/* Floating TG Container */}
      <a href={tgChannel} target="_blank" rel="noreferrer" className="tg-float">
        <i className="fab fa-telegram-plane"></i>
      </a>

      {view === 'language' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10">
          <h1 className="text-3xl md:text-5xl tracking-widest cursor-default mb-12 text-center">
            <span>SELECT LANGUAGE</span><span className="cursor"></span>
          </h1>
          <div className="flex flex-col gap-6 w-full max-w-xs">
             <button 
                onClick={() => { setLang('km'); setView('landing'); }}
                className="bg-transparent border-2 border-green-400 text-green-400 px-8 py-4 text-xl hover:bg-green-400 hover:text-black transition-all duration-300 active:scale-95 shadow-lg shadow-green-500/20"
              >
                🇰🇭 ខ្មែរ
              </button>
              <button 
                onClick={() => { setLang('en'); setView('landing'); }}
                className="bg-transparent border-2 border-blue-400 text-blue-400 px-8 py-4 text-xl hover:bg-blue-400 hover:text-black transition-all duration-300 active:scale-95 shadow-lg shadow-blue-500/20"
              >
                🇬🇧 English
              </button>
          </div>
        </div>
      )}

      {view === 'landing' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10">
          <header className="text-center mb-12">
            <div className="bg-red-600/20 border border-red-600 text-red-500 text-xs px-3 py-1 rounded inline-block mb-4 animate-pulse uppercase font-bold">
              {t.accessEnds} <span className="landing-timer">{formatTime(timer)}</span>
            </div>
            <h1 className="text-3xl md:text-6xl tracking-widest cursor-default mb-4">
              <span>{t.title}</span><span className="cursor"></span>
            </h1>
            <p className="text-gray-500 text-lg uppercase tracking-widest">{t.subtitle}</p>
          </header>
          <div className="flex flex-col items-center">
            <button
              onClick={handleEnterApp}
              disabled={booting}
              className="bg-transparent border-2 border-green-400 text-green-400 px-12 py-4 text-xl hover:bg-green-400 hover:text-black transition-all duration-300 active:scale-95 shadow-lg shadow-green-500/20"
            >
              {booting ? <><i className="fas fa-spinner animate-spin mr-2"></i>INIT...</> : t.getSignals}
            </button>
            {bootLogs.map((log, i) => (
              <div key={i} className="text-[10px] text-gray-400 mt-2 font-mono">
                {log}
              </div>
            ))}
          </div>
          <div className="mt-8 text-xs text-gray-600 font-mono flex items-center gap-4">
            <span><i className="fas fa-shield-alt mr-1"></i>{t.secureSsl}</span>
            <span><i className="fas fa-bolt mr-1"></i>{t.fastData}</span>
            <span><i className="fas fa-user-check mr-1"></i>{t.users}</span>
          </div>
        </div>
      )}

      {view === 'app' && (
        <div className="min-h-screen container mx-auto p-4 md:p-8 relative z-10">
          <div className="w-full flex justify-between items-center mb-8 mt-12 md:mt-0">
            <div className="flex items-center gap-4">
              <button className="shimmer-btn rounded-md px-6 py-2 text-sm shadow-[0_0_10px_rgba(246,224,94,0.2)]">
                <i className="fas fa-gem mr-2 text-yellow-500"></i>{t.vipAccess}
              </button>
              <div className="text-xs text-green-800 hidden md:block">{t.latency}</div>
            </div>
            <button onClick={() => setView('landing')} className="bg-red-600/20 border border-red-600 text-red-500 px-4 py-2 rounded hover:bg-red-600 hover:text-white transition-all text-xs font-bold uppercase">
              <i className="fas fa-sign-out-alt mr-2"></i>{t.logout}
            </button>
          </div>

          <div className="mb-12">
            <h3 className="text-center text-xl mb-4 tracking-widest flex items-center justify-center uppercase">
              {t.recentPayouts}
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded ml-2 animate-pulse">{t.live}</span>
            </h3>
            <div id="live-feed-container" className="h-24 bg-black/30 border border-green-800/30 rounded-lg p-2 flex items-center space-x-4 overflow-x-hidden backdrop-blur-sm">
              {winners.map((w, i) => (
                <div key={i} className="winner-item flex-shrink-0 flex items-center bg-gray-900/50 p-2 rounded-md w-52 border border-green-900/30">
                  <img src={w.icon} alt="Game" className="w-10 h-10 rounded-md object-cover mr-3" />
                  <div className="flex flex-col text-xs overflow-hidden">
                    <span className="text-gray-200 font-bold truncate">{w.user}</span>
                    <span className="font-bold text-lime-400 text-sm">${w.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
              <h2 className="text-2xl md:text-4xl tracking-widest uppercase font-bold text-white">{t.chooseStream}</h2>
              <div className="flex items-center gap-4 bg-green-500/5 px-4 py-2 border border-green-500/20 rounded-md">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gray-800 border border-black flex items-center justify-center text-[8px]">JD</div>
                  <div className="w-6 h-6 rounded-full bg-gray-700 border border-black flex items-center justify-center text-[8px]">MK</div>
                  <div className="w-6 h-6 rounded-full bg-gray-600 border border-black flex items-center justify-center text-[8px]">+42</div>
                </div>
                <span className="text-[10px] uppercase font-bold text-gray-500 animate-pulse">434 {t.scanningUsers}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              <div className="signal-card bg-[#0d0d0d] border border-yellow-700/50 rounded-xl overflow-hidden flex flex-col group cursor-pointer" onClick={() => startScan('VIP Sports')}>
                <div className="relative h-48 overflow-hidden">
                  <img src="https://iili.io/KOce6qG.png" className="w-full h-full object-cover filter blur-[3px] group-hover:blur-0 transition-all duration-500" alt="VIP" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <i className="fas fa-lock text-yellow-500 text-4xl group-hover:scale-110 transition-transform"></i>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-yellow-300 mb-2 text-center">{t.vipSports}</h3>
                  <div className="flex items-center justify-between text-[10px] mb-1 font-bold uppercase text-gray-500">
                    <span>{t.aiConfidence}</span>
                    <span className="text-yellow-500">99.8%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full mb-4 overflow-hidden">
                    <div className="h-full bg-yellow-500 w-[99%] shadow-[0_0_10px_#eab308]"></div>
                  </div>
                  <button className="w-full bg-yellow-600 text-black py-2 font-bold hover:bg-yellow-500 uppercase text-xs">{t.analyzeStream}</button>
                </div>
              </div>

              <div className="signal-card bg-[#0d0d0d] border border-green-800/50 rounded-xl overflow-hidden flex flex-col group cursor-pointer" onClick={() => startScan('Aviator')}>
                <div className="relative h-48">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqBdX8SuaC1Ws7ZYuCVQstQ4qRi9A_3SWujg&s" className="w-full h-full object-cover" alt="Aviator" />
                  <div className="absolute top-2 right-2 bg-green-500 text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-[0_0_10px_#22c55e]">HOT</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-center">{t.aviatorHack}</h3>
                  <div className="flex items-center justify-between text-[10px] mb-1 font-bold uppercase text-gray-500">
                    <span>{t.successRate}</span>
                    <span className="text-green-500">94.2%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full mb-4 overflow-hidden">
                    <div className="h-full bg-green-500 w-[94%] shadow-[0_0_10px_#22c55e]"></div>
                  </div>
                  <button className="w-full bg-green-600 text-black py-2 font-bold hover:bg-green-500 uppercase text-xs">{t.analyzeStream}</button>
                </div>
              </div>

              <div className="signal-card bg-[#0d0d0d] border border-green-800/50 rounded-xl overflow-hidden flex flex-col group cursor-pointer" onClick={() => startScan('Mines')}>
                <div className="relative h-48">
                  <img src="https://rotativka.com/en/wp-content/uploads/sites/3/2021/06/Mines-Demo.jpg" className="w-full h-full object-cover" alt="Mines" />
                  <div className="absolute top-2 right-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">STABLE</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-center">{t.minesHack}</h3>
                  <div className="flex items-center justify-between text-[10px] mb-1 font-bold uppercase text-gray-500">
                    <span>{t.securityMapping}</span>
                    <span className="text-green-500">97.0%</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full mb-4 overflow-hidden">
                    <div className="h-full bg-green-500 w-[97%] shadow-[0_0_10px_#22c55e]"></div>
                  </div>
                  <button className="w-full bg-green-600 text-black py-2 font-bold hover:bg-green-500 uppercase text-xs">{t.analyzeStream}</button>
                </div>
              </div>

              <div className="signal-card bg-[#0d0d0d] border border-fuchsia-800/30 rounded-xl overflow-hidden flex flex-col group cursor-pointer" onClick={() => startScan('Slots')}>
                <div className="relative h-48 overflow-hidden">
                  <img src="https://placehold.co/600x400/0d0d0d/d946ef?text=SLOTS" className="w-full h-full object-cover filter blur-[3px]" alt="Slots" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <i className="fas fa-lock text-fuchsia-500 text-4xl group-hover:scale-110 transition-transform"></i>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-fuchsia-300 mb-2 text-center">{t.slotEngines}</h3>
                  <div className="flex items-center justify-between text-[10px] mb-1 font-bold uppercase text-gray-500">
                    <span>{t.volatilitySync}</span>
                    <span className="text-fuchsia-500">{t.jackpotActivated}</span>
                  </div>
                  <div className="h-1 bg-gray-900 rounded-full mb-4 overflow-hidden">
                    <div className="h-full bg-fuchsia-600 w-[100%] shadow-[0_0_10px_#d946ef]"></div>
                  </div>
                  <button className="w-full bg-fuchsia-600 text-white py-2 font-bold uppercase text-xs">{t.unlockStream}</button>
                </div>
              </div>
            </div>

            <div className="mt-16 bg-[#050505] border border-green-900/20 rounded-lg overflow-hidden shadow-2xl">
              <div className="bg-green-900/10 border-b border-green-900/20 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                  </div>
                  <span className="text-[10px] font-mono text-green-700 uppercase tracking-widest ml-2">{t.consoleTitle}</span>
                </div>
                <div className="text-[10px] font-mono text-green-900 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
                  {t.connected}
                </div>
              </div>
              <div className="p-4 h-32 overflow-y-auto font-mono text-[10px] text-green-800 space-y-1">
                {systemLogs.map((lg, i) => (
                  <div key={i}>{lg}</div>
                ))}
              </div>
            </div>
          </div>

          <section className="mt-20 border-t border-green-900/30 pt-12">
            <h3 className="text-center text-2xl mb-8 tracking-widest uppercase font-bold text-gray-400">{t.feedTitle}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 border border-white/10 p-4 rounded-lg italic text-sm text-gray-300">
                {t.testimonial1}
                <div className="mt-2 font-bold text-green-500 text-xs">- Dara_CM_92</div>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-lg italic text-sm text-gray-300">
                {t.testimonial2}
                <div className="mt-2 font-bold text-green-500 text-xs">- Soksan_BetKing</div>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-lg italic text-sm text-gray-300">
                {t.testimonial3}
                <div className="mt-2 font-bold text-green-500 text-xs">- Rith_HacksX</div>
              </div>
            </div>
          </section>

          <footer className="mt-20 text-center text-[10px] text-gray-700 font-mono pb-8 uppercase space-y-2">
            <div>{t.version}</div>
            <div>{t.encrypted}</div>
            <div className="text-red-900/50">{t.educational}</div>
          </footer>
        </div>
      )}

      {/* Overlays */}
      {scanVisible && (
        <div className="scan-overlay z-[200]">
          <div className="w-64 h-64 relative mb-8">
            <div className="absolute inset-0 border-4 border-dashed border-green-500 rounded-full animate-[spin_4s_linear_infinite]"></div>
            <div className="absolute inset-4 border-2 border-green-500/30 rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <i className="fas fa-microchip text-4xl mb-2 animate-pulse"></i>
              <span className="text-xs uppercase tracking-widest font-bold">{t.scanning}</span>
              <span className="text-2xl font-bold mt-1">{scanPct}%</span>
            </div>
          </div>
          <div className="text-xs font-mono text-green-800 max-w-sm text-center">
            {scanLog || t.tunneling}
          </div>
        </div>
      )}

      {paywallVisible && (
        <div className="fixed inset-0 bg-black/95 modal-blur flex items-center justify-center p-4 z-[300] overflow-y-auto">
          <div className="bg-[#0a0a0a] border-2 border-red-600 error-glow rounded-lg max-w-md w-full p-8 text-center relative my-auto">
            <button onClick={() => setPaywallVisible(false)} className="absolute top-3 left-3 text-red-600 hover:text-white transition-colors z-10">
              <i className="fas fa-times text-xl"></i>
            </button>
            <div className="absolute top-0 right-0 p-2 bg-red-600 text-black text-[10px] font-bold uppercase">{t.paymentRequired}</div>
            
            <div className="mb-4">
              <i className="fas fa-key text-red-600 text-6xl animate-pulse"></i>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tighter uppercase">{t.accessFile}</h2>
            <div className="text-red-500 font-bold mb-6 text-sm flex items-center justify-center gap-2">
              <i className="fas fa-clock"></i> {t.expiresIn} <span className="underline">{formatTime(timer)}</span>
            </div>
            
            <div className="space-y-4 mb-8 text-left">
              <div className="flex items-start">
                <div className="step-circle">1</div>
                <div>
                  <p className="text-xs text-white font-bold uppercase">{t.step1Title}</p>
                  <p className="text-[10px] text-gray-500">{t.step1Desc}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="step-circle">2</div>
                <div>
                  <p className="text-xs text-white font-bold uppercase">{t.step2Title}</p>
                  <p className="text-[10px] text-gray-500">{t.step2Desc}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="step-circle">3</div>
                <div>
                  <p className="text-xs text-white font-bold uppercase">{t.step3Title}</p>
                  <p className="text-[10px] text-gray-500">{t.step3Desc}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a href={registerLink} target="_blank" rel="noreferrer" className="w-full bg-blue-600 text-white py-4 font-black hover:bg-blue-500 transition-all active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.4)] uppercase tracking-widest text-center text-sm">
                <i className="fas fa-external-link-alt mr-2"></i>{t.btnRegister}
              </a>
              <a href={tgBot} target="_blank" rel="noreferrer" className="w-full bg-white text-black py-3 font-bold hover:bg-gray-200 transition-all uppercase tracking-widest text-center text-xs">
                <i className="fab fa-telegram mr-2"></i>{t.btnContact}
              </a>
              <a href={tgChannel} target="_blank" rel="noreferrer" className="w-full bg-[#0088cc] text-white py-3 font-bold hover:bg-[#0077b5] transition-all uppercase tracking-widest text-center text-xs">
                <i className="fab fa-telegram-plane mr-2"></i>{t.btnChannel}
              </a>
              <button onClick={() => setPaywallVisible(false)} className="w-full bg-gray-900/40 border border-gray-800 text-gray-500 py-3 font-bold hover:bg-gray-800 hover:text-gray-300 transition-all uppercase tracking-widest text-[10px] mt-2">
                {t.btnFree}
              </button>
            </div>
            <div className="absolute -bottom-10 -left-10 opacity-5 pointer-events-none">
              <i className="fas fa-shield-alt text-9xl"></i>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}