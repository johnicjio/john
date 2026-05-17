import React, { useState } from 'react';
import { 
    Home, LayoutDashboard, LogOut, Info, Phone, 
    ShieldAlert, FileText, Newspaper, AlertTriangle, 
    CheckCircle2, Clock, Search, Activity, Lock, 
    ChevronRight, ShieldCheck, AlertCircle
} from 'lucide-react';

// --- CUSTOM CSS FOR ANIMATIONS & SCROLLBARS ---
const styles = `
  @keyframes ticker {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }
  .ticker-content {
    display: inline-block;
    white-space: nowrap;
    animation: ticker 30s linear infinite;
  }
  .ticker-content:hover {
    animation-play-state: paused;
  }
  
  ::-webkit-scrollbar {
    width: 8px;
  }
  ::-webkit-scrollbar-track {
    background: #f1f5f9; 
  }
  ::-webkit-scrollbar-thumb {
    background: #1e3a8a; /* Navy Blue */
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: #172554; 
  }
`;

// --- DATA MODULES WITH REAL IMAGES ---

const SCAMS_DATA = [
    {
        id: 10,
        title: "Courier / Customs Scams",
        image: "image_2616e8.png",
        desc: "Scammers pose as customs or courier companies claiming a package addressed to you contains illegal items, demanding a 'penalty' to avoid police action.",
        tips: ["Do not pay penalties for packages you didn't order.", "Verify directly with the official courier company.", "Customs officials do not demand money via WhatsApp."]
    },
    {
        id: 1,
        title: "AI Voice & Deepfake Scams",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Scammers use AI to clone voices of loved ones or create deepfake videos to simulate distress (e.g., accidents, arrests) and demand immediate fund transfers.",
        tips: ["Establish a family 'safe word'.", "Call back the person on their original known number.", "Never send money in a state of panic."]
    },
    {
        id: 2,
        title: "Malicious APK (App) Drops",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fraudsters send APK files via WhatsApp disguised as banking rewards or system updates. Once installed, malware steals OTPs and empties accounts.",
        tips: ["Never install apps from unverified sources or APK files.", "Only use Google Play Store or Apple App Store.", "Keep 'Install from Unknown Sources' disabled."]
    },
    {
        id: 3,
        title: "UPI 'Collect Request' Fraud",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Scammers claiming to send you money will ask you to enter your UPI PIN. Entering your PIN approves a deduction from your account, not a deposit.",
        tips: ["UPI PIN is ONLY used to SEND money, never to receive.", "Ignore unknown payment requests on UPI apps.", "Verify the receiver's details before paying."]
    },
    {
        id: 4,
        title: "Mule Account Recruitment",
        image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fake 'Work from Home' jobs ask you to receive funds in your bank account and transfer them elsewhere, turning you into a money mule for illicit funds.",
        tips: ["Never allow strangers to use your bank account.", "Be wary of jobs requiring no skills but offering high pay.", "Report suspicious account activity immediately."]
    },
    {
        id: 5,
        title: "Investment & Crypto Scams",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fraudulent platforms promise guaranteed, massive returns on crypto or stock investments, only to vanish once you deposit your capital.",
        tips: ["Verify if the platform is SEBI registered.", "If it sounds too good to be true, it is.", "Do independent research before investing."]
    },
    {
        id: 6,
        title: "Sextortion / Romance Scams",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fake profiles lure victims into intimate video calls, record the screen, and then extort money by threatening to leak the video to family and friends.",
        tips: ["Do not accept random video calls from unknown numbers.", "Keep social media profiles locked/private.", "If blackmailed, do not pay. Report to police immediately."]
    },
    {
        id: 7,
        title: "Phishing & Smishing",
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fake SMS/Emails claiming your PAN/Bank account will be blocked unless you click a link and update your KYC details immediately.",
        tips: ["Never click on links received in unsolicited SMS.", "Banks will never ask for OTP/PIN via SMS links.", "Visit the official bank app or branch for updates."]
    },
    {
        id: 8,
        title: "E-Commerce Fraud Sites",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Heavily discounted luxury items advertised on social media lead to fake checkout pages that steal credit card information or never deliver goods.",
        tips: ["Check the website URL for spelling errors.", "Look for independent customer reviews.", "Prefer Cash on Delivery (COD) for new sites."]
    },
    {
        id: 9,
        title: "Tech Support Scams",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&h=400&q=80",
        desc: "Fake pop-ups appear on your computer claiming it is infected with a virus, urging you to call a toll-free number where scammers ask for remote access.",
        tips: ["Never call numbers from browser pop-ups.", "Do not give remote desktop access to strangers.", "Use legitimate antivirus software."]
    }
];

const NEWS_DATA = [
    {
        id: 1,
        title: "I4C & RBI Join Forces to Curtail Mule Accounts using AI",
        date: "May 12, 2026",
        category: "Policy & Tech",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
        summary: "The Indian Cyber Crime Coordination Centre (I4C) signed an MoU with the Reserve Bank Innovation Hub to use an AI-driven system to detect and cull hidden mule accounts used in cyber frauds. This marks a significant step in the proactive detection of financial crimes.",
        link: "https://pib.gov.in/"
    },
    {
        id: 2,
        title: "Alert: Malicious WhatsApp APK Scams Lead to Heavy Losses",
        date: "May 16, 2026",
        category: "Threat Alert",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80",
        summary: "A homemaker in Bengaluru lost over ₹4.4 lakh after inadvertently downloading an APK file sent on WhatsApp while her children were playing games on her phone. Authorities warn against downloading files outside official app stores.",
        link: "https://cybercrime.gov.in/Webform/Crime_NodalGrivanceList.aspx"
    },
    {
        id: 3,
        title: "NCRB Data: Cybercrime Up by 18%, Fraud Biggest Motive",
        date: "May 07, 2026",
        category: "Report",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=600&q=80",
        summary: "Cases of cybercrime jumped by 18% in the latest reporting period. Financial frauds and cheating remain the highest motive, increasingly targeting Tier-2 and Tier-3 cities as digital adoption grows rapidly.",
        link: "https://ncrb.gov.in/en/crime-in-india"
    },
    {
        id: 4,
        title: "New 'MuleHunter.ai' Deployed to Detect Digital Frauds",
        date: "May 13, 2026",
        category: "Innovation",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80",
        summary: "A new AI tool helps in proactive detection of money laundering channels, severely crippling the infrastructure used by cybercriminals to move stolen funds quickly across different bank accounts.",
        link: "https://i4c.mha.gov.in/"
    },
    {
        id: 5,
        title: "CERT-In Issues High Severity Warning for Android Users",
        date: "May 15, 2026",
        category: "Advisory",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
        summary: "The Indian Computer Emergency Response Team (CERT-In) has reported multiple vulnerabilities in older Android versions, urging users to immediately update their devices to patch security flaws.",
        link: "https://www.cert-in.org.in/"
    },
    {
        id: 6,
        title: "CBI Busts International Tech Support Scam Call Center",
        date: "May 10, 2026",
        category: "Law Enforcement",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
        summary: "A joint operation by the CBI and local police dismantled a massive illegal call center defrauding foreign and domestic nationals by posing as tech support representatives from major tech firms.",
        link: "https://cbi.gov.in/press-releases"
    },
    {
        id: 7,
        title: "SEBI Proposes New Framework to Curb 'Finfluencer' Scams",
        date: "May 05, 2026",
        category: "Policy & Tech",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
        summary: "The Securities and Exchange Board of India aims to strictly regulate unregistered financial influencers promoting high-risk crypto assets and unverified investment schemes on social media.",
        link: "https://www.sebi.gov.in/"
    },
    {
        id: 8,
        title: "DoT Blocks 1.5 Lakh Numbers Linked to Cyber Fraud",
        date: "April 28, 2026",
        category: "Action Taken",
        image: "https://images.unsplash.com/photo-1544654803-b69140b285a1?auto=format&fit=crop&w=600&q=80",
        summary: "Under the Sanchar Saathi initiative, the Department of Telecom has deactivated thousands of SIM cards obtained using forged documents to conduct financial frauds across the country.",
        link: "https://sancharsaathi.gov.in/"
    },
    {
        id: 9,
        title: "500+ Fake E-Commerce Websites Taken Down Ahead of Sales",
        date: "April 22, 2026",
        category: "Threat Alert",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=600&q=80",
        summary: "Cyber authorities have proactively blocked hundreds of fraudulent domains offering unbelievably heavy discounts on luxury items to protect consumers from phishing and financial theft.",
        link: "https://cybercrime.gov.in/"
    }
];

// --- MAIN APPLICATION COMPONENT ---

export default function App() {
    const [activeTab, setActiveTab] = useState('home');

    const navItems = [
        { name: 'Home', icon: Home, id: 'home' },
        { name: 'Scams & Awareness', icon: ShieldAlert, id: 'scams' },
        { name: 'Report Cyber Crime', icon: FileText, id: 'report' },
        { name: 'Press & News', icon: Newspaper, id: 'news' },
        { name: 'Nodal Agencies', icon: LayoutDashboard, id: 'admin' },
        { name: 'Contact Us', icon: Phone, id: 'about' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
            <style>{styles}</style>
            
            {/* Sidebar Navigation - Official Navy Blue */}
            <div className="w-72 bg-[#0A192F] text-white flex flex-col z-20 shadow-2xl shrink-0">
                <div className="p-6 flex flex-col items-center gap-3 border-b border-slate-700/50 bg-[#061121]">
                    {/* Simulated State Emblem placeholder area */}
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2 shadow-lg">
                        <ShieldCheck className="text-orange-500 w-10 h-10" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-lg font-bold uppercase tracking-wide text-white">Cyber Secure India</h1>
                        <p className="text-xs text-orange-400 font-semibold tracking-wider mt-1">National Awareness Portal</p>
                    </div>
                </div>
                
                <div className="flex-1 py-4 flex flex-col gap-1 px-3 overflow-y-auto">
                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider px-4 mb-2 mt-4">Citizen Services</p>
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 text-left ${
                                activeTab === item.id 
                                ? 'bg-orange-500 text-white shadow-md font-medium' 
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <item.icon className="w-5 h-5 shrink-0" />
                            <span className="text-sm tracking-wide">{item.name}</span>
                            {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
                        </button>
                    ))}
                </div>

                <div className="p-6 bg-[#061121] border-t border-slate-700/50 text-center">
                     <p className="text-xs text-slate-400 mb-2">National Cyber Crime Helpline</p>
                     <div className="bg-red-600 text-white font-bold text-2xl py-2 rounded-md tracking-widest shadow-lg flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" /> 1930
                     </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 relative z-10 overflow-y-auto overflow-x-hidden scroll-smooth flex flex-col">
                
                {/* Official Top Banner */}
                <div className="bg-white border-b border-slate-200 shadow-sm shrink-0">
                    <div className="h-1.5 w-full flex">
                        <div className="h-full flex-1 bg-[#FF9933]"></div> {/* Saffron */}
                        <div className="h-full flex-1 bg-white"></div>     {/* White */}
                        <div className="h-full flex-1 bg-[#138808]"></div> {/* Green */}
                    </div>
                    <div className="flex items-center px-8 py-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                            <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-bold">GOV.IN</span>
                            Ministry of Home Affairs Initiative
                        </div>
                    </div>
                </div>

                {/* Ticker Alert (Typical Indian News/Govt Style) */}
                <div className="bg-red-600 text-white shrink-0 flex items-center shadow-md z-10 relative">
                    <div className="bg-red-800 font-bold uppercase text-xs px-4 py-2 shrink-0 flex items-center gap-2 z-20">
                        <AlertCircle className="w-4 h-4 animate-pulse" /> Alerts
                    </div>
                    <div className="overflow-hidden flex-1 text-sm font-medium py-2">
                        <div className="ticker-content">
                            <span>** URGENT PUBLIC NOTICE ** Citizens are advised NOT to click on unknown links received via SMS claiming electricity disconnection. | </span>
                            <span>Beware of fake customer care numbers found on search engines. Always visit the official website. | </span>
                            <span>Do not share OTP, PIN, or CVV with anyone. Bank officials never ask for these details. | </span>
                            <span>Report financial fraud immediately by calling 1930 to freeze the transaction.</span>
                        </div>
                    </div>
                </div>

                {/* Views Render */}
                <div className="flex-1 bg-slate-50 relative">
                    {activeTab === 'home' && <HomeView setActiveTab={setActiveTab} />}
                    {activeTab === 'scams' && <ScamsView />}
                    {activeTab === 'report' && <ReportTrackView />}
                    {activeTab === 'news' && <NewsView />}
                    {['admin', 'about'].includes(activeTab) && (
                        <div className="flex items-center justify-center h-full text-slate-400 flex-col gap-4 py-20">
                            <Info className="w-16 h-16 opacity-50" />
                            <p className="text-xl font-medium">Information under this section is currently being updated.</p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <footer className="bg-[#0A192F] text-slate-400 text-sm py-6 text-center shrink-0 border-t-4 border-[#FF9933]">
                    <p>© 2026 Cyber Secure India Awareness Portal. Issued in Public Interest.</p>
                    <p className="mt-1 text-xs">This is a simulated awareness interface. In case of actual emergency, call 1930.</p>
                </footer>
            </div>
        </div>
    );
}

// --- SUBVIEWS ---

function HomeView({ setActiveTab }) {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <div className="relative bg-white overflow-hidden">
                <div className="absolute inset-0 bg-blue-900/5 z-0"></div>
                <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm border border-orange-200">
                            <ShieldCheck className="w-4 h-4" /> Cyber Safe India
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0A192F] leading-tight">
                            Stay Vigilant.<br/>Stay Safe Online.
                        </h2>
                        <p className="text-slate-600 text-lg md:text-xl font-medium max-w-lg border-l-4 border-orange-500 pl-4">
                            Awareness is your strongest defense against cyber criminals. Learn about common scams and report incidents immediately.
                        </p>
                        <div className="pt-4 flex flex-wrap gap-4">
                            <button 
                                onClick={() => setActiveTab('report')}
                                className="bg-[#1e3a8a] hover:bg-[#172554] text-white font-bold py-3 px-8 rounded shadow-lg transition-all"
                            >
                                File a Complaint
                            </button>
                            <button 
                                onClick={() => setActiveTab('scams')}
                                className="bg-white hover:bg-slate-50 text-[#1e3a8a] font-bold py-3 px-8 rounded shadow-md border border-slate-200 transition-all"
                            >
                                View Safety Tips
                            </button>
                        </div>
                    </div>
                    
                    {/* Hero Graphic / Awareness Poster Style */}
                    <div className="flex-1 w-full relative">
                        <div className="bg-white p-4 rounded-xl shadow-2xl border border-slate-100 relative z-10 transform md:rotate-2">
                            <img 
                                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80" 
                                alt="Cyber Security" 
                                className="w-full h-auto rounded-lg object-cover"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white p-4 rounded-lg shadow-xl font-bold text-lg">
                                Dial <span className="text-3xl block">1930</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats / Info Ribbon */}
            <div className="bg-[#f8fafc] border-y border-slate-200 py-10 px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-6 bg-white rounded shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Activity className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Identify Scams</h4>
                        <p className="text-slate-600 text-sm">Learn to recognize red flags in SMS, emails, and calls.</p>
                    </div>
                    <div className="p-6 bg-white rounded shadow-sm border border-slate-100 relative transform md:-translate-y-4 shadow-md">
                        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Report Instantly</h4>
                        <p className="text-slate-600 text-sm">Golden hour reporting (within 1-2 hours) increases chances of fund recovery.</p>
                    </div>
                    <div className="p-6 bg-white rounded shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-800 mb-2">Stay Secure</h4>
                        <p className="text-slate-600 text-sm">Implement 2FA and strong passwords to protect your identity.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ScamsView() {
    return (
        <div className="p-8 max-w-7xl mx-auto pb-24">
            <div className="mb-10 border-b-2 border-orange-500 pb-4 inline-block">
                <h2 className="text-3xl font-bold text-[#0A192F] uppercase tracking-wide">Common Modus Operandi & Safety</h2>
                <p className="text-slate-600 mt-2 font-medium">Issued in public interest. Please read and share with your family.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SCAMS_DATA.map((scam) => (
                    <div key={scam.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col">
                        <div className="h-48 overflow-hidden relative bg-slate-200">
                            <img 
                                src={scam.image} 
                                alt={scam.title} 
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                onError={(e) => {
                                    e.target.onerror = null; 
                                    e.target.src = "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&h=400&q=80";
                                }} 
                            />
                            <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 uppercase shadow">Alert</div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold text-[#0A192F] mb-3">{scam.title}</h3>
                            <p className="text-slate-600 text-sm mb-4 flex-1">{scam.desc}</p>
                            
                            <div className="bg-green-50 border border-green-200 rounded p-4 mt-auto">
                                <h4 className="text-sm font-bold text-green-800 mb-2 flex items-center gap-2 border-b border-green-200 pb-2">
                                    <ShieldCheck className="w-4 h-4" /> PRECAUTIONS
                                </h4>
                                <ul className="space-y-2">
                                    {scam.tips.map((tip, idx) => (
                                        <li key={idx} className="text-xs text-slate-700 flex items-start gap-2 font-medium">
                                            <span className="text-green-600 font-bold mt-0.5">•</span>
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ReportTrackView() {
    const [tab, setTab] = useState('guidance'); 
    const [trackingId, setTrackingId] = useState('');
    const [showStatus, setShowStatus] = useState(false);

    const handleTrack = (e) => {
        e.preventDefault();
        if(trackingId.trim().length > 5) {
            setShowStatus(true);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="mb-8 border-b-2 border-orange-500 pb-4 inline-block">
                <h2 className="text-3xl font-bold text-[#0A192F] uppercase tracking-wide">Complaint Resolution Center</h2>
            </div>
            
            {/* Tabs - Official styling */}
            <div className="flex mb-8 border-b border-slate-300">
                {['guidance', 'file', 'track'].map((t) => (
                    <button 
                        key={t}
                        onClick={() => { setTab(t); setShowStatus(false); }}
                        className={`px-8 py-3 font-bold uppercase text-sm tracking-wide transition-all border-b-4 ${
                            tab === t 
                            ? 'border-[#1e3a8a] text-[#1e3a8a] bg-blue-50' 
                            : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                        }`}
                    >
                        {t === 'file' ? 'File Complaint' : t === 'track' ? 'Track Status' : 'SOP & Guidance'}
                    </button>
                ))}
            </div>

            {/* Content Areas */}
            <div className="bg-white shadow-lg border border-slate-200 rounded-lg p-8 min-h-[500px]">
                
                {tab === 'guidance' && (
                    <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
                        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
                            <h3 className="text-lg font-bold text-orange-800 mb-1">Standard Operating Procedure (SOP)</h3>
                            <p className="text-orange-700 text-sm font-medium">Follow these critical steps immediately upon discovering a cyber fraud.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border border-slate-200 p-6 rounded hover:shadow-md transition-shadow">
                                <h4 className="text-[#1e3a8a] font-bold text-lg mb-3 flex items-center gap-3 border-b border-slate-100 pb-3">
                                    <span className="bg-[#1e3a8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                                    Immediate Action
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed">Call the National Helpline <strong className="text-red-600 text-base">1930</strong> instantly. Time is crucial. Contact your bank to block compromised debit/credit cards and freeze your account to prevent further unauthorized deductions.</p>
                            </div>
                            <div className="border border-slate-200 p-6 rounded hover:shadow-md transition-shadow">
                                <h4 className="text-[#1e3a8a] font-bold text-lg mb-3 flex items-center gap-3 border-b border-slate-100 pb-3">
                                    <span className="bg-[#1e3a8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                                    Preserve Evidence
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed">Do <b>not</b> delete WhatsApp chats, emails, or SMS. Take clear screenshots of the scammer's profile, phone numbers, payment UPI IDs, and transaction reference numbers (UTR).</p>
                            </div>
                            <div className="border border-slate-200 p-6 rounded hover:shadow-md transition-shadow">
                                <h4 className="text-[#1e3a8a] font-bold text-lg mb-3 flex items-center gap-3 border-b border-slate-100 pb-3">
                                    <span className="bg-[#1e3a8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                                    Secure Devices
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed">Change passwords for affected accounts immediately using a different, safe device. If you downloaded an unknown app (APK), format your phone or run a reliable antivirus scan.</p>
                            </div>
                            <div className="border border-slate-200 p-6 rounded hover:shadow-md transition-shadow">
                                <h4 className="text-[#1e3a8a] font-bold text-lg mb-3 flex items-center gap-3 border-b border-slate-100 pb-3">
                                    <span className="bg-[#1e3a8a] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                                    Register Online
                                </h4>
                                <p className="text-slate-600 text-sm leading-relaxed">Use the 'File Complaint' tab here to generate an official acknowledgment number. You will need your Govt ID (Aadhaar/PAN), bank passbook copy, and the evidence gathered in Step 2.</p>
                            </div>
                        </div>
                    </div>
                )}

                {tab === 'file' && (
                    <div className="max-w-3xl mx-auto animate-[fadeIn_0.3s_ease-out]">
                         <div className="bg-slate-100 p-4 rounded mb-6 text-sm text-slate-700 font-medium border border-slate-200">
                             <strong>Note:</strong> Providing false information to law enforcement is a punishable offense. Ensure all details are accurate.
                         </div>
                         <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Category of Complaint *</label>
                                    <select className="w-full bg-white border border-slate-300 rounded p-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]">
                                        <option>-- Select Category --</option>
                                        <option>Online Financial Fraud</option>
                                        <option>Social Media Related Crime</option>
                                        <option>Hacking / Ransomware</option>
                                        <option>Cryptocurrency Fraud</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Date & Time of Incident *</label>
                                    <input type="datetime-local" className="w-full bg-white border border-slate-300 rounded p-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]" />
                                </div>
                             </div>
                             <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Suspect Details (Platform / Number / UPI ID)</label>
                                <input type="text" placeholder="e.g., Whatsapp Number: +91-XXXXX, UPI: scammer@bank" className="w-full bg-white border border-slate-300 rounded p-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]" />
                             </div>
                             <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Detailed Description of Incident *</label>
                                <textarea rows="5" placeholder="Explain how the incident occurred chronologically..." className="w-full bg-white border border-slate-300 rounded p-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] resize-none"></textarea>
                             </div>
                             
                             <div className="border-t border-slate-200 pt-6 flex justify-end gap-4">
                                <button type="button" className="px-6 py-2 border border-slate-300 text-slate-600 font-bold rounded hover:bg-slate-50">Reset</button>
                                <button type="button" onClick={() => { setTab('track'); setTrackingId('2026154899201'); setShowStatus(true); }} className="bg-[#1e3a8a] hover:bg-[#172554] text-white font-bold py-2 px-8 rounded shadow transition-colors">
                                    Submit Form
                                </button>
                             </div>
                         </form>
                    </div>
                )}

                {tab === 'track' && (
                    <div className="max-w-2xl mx-auto animate-[fadeIn_0.3s_ease-out] py-8">
                        <div className="text-center mb-8">
                            <p className="text-slate-600 font-medium">Enter your 13-digit Acknowledgment Number to check the current status of your complaint.</p>
                        </div>
                        
                        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-12 justify-center">
                            <input 
                                type="text" 
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                placeholder="Enter Ack No. (e.g. 202615...)" 
                                className="w-full sm:w-2/3 bg-white border border-slate-300 rounded p-3 text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-center sm:text-left"
                                required
                            />
                            <button type="submit" className="bg-[#1e3a8a] hover:bg-[#172554] px-8 py-3 rounded text-white font-bold flex items-center justify-center gap-2 transition-colors shadow">
                                <Search className="w-4 h-4"/> Get Status
                            </button>
                        </form>

                        {showStatus && (
                            <div className="border border-slate-200 rounded-lg p-0 overflow-hidden bg-slate-50">
                                <div className="bg-[#1e3a8a] text-white p-4 font-bold flex justify-between items-center">
                                    <span>Ack Number: {trackingId || '2026154899201'}</span>
                                    <span className="bg-white text-[#1e3a8a] text-xs px-2 py-1 rounded">Status: Under Investigation</span>
                                </div>
                                
                                <div className="p-8">
                                    <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-300">
                                        
                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10 border-4 border-slate-50">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] pl-4 md:pl-0 md:pr-4">
                                                <div className="bg-white p-4 rounded shadow-sm border border-slate-200">
                                                    <h4 className="text-slate-800 font-bold text-sm">Complaint Registered</h4>
                                                    <span className="text-xs text-slate-500 font-medium">May 16, 2026 - 10:45 AM</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10 border-4 border-slate-50">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] pl-4 md:pl-0 md:pr-4">
                                                <div className="bg-white p-4 rounded shadow-sm border border-slate-200">
                                                    <h4 className="text-slate-800 font-bold text-sm">Assigned to State Nodal Officer</h4>
                                                    <span className="text-xs text-slate-500 font-medium">May 16, 2026 - 02:15 PM</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 relative border-4 border-slate-50 shadow-md">
                                                <Clock className="w-5 h-5" />
                                            </div>
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] pl-4 md:pl-0 md:pr-4">
                                                <div className="bg-white p-4 rounded shadow-sm border border-orange-200 border-l-4 border-l-orange-500">
                                                    <h4 className="text-slate-800 font-bold text-sm">Bank/Wallet Investigation</h4>
                                                    <span className="text-xs text-orange-600 font-bold">Action Pending</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 text-slate-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 border-4 border-slate-50">
                                                <div className="w-3 h-3 rounded-full bg-slate-400"></div>
                                            </div>
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] pl-4 md:pl-0 md:pr-4 opacity-50">
                                                <div className="bg-white p-4 rounded shadow-sm border border-slate-200">
                                                    <h4 className="text-slate-500 font-bold text-sm">Final Resolution</h4>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function NewsView() {
    return (
        <div className="p-8 max-w-7xl mx-auto pb-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b-2 border-[#1e3a8a] pb-4">
                <div>
                    <h2 className="text-3xl font-bold text-[#0A192F] uppercase tracking-wide">Press Releases & News</h2>
                    <p className="text-slate-600 mt-2 font-medium">Latest updates from law enforcement and cyber agencies.</p>
                </div>
                <div className="mt-4 md:mt-0">
                    <span className="bg-slate-200 text-slate-700 font-bold text-sm px-4 py-2 rounded">Current Month: May 2026</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {NEWS_DATA.map((article) => (
                    <a key={article.id} href={article.link} target="_blank" rel="noopener noreferrer" className="bg-white border border-slate-200 rounded shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group">
                        <div className="h-40 overflow-hidden relative border-b border-slate-100">
                            <img src={article.image} alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute top-2 left-2 bg-[#1e3a8a] text-white text-[10px] font-bold px-2 py-1 uppercase rounded">
                                {article.category}
                            </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <span className="text-xs text-slate-500 font-bold flex items-center gap-1 mb-2">
                                <Clock className="w-3 h-3"/> {article.date}
                            </span>
                            <h3 className="text-base font-bold text-slate-800 leading-snug mb-3 group-hover:text-[#1e3a8a] transition-colors">{article.title}</h3>
                            <p className="text-sm text-slate-600 mb-4 flex-1 line-clamp-3">{article.summary}</p>
                            <span className="text-[#1e3a8a] text-sm font-bold flex items-center gap-1 group-hover:underline mt-auto">
                                Read Full Release <ChevronRight className="w-4 h-4"/>
                            </span>
                        </div>
                    </a>
                ))}
            </div>

            {/* Newsletter / Alert Subscription - Official Style */}
            <div className="mt-12 bg-blue-50 border border-blue-200 rounded p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-white p-3 rounded-full text-blue-600 shadow-sm border border-blue-100 hidden sm:block">
                        <AlertCircle className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[#0A192F] mb-1">Receive Cyber Advisories</h3>
                        <p className="text-slate-600 text-sm font-medium">Subscribe your email to receive periodic alerts on new cyber threats from nodal agencies.</p>
                    </div>
                </div>
                <div className="flex w-full md:w-auto max-w-md gap-2">
                    <input type="email" placeholder="Enter Email ID" className="flex-1 bg-white border border-slate-300 rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] text-slate-800 font-medium" />
                    <button className="bg-[#FF9933] hover:bg-orange-500 text-white px-6 py-3 rounded font-bold transition-colors shadow">Subscribe</button>
                </div>
            </div>
        </div>
    );
}