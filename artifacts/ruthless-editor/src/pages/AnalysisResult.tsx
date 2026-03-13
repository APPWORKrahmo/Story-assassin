import { AppLayout } from "@/components/layout/AppLayout";
import { useParams, Link } from "wouter";
import { useGetAnalysis } from "@workspace/api-client-react";
import { MOCK_ANALYSES } from "@/components/ui/MockData";
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, XAxis, Tooltip } from "recharts";
import { Download, AlertTriangle, Target, Skull, Flame, TrendingDown, BookOpen, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AnalysisResult() {
  const { id } = useParams();
  const { toast } = useToast();
  const { data: analysis, isLoading } = useGetAnalysis(id || "", { query: { enabled: !!id && !id.startsWith('a-') } });
  
  const displayAnalysis = analysis || MOCK_ANALYSES.find(a => a.id === id) || MOCK_ANALYSES[0];
  const r = displayAnalysis?.report;
  const s = displayAnalysis?.scorecard;

  if (isLoading && !id?.startsWith('a-')) {
    return <AppLayout><div className="flex h-64 items-center justify-center"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div></AppLayout>;
  }

  if (!r || !s) return <AppLayout><div>Report not ready.</div></AppLayout>;

  const getTierColor = (tier?: string) => {
    if(tier === 'high_commercial_potential') return 'text-green-400 border-green-400/30 bg-green-400/10';
    if(tier === 'strong_concept_weak_execution') return 'text-amber-400 border-amber-400/30 bg-amber-400/10';
    if(tier === 'not_viable') return 'text-destructive border-destructive/30 bg-destructive/10';
    return 'text-primary border-primary/30 bg-primary/10';
  };

  const radarData = [
    { subject: 'Depth', A: s.characterPsychology, fullMark: 100 },
    { subject: 'Structure', A: s.structure, fullMark: 100 },
    { subject: 'Market', A: s.marketability, fullMark: 100 },
    { subject: 'Prose', A: s.proseQuality, fullMark: 100 },
    { subject: 'Pacing', A: s.tensionAndPacing, fullMark: 100 },
    { subject: 'Originality', A: s.originalityWithViability, fullMark: 100 },
  ];

  const pacingData = [
    { name: 'Act 1', tension: 80 }, { name: 'Ch 4', tension: 60 }, { name: 'Ch 8', tension: 40 },
    { name: 'Mid', tension: 90 }, { name: 'Ch 15', tension: 30 }, { name: 'Ch 20', tension: 20 },
    { name: 'Climax', tension: 95 }
  ];

  return (
    <AppLayout>
      {/* Top Banner */}
      <div className="flex justify-between items-center mb-6">
        <Link href={`/dashboard`} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
          ← Back
        </Link>
        <button onClick={() => toast({title: "PDF Export generating...", description: "Will be available in downloads shortly."})} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      <div className="glass-panel p-10 md:p-14 mb-8 border-t-4 border-t-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Target className="w-64 h-64 text-white" />
        </div>
        
        <div className="relative z-10">
          <div className="inline-block px-3 py-1 bg-white/10 text-white font-mono text-xs font-bold tracking-widest uppercase mb-6 rounded-sm">
            Analysis ID: {displayAnalysis.id.split('-').pop() || '001'} | Mode: {displayAnalysis.mode.replace('_', ' ')}
          </div>
          
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-8 text-primary leading-tight">
            "{r.verdict}"
          </h1>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div>
              <p className="text-xs text-muted-foreground font-bold tracking-widest uppercase mb-1">Overall Score</p>
              <p className="text-4xl font-display font-black text-white">{s.overall}<span className="text-xl text-white/30">/100</span></p>
            </div>
            <div className="col-span-2 md:col-span-3">
              <p className="text-xs text-muted-foreground font-bold tracking-widest uppercase mb-2">Market Verdict</p>
              <div className={`inline-flex px-4 py-2 border rounded-sm text-sm font-bold tracking-widest uppercase ${getTierColor(s.commercialPotentialTier)}`}>
                {s.commercialPotentialTier?.replace(/_/g, ' ')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Radar Chart */}
        <div className="glass-panel p-8 flex flex-col">
          <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4" /> Forensic Profile
          </h3>
          <div className="flex-1 w-full min-h-[250px] -ml-4">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10, fontFamily: 'Cinzel' }} />
                <Radar name="Score" dataKey="A" stroke="#dc2626" fill="#dc2626" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* What's working / Dead on arrival */}
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8 border-t-2 border-t-green-500/50">
            <h3 className="text-sm font-bold tracking-widest uppercase text-green-400 mb-6 flex items-center gap-2">
              <Flame className="w-4 h-4" /> Viable Tissue
            </h3>
            <ul className="space-y-4">
              {r.whatsWorking?.map((item, i) => (
                <li key={i} className="text-sm text-white/90 leading-relaxed flex items-start gap-3">
                  <span className="text-green-500 mt-0.5">+</span> {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="glass-panel p-8 border-t-2 border-t-primary/50">
            <h3 className="text-sm font-bold tracking-widest uppercase text-primary mb-6 flex items-center gap-2">
              <Skull className="w-4 h-4" /> Dead on Arrival
            </h3>
            <ul className="space-y-4">
              {r.deadOnArrival?.map((item, i) => (
                <li key={i} className="text-sm text-white/90 leading-relaxed flex items-start gap-3">
                  <span className="text-primary mt-0.5">×</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-8 mb-12">
        <h2 className="text-2xl font-display font-bold border-b border-white/10 pb-4">Detailed Autopsy</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-panel p-8">
            <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Psychological Depth</h3>
            <p className="text-white/80 leading-relaxed">{r.psychologicalDepthAudit}</p>
          </div>
          
          <div className="glass-panel p-8">
            <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-4">Prose Diagnosis</h3>
            <p className="text-white/80 leading-relaxed">{r.proseDiagnosis}</p>
          </div>
          
          <div className="glass-panel p-8 md:col-span-2">
            <h3 className="text-sm font-bold tracking-widest uppercase text-muted-foreground mb-6 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" /> Pacing Pathology
            </h3>
            <p className="text-white/80 leading-relaxed mb-8">{r.pacingPathology}</p>
            
            <div className="h-48 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pacingData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} />
                  <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#141414', border: '1px solid #262626', borderRadius: '4px' }} />
                  <Bar dataKey="tension" fill="#8A0303" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-center text-xs text-muted-foreground mt-4 font-mono">TENSION MAP (Y = PRESSURE, X = CHRONOLOGY)</p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-10 bg-gradient-to-br from-card to-background border-primary/20">
        <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-primary" />
          Rewrite Strategy
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 border border-white/5 rounded-sm bg-white/5">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-3">Surgical Fix</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{r.rewriteOptions?.surgicalFix}</p>
          </div>
          <div className="p-6 border border-primary/30 rounded-sm bg-primary/5">
            <h4 className="text-xs font-bold tracking-widest uppercase text-primary mb-3">Serious Rebuild</h4>
            <p className="text-sm text-white/90 leading-relaxed">{r.rewriteOptions?.seriousRebuild}</p>
          </div>
          <div className="p-6 border border-destructive/30 rounded-sm bg-destructive/5">
            <h4 className="text-xs font-bold tracking-widest uppercase text-destructive mb-3">Radical Reinvention</h4>
            <p className="text-sm text-white/90 leading-relaxed">{r.rewriteOptions?.radicalReinvention}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4 border-b border-white/10 pb-2">Cut</h4>
            <ul className="space-y-3">
              {r.whatToCut?.map((item, i) => <li key={i} className="text-xs text-muted-foreground">- {item}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4 border-b border-white/10 pb-2">Compress</h4>
            <ul className="space-y-3">
              {r.whatToCompress?.map((item, i) => <li key={i} className="text-xs text-muted-foreground">- {item}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white mb-4 border-b border-white/10 pb-2">Deepen</h4>
            <ul className="space-y-3">
              {r.whatToDeepen?.map((item, i) => <li key={i} className="text-xs text-muted-foreground">- {item}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-primary mb-4 border-b border-white/10 pb-2">Stop Doing</h4>
            <ul className="space-y-3">
              {r.whatToStopDoing?.map((item, i) => <li key={i} className="text-xs text-primary/80">- {item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
