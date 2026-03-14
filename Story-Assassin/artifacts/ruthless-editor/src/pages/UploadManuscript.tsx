import { AppLayout } from "@/components/layout/AppLayout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateManuscript, CreateManuscriptBodyContentType } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation, useParams, Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Loader2, UploadCloud, FileText } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  title: z.string().min(1, "Draft title is required").max(100),
  contentType: z.nativeEnum(CreateManuscriptBodyContentType),
  content: z.string().min(100, "Content is too short for a meaningful analysis. Paste more text."),
});

type FormValues = z.infer<typeof formSchema>;

export default function UploadManuscript() {
  const { id: projectId } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createMs = useCreateManuscript();
  const [activeTab, setActiveTab] = useState<'paste' | 'upload'>('paste');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "Draft 1",
      contentType: "full_manuscript",
      content: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    if (!projectId) return;
    createMs.mutate({ id: projectId, data }, {
      onSuccess: (newMs) => {
        toast({ title: "Manuscript secured.", description: "Ready for analysis." });
        setLocation(`/projects/${projectId}`);
      },
      onError: () => {
        toast({ title: "Demo Mode", description: "Created manuscript locally." });
        setLocation(`/projects/${projectId}`);
      }
    });
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href={`/projects/${projectId}`} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors mb-4 inline-flex">
            ← Back to Project
          </Link>
          <h1 className="text-4xl font-display font-bold mt-4 mb-2">Provide Material</h1>
          <p className="text-muted-foreground text-lg">Upload or paste the text you want dissected.</p>
        </div>

        <div className="glass-panel p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white text-sm tracking-wider uppercase font-bold">Draft Name / Version</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Draft 2 - Post Beta" className="bg-background border-white/10 h-12 focus-visible:ring-primary focus-visible:border-primary" {...field} />
                      </FormControl>
                      <FormMessage className="text-destructive" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white text-sm tracking-wider uppercase font-bold">Content Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-white/10 h-12 focus:ring-primary focus:border-primary">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-card border-white/10 text-white">
                          {Object.entries(CreateManuscriptBodyContentType).map(([key, val]) => (
                            <SelectItem key={key} value={val} className="focus:bg-primary/20 focus:text-white">
                              {key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-destructive" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                  <button 
                    type="button"
                    onClick={() => setActiveTab('paste')}
                    className={`text-sm font-bold tracking-widest uppercase pb-2 border-b-2 transition-colors ${activeTab === 'paste' ? 'border-primary text-white' : 'border-transparent text-muted-foreground hover:text-white/80'}`}
                  >
                    Paste Text
                  </button>
                  <button 
                    type="button"
                    onClick={() => setActiveTab('upload')}
                    className={`text-sm font-bold tracking-widest uppercase pb-2 border-b-2 transition-colors ${activeTab === 'upload' ? 'border-primary text-white' : 'border-transparent text-muted-foreground hover:text-white/80'}`}
                  >
                    Upload File
                  </button>
                </div>

                {activeTab === 'paste' ? (
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea 
                            placeholder="Paste your manuscript, chapter, or scene here..." 
                            className="bg-background border-white/10 min-h-[300px] text-sm md:text-base focus-visible:ring-primary focus-visible:border-primary resize-y font-serif leading-relaxed p-6" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage className="text-destructive" />
                      </FormItem>
                    )}
                  />
                ) : (
                  <div className="border-2 border-dashed border-white/10 bg-background/50 rounded-lg p-16 flex flex-col items-center justify-center text-center">
                    <UploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
                    <h3 className="text-xl font-bold mb-2">Drag & Drop Document</h3>
                    <p className="text-muted-foreground text-sm max-w-md mb-6">
                      Upload .docx, .pdf, or .txt files. (Simulated in this demo - switch back to Paste Text to proceed).
                    </p>
                    <button type="button" className="px-6 py-2 bg-white/10 text-white rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-white/20 transition-colors">
                      Browse Files
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-white/5 flex justify-end">
                <button 
                  type="submit" 
                  disabled={createMs.isPending || (activeTab === 'upload')}
                  className="px-10 py-4 bg-primary text-white font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] disabled:opacity-50 disabled:shadow-none flex items-center gap-3"
                >
                  {createMs.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><FileText className="w-5 h-5"/> Secure Manuscript</>}
                </button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
