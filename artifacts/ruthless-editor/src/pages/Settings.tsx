import { AppLayout } from "@/components/layout/AppLayout";
import { useAuth } from "@workspace/replit-auth-web";
import { CreditCard, Key, Bell, Shield } from "lucide-react";

export default function Settings() {
  const { user } = useAuth();

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground text-lg">Manage your account and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 flex flex-col gap-2">
            <button className="text-left px-4 py-3 rounded-sm bg-white/10 text-white font-medium text-sm transition-colors border border-white/5">
              Profile
            </button>
            <button className="text-left px-4 py-3 rounded-sm text-muted-foreground hover:bg-white/5 hover:text-white font-medium text-sm transition-colors border border-transparent">
              Billing & Tier
            </button>
            <button className="text-left px-4 py-3 rounded-sm text-muted-foreground hover:bg-white/5 hover:text-white font-medium text-sm transition-colors border border-transparent">
              API & Integrations
            </button>
          </div>

          <div className="col-span-1 md:col-span-3 space-y-8">
            <div className="glass-panel p-8">
              <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" /> Profile Information
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-secondary border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                    {user?.profileImageUrl ? (
                      <img src={user.profileImageUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-3xl font-display text-white">{user?.email?.charAt(0).toUpperCase() || 'U'}</span>
                    )}
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-white/10 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-white/20 transition-all border border-white/5 mb-2">
                      Change Avatar
                    </button>
                    <p className="text-xs text-muted-foreground">JPEG or PNG. Max 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Email Address</label>
                    <div className="w-full p-3 bg-background border border-white/10 rounded-sm text-white text-sm opacity-50 cursor-not-allowed">
                      {user?.email || 'writer@example.com'}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Display Name</label>
                    <input type="text" defaultValue={user?.firstName || 'Writer'} className="w-full p-3 bg-background border border-white/10 rounded-sm text-white text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                
                <div className="pt-4 flex justify-end">
                  <button className="px-6 py-3 bg-primary text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 border-primary/20">
              <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-primary" /> Subscription
              </h2>
              
              <div className="flex flex-col md:flex-row justify-between items-center p-6 border border-white/10 bg-white/5 rounded-sm gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-white tracking-wide">Premium Tier</h3>
                    <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] uppercase tracking-widest rounded-sm border border-primary/20">Active</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Full forensic analysis, brutal mode, unlimited drafts.</p>
                </div>
                <button className="w-full md:w-auto px-6 py-3 bg-white/10 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-white/20 transition-all border border-white/5">
                  Manage Billing
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
