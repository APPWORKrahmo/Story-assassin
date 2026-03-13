import { AppLayout } from "@/components/layout/AppLayout";
import { Link } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { useGetProjects } from "@workspace/api-client-react";
import { Plus, FolderGit2, Activity, ChevronRight, Skull, FileText } from "lucide-react";
import { MOCK_PROJECTS } from "@/components/ui/MockData";

export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { data: projectsData, isLoading: projectsLoading } = useGetProjects();

  if (authLoading || projectsLoading) {
    return (
      <AppLayout>
        <div className="flex h-[60vh] items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </AppLayout>
    );
  }

  // Use mock data if not authenticated (for demo purposes) or if empty
  const projects = isAuthenticated && projectsData ? projectsData : MOCK_PROJECTS;
  const isDemo = !isAuthenticated || (!projectsData?.length && projects === MOCK_PROJECTS);

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold mb-3">Your Projects</h1>
          <p className="text-muted-foreground text-lg">Manage your manuscripts and view analysis reports.</p>
        </div>
        <Link href="/projects/new" className="flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(220,38,38,0.2)]">
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </div>

      {isDemo && (
        <div className="mb-8 p-4 border border-primary/30 bg-primary/5 rounded-sm flex items-start gap-3">
          <Skull className="w-5 h-5 text-primary mt-0.5 shrink-0" />
          <p className="text-sm text-primary/80">
            <strong>Demo Mode:</strong> Showing sample data. Please log in to create and save your own projects.
          </p>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="border border-white/5 bg-card/30 rounded-sm p-16 text-center flex flex-col items-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <FolderGit2 className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-2xl font-display font-bold mb-4">Start a new project.</h3>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Name the thing you're making. Upload the draft. Then prepare for the truth. Every story begins with a first draft you have to destroy.
          </p>
          <Link href="/projects/new" className="px-8 py-3 bg-white/10 text-white hover:bg-white/20 transition-colors font-medium tracking-wide uppercase text-sm rounded-sm">
            Initialize Project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="group block">
              <div className="glass-panel p-6 h-full flex flex-col hover:-translate-y-1 hover:border-primary/30 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-sm text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                    {project.genre.replace('_', ' ')}
                  </div>
                  <div className={`w-2 h-2 rounded-full ${project.status === 'complete' ? 'bg-green-500' : 'bg-primary animate-pulse'}`} />
                </div>
                
                <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-8 flex-1">
                  {project.description || "No description provided."}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><FileText className="w-4 h-4"/> {project.manuscriptCount || 0}</span>
                    <span className="flex items-center gap-1.5"><Activity className="w-4 h-4"/> {project.analysisCount || 0}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </AppLayout>
  );
}
