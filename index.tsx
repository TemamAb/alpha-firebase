import React, { useState, useRef, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";
import { 
  MessageSquare, 
  Settings as SettingsIcon, 
  Send, 
  Zap, 
  Terminal,
  CheckCircle2,
  Check, 
  Sparkles,
  Layers,
  Rocket,
  LineChart,
  RefreshCw,
  Wallet,
  Loader2,
  Hammer,
  Plus,
  Trash2,
  ShieldPlus,
  Fingerprint,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Cpu,
  Activity,
  Search,
  Cloud,
  ShieldCheck,
  FileText,
  Lock,
  Edit2,
  RotateCcw,
  Download,
  Package,
  FolderOpen,
  Music,
  Image as ImageIcon,
  Video,
  UploadCloud,
  FileCode,
  MoreVertical,
  BrainCircuit,
  BarChart3,
  Dna,
  Database,
  Link2,
  HardDrive,
  Network
} from 'lucide-react';

// --- Elite System Types ---
type WorkflowStage = 'build' | 'deploy' | 'monitor' | 'optimize';
type Modality = 'chat' | 'build' | 'deploy' | 'monitor' | 'optimize' | 'settings';
type SettingsSection = 'wallet' | 'security' | 'gcp' | 'export' | 'resources';
type AddWalletStep = 'provider' | 'mode' | 'input' | 'scanning';

interface ResourceAsset {
  id: string;
  name: string;
  type: 'folder' | 'music' | 'image' | 'video' | 'file';
  size: string;
  timestamp: string;
  status: 'synced' | 'indexing';
}

interface JourneyStep {
  id: number;
  label: string;
  status: 'pending' | 'active' | 'complete';
}

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system_audit';
  content: string;
}

interface ManagedWallet {
  id: string;
  address: string;
  name: string;
  isValidated: boolean;
  isActive: boolean;
  isAuto: boolean;
  chain: string;
  provider?: string;
  providerIcon?: string;
}

const STAGE_METADATA = {
  build: { label: 'Build Phase', icon: Hammer, color: 'text-blue-500', bg: 'bg-blue-500/10', desc: 'Neural compilation & hardening.' },
  deploy: { label: 'Deploy Phase', icon: Rocket, color: 'text-purple-500', bg: 'bg-purple-500/10', desc: 'Atomic distribution to Cloud Run.' },
  monitor: { label: 'Monitor Phase', icon: LineChart, color: 'text-green-500', bg: 'bg-green-500/10', desc: 'Real-time telemetry analysis.' },
  optimize: { label: 'Optimize Phase', icon: RefreshCw, color: 'text-amber-500', bg: 'bg-amber-500/10', desc: 'Yield tuning & node mesh rotation.' }
};

const WALLET_PROVIDERS = [
  { name: 'MetaMask', icon: '🦊' },
  { name: 'Phantom', icon: '👻' },
  { name: 'Coinbase', icon: '🛡️' },
  { name: 'Trust Wallet', icon: '💎' },
  { name: 'Rainbow', icon: '🌈' }
];

const ROTATION_NODES = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  address: `0x${Array.from({length: 40}, () => '0123456789abcdef'[Math.floor(Math.random()*16)]).join('')}`,
  latency: Math.floor(Math.random() * 50) + 10
}));

const App = () => {
  const [modality, setModality] = useState<Modality>('chat');
  const [currentStage, setCurrentStage] = useState<WorkflowStage>('build');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeSettingsSection, setActiveSettingsSection] = useState<SettingsSection>('gcp');
  const [isAuditing, setIsAuditing] = useState(false);
  const [neuralAudit, setNeuralAudit] = useState<string | null>(null);

  // --- Core Configuration State (Alpha-Orion) ---
  const [resources, setResources] = useState<ResourceAsset[]>([
    { id: 'res-1', name: 'Neural Weights', type: 'folder', size: '1.2 GB', timestamp: '24 JAN 2025', status: 'synced' },
    { id: 'res-2', name: 'Alpha Sequence', type: 'music', size: '4.5 MB', timestamp: '23 JAN 2025', status: 'synced' },
    { id: 'res-3', name: 'Deployment Map', type: 'image', size: '820 KB', timestamp: '24 JAN 2025', status: 'synced' }
  ]);
  const [gcpConfig, setGcpConfig] = useState({
    projectName: 'alpha-nexus-prod',
    projectId: 'nexus-12345',
    projectNumber: '892341923',
    secretEmail: 'nexus-svc@gcp-project.iam.gserviceaccount.com',
    secretPassword: '••••••••••••••••'
  });
  const [isSentinelHardened, setIsSentinelHardened] = useState(true);
  const [isAutoDepositEnabled, setIsAutoDepositEnabled] = useState(true);
  const [rotationIndex, setRotationIndex] = useState(0);
  const [wallets, setWallets] = useState<ManagedWallet[]>([
    { id: '1', address: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', name: 'Primary Node', isValidated: true, isActive: true, isAuto: true, chain: 'Ethereum Mainnet', provider: 'MetaMask', providerIcon: '🦊' }
  ]);
  const [healthScore, setHealthScore] = useState<number>(98);
  const [journeyLogs, setJourneyLogs] = useState<JourneyStep[]>([]);
  const [isEditingGCP, setIsEditingGCP] = useState(false);
  const [isAddingWallet, setIsAddingWallet] = useState(false);
  const [addStep, setAddStep] = useState<AddWalletStep>('provider');

  const resourceInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Deep Lifecycle Context (The AI's Internal Knowledge Base) ---
  const alphaOrionContext = useMemo(() => {
    return {
      core: {
        platform: "Alpha-Orion v4.0",
        current_lifecycle_phase: currentStage,
        project_root: "/app/alpha-orion-core",
        environment: "GCP_CLOUD_RUN_PROD"
      },
      gcp_fabric: {
        id: gcpConfig.projectId,
        name: gcpConfig.projectName,
        account: gcpConfig.secretEmail,
        status: "authenticated_via_secret_manager"
      },
      resource_cluster: {
        total_assets: resources.length,
        manifest: resources.map(r => ({ filename: r.name, class: r.type, status: r.status })),
        active_directory: "/resources/ingested_sync"
      },
      security_mesh: {
        sentinel_v4: isSentinelHardened ? "HARDENED" : "RELAXED",
        auto_deposit_rotation: isAutoDepositEnabled ? "ENABLED" : "PAUSED",
        active_nodes: wallets.length,
        current_rotation_node: ROTATION_NODES[rotationIndex].address
      },
      intelligence_directives: {
        build: "Analyze resource manifests for dependency conflicts and security holes.",
        deploy: "Optimize traffic splitting and SSL mapping on Google Cloud Run.",
        monitor: "Profile real-time ROI and latency spikes across nodes.",
        optimize: "Tune neural weight redistribution based on cluster performance."
      }
    };
  }, [gcpConfig, resources, isSentinelHardened, isAutoDepositEnabled, wallets, currentStage, rotationIndex]);

  // --- Continuous Learning Interface ---
  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const prompt = input;
    setInput('');
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: prompt }]);
    setIsProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { 
          thinkingConfig: { thinkingBudget: 4000 },
          systemInstruction: `You are Alpha-Copilot Elite. You have direct neural access to the Alpha-Orion configuration and the user's Google Cloud Platform environment.
          
          LIFECYCLE INTELLIGENCE:
          - You are currently in the ${currentStage.toUpperCase()} phase of the project lifecycle.
          - Your directive for this phase is: ${alphaOrionContext.intelligence_directives[currentStage]}
          
          LIVE SYSTEM CONTEXT:
          ${JSON.stringify(alphaOrionContext, null, 2)}
          
          Instructions:
          1. Always refer to specific resources by name (e.g., if asked about music, refer to 'Alpha Sequence').
          2. When discussing GCP, use the project ID '${gcpConfig.projectId}'.
          3. Provide surgical-grade advice for building, deploying, monitoring, or optimizing based on this specific context.
          4. Be concise, authoritative, and elite.`
        }
      });
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: response.text || "Command processed." }]);
    } catch (e) {
      console.error(e);
    } finally { setIsProcessing(false); }
  };

  const runNeuralAudit = async (stage: WorkflowStage) => {
    setIsAuditing(true);
    setNeuralAudit(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Execute a surgical audit for the ${stage.toUpperCase()} phase of Alpha-Orion.`,
        config: { 
          thinkingConfig: { thinkingBudget: 4000 },
          systemInstruction: `SYSTEM AUDIT PROTOCOL:
          Phase: ${stage}
          Context: ${JSON.stringify(alphaOrionContext, null, 2)}
          
          Identify architectural bottlenecks and provide optimization steps for this specific lifecycle stage. Return a Markdown report.`
        }
      });
      setNeuralAudit(response.text || "Audit complete.");
    } catch (e) {
      setNeuralAudit("Protocol disrupted.");
    } finally { setIsAuditing(false); }
  };

  const executePhase = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    runNeuralAudit(currentStage);
    const steps = ["Nexus Init", "Context Sync", "Mesh Hardening", "Finalize Chain"];
    setJourneyLogs(steps.map((s, i) => ({ id: i, label: s, status: 'pending' })));
    for (let i = 0; i < steps.length; i++) {
      setJourneyLogs(prev => prev.map((item, idx) => idx === i ? { ...item, status: 'active' } : idx < i ? { ...item, status: 'complete' } : item));
      await new Promise(r => setTimeout(r, 600));
    }
    setIsProcessing(false);
  };

  const handleProviderSelect = (provider: typeof WALLET_PROVIDERS[0]) => {
    setIsAddingWallet(false);
    // Logic for adding wallet provider could go here
  };

  const handleResourceUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    setIsProcessing(true);
    const newAssets: ResourceAsset[] = (Array.from(files) as File[]).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type.startsWith('audio/') ? 'music' : file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'file',
      size: (file.size / 1024).toFixed(1) + ' KB',
      timestamp: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
      status: 'synced'
    }));
    setResources(prev => [...newAssets, ...prev]);
    setIsProcessing(false);
  };

  return (
    <div className="flex h-screen w-full bg-[#020617] text-slate-100 overflow-hidden font-normal tracking-tight selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className={`border-r border-white/5 bg-[#0f172a]/80 backdrop-blur-3xl flex flex-col transition-all duration-500 relative ${isSidebarCollapsed ? 'w-24' : 'w-80'}`}>
        <div className="p-8 flex items-center gap-4 shrink-0">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-2xl shadow-xl shadow-blue-500/20 shrink-0">
            <Layers size={28} className="text-white" />
          </div>
          {!isSidebarCollapsed && (
            <div className="animate-fade-in whitespace-nowrap">
              <h1 className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Alpha-Copilot</h1>
              <p className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em] opacity-80">Elite Intelligence</p>
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          <SidebarItem icon={MessageSquare} label="AI Command" active={modality === 'chat'} onClick={() => setModality('chat')} collapsed={isSidebarCollapsed} />
          <div className="h-px bg-white/5 mx-4 my-4"></div>
          {(['build', 'deploy', 'monitor', 'optimize'] as WorkflowStage[]).map(s => (
            <SidebarItem key={s} icon={STAGE_METADATA[s].icon} label={s.charAt(0).toUpperCase() + s.slice(1)} active={modality === s} onClick={() => { setModality(s); setCurrentStage(s); }} collapsed={isSidebarCollapsed} />
          ))}
          <div className="h-px bg-white/5 mx-4 my-4"></div>
          <SidebarItem icon={SettingsIcon} label="Nexus Config" active={modality === 'settings'} onClick={() => setModality('settings')} collapsed={isSidebarCollapsed} />
        </nav>

        <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className="p-6 text-slate-500 hover:text-white transition-colors flex items-center gap-3 border-t border-white/5 group shrink-0">
          {isSidebarCollapsed ? <ChevronRight size={20} /> : <><ChevronLeft size={20} /> <span className="text-[10px] font-bold uppercase tracking-widest">Minimize</span></>}
        </button>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#020617]">
        <header className="h-24 px-10 flex items-center justify-between z-10 border-b border-white/5 bg-[#0f172a]/80 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-4">
               <Activity size={14} className="text-blue-500" />
               <span className="text-xs font-bold uppercase tracking-widest text-slate-400">System Pulse: <span className="text-white">{healthScore}%</span></span>
            </div>
            <div className="flex items-center gap-4 group cursor-help">
               <BrainCircuit size={14} className="text-indigo-500 group-hover:animate-spin transition-all" />
               <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Lifecycle Intelligence: <span className="text-indigo-400">Integrated</span></span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-bold text-blue-500 uppercase tracking-widest">
                <Database size={10} /> {gcpConfig.projectId}
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-12">
          {modality === 'settings' ? (
            <div className="max-w-5xl mx-auto flex gap-16 animate-fade-in">
              {/* Settings Nav */}
              <div className="w-64 space-y-10 shrink-0">
                 <div>
                    <h2 className="text-xs font-black uppercase tracking-widest text-slate-500">Nexus Config</h2>
                    <p className="text-[10px] text-blue-400 font-bold uppercase tracking-[0.2em] mt-1">Alpha-Orion Hub</p>
                 </div>
                 <nav className="space-y-4">
                    <SettingsNavItem icon={Cloud} label="GCP Foundation" active={activeSettingsSection === 'gcp'} onClick={() => setActiveSettingsSection('gcp')} />
                    <SettingsNavItem icon={FolderOpen} label="Resource Cluster" active={activeSettingsSection === 'resources'} onClick={() => setActiveSettingsSection('resources')} />
                    <SettingsNavItem icon={Wallet} label="Wallet Manager" active={activeSettingsSection === 'wallet'} onClick={() => setActiveSettingsSection('wallet')} />
                    <SettingsNavItem icon={ShieldPlus} label="Security Core" active={activeSettingsSection === 'security'} onClick={() => setActiveSettingsSection('security')} />
                    <SettingsNavItem icon={Package} label="Export Bundle" active={activeSettingsSection === 'export'} onClick={() => setActiveSettingsSection('export')} />
                 </nav>
              </div>

              <div className="flex-1 space-y-12 pb-20">
                {activeSettingsSection === 'gcp' && (
                  <div className="space-y-10 animate-fade-in">
                    <div className="flex items-center justify-between border-b border-white/5 pb-6">
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest">Google Cloud Platform</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Project Orchestration</p>
                      </div>
                      <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-xl text-white hover:bg-blue-700 transition-all font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-blue-600/20">
                        <Plus size={12} /> Ingest .env
                      </button>
                      <input type="file" ref={fileInputRef} className="hidden" accept=".env" />
                    </div>
                    <div className="grid grid-cols-1 gap-8">
                      <div className="p-8 bg-slate-900/60 border border-white/5 rounded-[2.5rem] space-y-8 relative group">
                        <div className="flex items-center justify-between">
                           <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 flex items-center gap-3"><Cloud size={18}/> Environment Fabric</p>
                           <button onClick={() => setIsEditingGCP(!isEditingGCP)} className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-white/5 hover:bg-blue-600 hover:text-white rounded-lg transition-all flex items-center gap-2">
                             {isEditingGCP ? <><Check size={12}/> SAVE</> : <><Edit2 size={12}/> EDIT</>}
                           </button>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                          <SettingsField label="Project ID" value={gcpConfig.projectId} editing={isEditingGCP} onChange={(v: string) => setGcpConfig({...gcpConfig, projectId: v})} />
                          <SettingsField label="Project Name" value={gcpConfig.projectName} editing={isEditingGCP} onChange={(v: string) => setGcpConfig({...gcpConfig, projectName: v})} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeSettingsSection === 'resources' && (
                  <div className="space-y-10 animate-fade-in">
                    <div className="flex items-center justify-between border-b border-white/5 pb-6">
                      <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest">Resource Cluster</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Surgical Asset Manifest</p>
                      </div>
                      <button onClick={() => resourceInputRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl text-white hover:bg-indigo-700 transition-all font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-indigo-600/20">
                        <UploadCloud size={12} /> Ingest
                      </button>
                      <input type="file" ref={resourceInputRef} onChange={handleResourceUpload} className="hidden" multiple />
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                       {resources.map(res => (
                         <div key={res.id} className="p-5 bg-slate-900/60 border border-white/5 rounded-2xl flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                            <div className="flex items-center gap-5">
                               <div className="p-3 bg-white/5 rounded-xl text-slate-400 group-hover:text-indigo-400 transition-colors">
                                  {res.type === 'folder' ? <FolderOpen size={18} /> : res.type === 'music' ? <Music size={18} /> : res.type === 'image' ? <ImageIcon size={18} /> : <FileCode size={18} />}
                               </div>
                               <div>
                                  <p className="text-xs font-bold text-slate-200 uppercase tracking-widest">{res.name}</p>
                                  <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{res.size} • {res.timestamp}</span>
                               </div>
                            </div>
                            <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[8px] font-black rounded-full uppercase tracking-widest">Ingested</div>
                         </div>
                       ))}
                    </div>
                  </div>
                )}
                
                {['wallet', 'security', 'export'].includes(activeSettingsSection) && (
                  <div className="p-20 text-center opacity-30 animate-pulse">
                    <Dna size={48} className="mx-auto mb-4" />
                    <p className="text-xs font-black uppercase tracking-[0.3em]">Neural Module Mapping...</p>
                  </div>
                )}
              </div>
            </div>
          ) : modality === 'chat' ? (
            <div className="h-full flex flex-col max-w-4xl mx-auto space-y-10">
              <div className="flex-1 space-y-8 overflow-y-auto pb-40 custom-scrollbar pr-6">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center space-y-8 text-center animate-fade-in">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse"></div>
                      <Sparkles size={80} className="text-blue-500 relative z-10" />
                    </div>
                    <div className="space-y-4">
                       <h2 className="text-3xl font-black uppercase tracking-tighter text-white">Project Orchestration Elite</h2>
                       <p className="text-[10px] uppercase tracking-[0.5em] text-blue-400 font-bold">LIFECYCLE AWARENESS ACTIVE</p>
                       
                       {/* Neural Context Bridge UI */}
                       <div className="mt-8 p-6 bg-slate-900/60 border border-white/5 rounded-[2.5rem] grid grid-cols-3 gap-6 max-w-xl mx-auto backdrop-blur-sm">
                          <ContextIndicator icon={HardDrive} label="Directory" value="Alpha-Orion Root" />
                          <ContextIndicator icon={Cpu} label="Environment" value={gcpConfig.projectId} />
                          <ContextIndicator icon={Network} label="Nodes" value={`${wallets.length} Active`} />
                       </div>

                       <div className="flex flex-col gap-3 mt-10 items-center">
                          <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.2em]">Contextual Command Suggestions:</p>
                          <div className="flex gap-4">
                             <button onClick={() => setInput(`Analyze current Build dependencies for ${gcpConfig.projectName}.`)} className="px-6 py-3 border border-white/5 rounded-2xl bg-white/5 text-[9px] font-bold uppercase tracking-widest hover:bg-blue-600/10 transition-all">Analyze Build Chain</button>
                             <button onClick={() => setInput("Audit the Resource Cluster manifest for deploy readiness.")} className="px-6 py-3 border border-white/5 rounded-2xl bg-white/5 text-[9px] font-bold uppercase tracking-widest hover:bg-blue-600/10 transition-all">Audit Asset Manifest</button>
                          </div>
                       </div>
                    </div>
                  </div>
                )}
                {messages.map(m => (
                  <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                    <div className={`max-w-[85%] p-6 rounded-[2.5rem] border ${m.role === 'user' ? 'bg-blue-600/10 border-blue-500/20 text-white shadow-xl shadow-blue-600/5' : 'bg-slate-900 border-white/5 text-slate-200'}`}>
                      <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{m.content}</p>
                    </div>
                  </div>
                ))}
                {isProcessing && (
                  <div className="flex justify-start ml-6 items-center gap-3">
                    <Loader2 size={24} className="animate-spin text-blue-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-600 animate-pulse">Synchronizing Neural Context...</span>
                  </div>
                )}
              </div>
              <div className="fixed bottom-12 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-20">
                <div className="bg-slate-900/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-3 flex gap-3 items-center shadow-2xl ring-1 ring-white/5 group-focus-within:border-blue-500/50 transition-all">
                  <div className="p-4 bg-white/5 rounded-full text-slate-500 transition-all group-hover:bg-blue-500/10 group-hover:text-blue-400 shrink-0">
                    <Link2 size={20} />
                  </div>
                  <textarea 
                    value={input} 
                    onChange={e => setInput(e.target.value)} 
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())} 
                    placeholder="Execute surgical command..." 
                    className="flex-1 bg-transparent border-none outline-none px-2 text-slate-100 text-sm placeholder:text-slate-600 h-14 resize-none pt-4" 
                    rows={1} 
                  />
                  <button onClick={handleSendMessage} className="p-5 bg-blue-600 rounded-full text-white hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95 shrink-0"><Send size={20}/></button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col xl:flex-row gap-16 animate-fade-in max-w-7xl mx-auto">
              {/* Control Panel */}
              <div className="w-full xl:w-96 space-y-12 shrink-0">
                <div className="space-y-4">
                   <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${STAGE_METADATA[currentStage].bg}`}>
                         {React.createElement(STAGE_METADATA[currentStage].icon, { size: 24, className: STAGE_METADATA[currentStage].color })}
                      </div>
                      <p className="text-[10px] font-black text-blue-400 tracking-[0.4em] uppercase">Intelligence Loop</p>
                   </div>
                   <h2 className="text-5xl font-black text-white tracking-tighter uppercase">{currentStage}</h2>
                   <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{STAGE_METADATA[currentStage].desc}</p>
                </div>

                <div className="p-10 bg-slate-900/60 border border-white/5 rounded-[3.5rem] space-y-10 shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600 blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
                   <div className="space-y-6">
                      <button onClick={executePhase} disabled={isProcessing} className="w-full py-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-xl shadow-blue-600/20 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-30">
                        {isProcessing ? 'SCANNING ENVIRONMENT...' : `INITIATE ${currentStage.toUpperCase()} CHAIN`}
                      </button>
                      <div className="space-y-3">
                        {journeyLogs.map(log => (
                          <div key={log.id} className={`flex items-center gap-4 transition-all duration-500 ${log.status === 'pending' ? 'opacity-20' : 'opacity-100'}`}>
                             {log.status === 'complete' ? <CheckCircle2 size={14} className="text-green-500" /> : log.status === 'active' ? <Loader2 size={14} className="text-blue-500 animate-spin" /> : <div className="w-[14px] h-[14px] rounded-full border border-slate-700"></div>}
                             <span className={`text-[11px] font-bold uppercase tracking-widest ${log.status === 'active' ? 'text-blue-400' : 'text-slate-400'}`}>{log.label}</span>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>

              {/* Neural Audit Column */}
              <div className="flex-1 space-y-12">
                 <div className="flex items-center justify-between border-b border-white/5 pb-6">
                    <div className="flex items-center gap-4">
                       <BarChart3 size={20} className="text-indigo-500" />
                       <div>
                          <h3 className="text-xs font-black uppercase tracking-[0.3em]">Lifecycle Audit Strategy</h3>
                          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">Direct Neural Mapping Enabled</p>
                       </div>
                    </div>
                    {isAuditing && <span className="text-[10px] font-black text-indigo-400 animate-pulse tracking-widest uppercase">Analyzing System Fabric...</span>}
                 </div>

                 {neuralAudit ? (
                   <div className="p-12 bg-slate-900/40 border border-white/5 rounded-[4rem] shadow-sm animate-fade-in relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                         <BrainCircuit size={120} className="text-indigo-500" />
                      </div>
                      <div className="prose prose-invert prose-sm max-w-none text-slate-300 font-medium leading-relaxed prose-headings:font-black prose-headings:uppercase prose-headings:tracking-widest prose-headings:text-indigo-400 relative z-10">
                        {neuralAudit.split('\n').map((line, i) => {
                          if (line.startsWith('#') || line.toUpperCase().includes('AUDIT') || line.toUpperCase().includes('STRATEGY')) {
                            return <h4 key={i} className="mt-8 mb-4 border-b border-white/5 pb-2">{line.replace(/#/g, '').trim()}</h4>;
                          }
                          return <p key={i} className="my-2">{line}</p>;
                        })}
                      </div>
                   </div>
                 ) : (
                   <div className="h-full min-h-[400px] flex flex-col items-center justify-center opacity-10 space-y-6">
                      <Terminal size={80} />
                      <p className="font-black uppercase tracking-[0.5em] text-xs text-center">Neural Link Offline<br/>Awaiting Phase Initiation</p>
                   </div>
                 )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Discovery Wizard Modal */}
      {isAddingWallet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/95 backdrop-blur-2xl p-6 animate-fade-in">
          <div className="w-full max-w-lg bg-slate-900 border border-white/10 rounded-[3rem] p-10 space-y-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 blur-[120px] opacity-10"></div>
            <div className="flex items-center justify-between">
               <h4 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">Discovery Wizard</h4>
               <button onClick={() => setIsAddingWallet(false)} className="p-2 bg-white/5 rounded-full text-slate-400 hover:text-white transition-all"><X size={20}/></button>
            </div>
            {addStep === 'provider' && (
              <div className="grid grid-cols-1 gap-3">
                {WALLET_PROVIDERS.map(p => (
                  <button key={p.name} onClick={() => handleProviderSelect(p)} className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all text-left">
                    <span className="text-3xl">{p.icon}</span>
                    <span className="block font-bold text-slate-200 uppercase tracking-widest">{p.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const ContextIndicator = ({ icon: Icon, label, value }: any) => (
  <div className="flex flex-col items-center gap-2">
     <div className="p-2.5 bg-white/5 rounded-xl text-blue-500">
        <Icon size={16} />
     </div>
     <div className="text-center">
        <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{label}</p>
        <p className="text-[10px] font-bold text-slate-300 uppercase truncate max-w-[100px]">{value}</p>
     </div>
  </div>
);

const SettingsField = ({ label, value, editing, onChange, isPassword }: any) => (
  <div className="space-y-3">
    <label className="text-[9px] font-black uppercase tracking-widest text-slate-600 px-1">{label}</label>
    {editing ? (
      <input type={isPassword ? "password" : "text"} value={value} onChange={e => onChange(e.target.value)} className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-slate-300 outline-none focus:border-blue-600 transition-all font-medium text-sm" />
    ) : (
      <div className="w-full bg-slate-950/50 border border-white/5 rounded-xl p-4 text-slate-400 font-medium text-sm flex items-center justify-between group">
        <span className="truncate">{value}</span>
        <Edit2 size={12} className="opacity-0 group-hover:opacity-40 transition-opacity" />
      </div>
    )}
  </div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }: any) => (
  <button onClick={onClick} className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden shrink-0 ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:bg-white/5 hover:text-slate-200'}`}>
    <Icon size={20} className={active ? 'text-white' : 'group-hover:scale-110 transition-transform'} />
    {!collapsed && <span className="text-[11px] font-black tracking-tight uppercase tracking-widest">{label}</span>}
    {active && <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-white/30 rounded-l-full"></div>}
  </button>
);

const SettingsNavItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 p-5 rounded-2xl transition-all ${active ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg' : 'text-slate-600 hover:text-slate-400 hover:bg-white/5'}`}>
    <Icon size={20} />
    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
  </button>
);

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
