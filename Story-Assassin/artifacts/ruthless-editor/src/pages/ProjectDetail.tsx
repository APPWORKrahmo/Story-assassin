import { AppLayout } from "@/components/layout/AppLayout";
import { Link, useParams } from "wouter";
import { useGetProject, useGetManuscripts, ProjectGenre } from "@workspace/api-client-react";
import { FileText, Plus, ChevronRight, Activity, Calendar, FileEdit } from "lucide-react";
import { MOCK_PROJECTS, MOCK_MANUSCRIPTS } from "@/components/ui/MockData";
import { format } from "date-fns";

export default function ProjectDetail() {
  const params = useParams();
  const projectId = params.id || "";
  
  // Real API calls
  const { data: project, isLoading: projLoading } = useGetProject(projectId, { query: { enabled: !!projectId && projectId !== 'p-1' && projectId !== 'p-2' } });
  const { data: manuscripts, isLoading: mssLoading } = useGetManuscripts(projectId, { query: { enabled: !!projectId && projectId !== 'p-1' && projectId !== 'p-2' } });

  // Fallback to mock data if it's a demo ID or if API fails
  const displayProject = project || MOCK_PROJECTS.find(p => p.id === projectId) || MOCK_PROJECTS[0];
  const displayManuscripts = manuscripts || (projectId.startsWith('p-') ? MOCK_MANUSCRIPTS.filter(m => m.projectId === projectId) : []);

  if (projLoading && projectId !== 'p-1' && projectId !== 'p-2') {
    return <AppLayout><div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-6 py-1"><div className="h-8 bg-white/10 rounded w-1/4"></div><div className="space-y-3"><div className="h-4 bg-white/10 rounded"></div><div className="h-4 bg-white/10 rounded w-5/6"></div></div></div></div></AppLayout>;
  }

  return (
    <AppLayout>
      <div className="mb-8">
        <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors mb-4 inline-flex items-center gap-1">
          ← Back to Projects
        </Link>
      </div>

      <div className="glass-panel p-8 md:p-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
            <h1 className="text-4xl md:text-5xl font-display font-bold">{displayProject.title}</h1>
            <div className="flex gap-3">
              <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-sm text-xs font-bold tracking-widest text-muted-foreground uppercase">
                {displayProject.genre.replace('_', ' ')}
              </span>
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-8">
            {displayProject.description}
          </p>

          <div className="flex items-center gap-6 text-sm text-muted-foreground border-t border-white/5 pt-6">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Created {format(new Date(displayProject.createdAt), 'MMM d, yyyy')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span>{displayProject.status.replace('_', ' ').toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
        <h2 className="text-2xl font-display font-bold">Manuscripts & Drafts</h2>
        <Link href={`/projects/${projectId}/manuscripts/new`} className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-white/20 transition-all border border-white/5">
          <Plus className="w-4 h-4" />
          Add Draft
        </Link>
      </div>

      {displayManuscripts.length === 0 ? (
        <div className="border border-dashed border-white/10 rounded-sm p-12 text-center text-muted-foreground">
          No manuscripts uploaded. Every story begins with a first draft you have to destroy.
        </div>
      ) : (
        <div className="space-y-4">
          {displayManuscripts.map((ms) => (
            <div key={ms.id} className="glass-panel p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 group hover:border-white/20 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center shrink-0 border border-white/10">
                  <FileText className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1 text-white flex items-center gap-3">
                    {ms.title}
                    <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] uppercase tracking-widest rounded-sm border border-primary/20">v{ms.version}</span>
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                    <span>{ms.contentType.replace('_', ' ').toUpperCase()}</span>
                    <span>•</span>
                    <span>{ms.wordCount?.toLocaleString() || 0} words</span>
                    <span>•</span>
                    <span>{format(new Date(ms.updatedAt), 'MMM d, yyyy')}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link href={`/manuscripts/${ms.id}/analyze`} className="flex-1 sm:flex-none px-6 py-2.5 bg-primary text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all text-center border border-primary">
                  Analyze
                </Link>
                <Link href={`/manuscripts/${ms.id}`} className="px-4 py-2.5 bg-white/5 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-white/10 transition-all border border-white/10 flex items-center gap-2">
                  View <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
