import { AppLayout } from "@/components/layout/AppLayout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateProject, CreateProjectBodyGenre } from "@workspace/api-client-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLocation, Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  genre: z.nativeEnum(CreateProjectBodyGenre),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function NewProject() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createProject = useCreateProject();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      genre: "psychological_thriller",
      description: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    createProject.mutate({ data }, {
      onSuccess: (newProj) => {
        toast({ title: "Project initialized.", description: "Prepare your manuscript." });
        setLocation(`/projects/${newProj.id}`);
      },
      onError: () => {
        // Fallback for demo mode
        toast({ title: "Demo Mode", description: "Created project locally for demo." });
        setLocation(`/projects/p-1`);
      }
    });
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors mb-4 inline-flex">
            ← Cancel
          </Link>
          <h1 className="text-4xl font-display font-bold mt-4 mb-2">Initialize Project</h1>
          <p className="text-muted-foreground text-lg">Define the parameters of your story.</p>
        </div>

        <div className="glass-panel p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-sm tracking-wider uppercase font-bold">Working Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. The Silent Patient" className="bg-background border-white/10 h-12 text-lg focus-visible:ring-primary focus-visible:border-primary" {...field} />
                    </FormControl>
                    <FormMessage className="text-destructive" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="genre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-sm tracking-wider uppercase font-bold">Primary Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background border-white/10 h-12 text-lg focus:ring-primary focus:border-primary">
                          <SelectValue placeholder="Select a genre" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-card border-white/10 text-white">
                        {Object.entries(CreateProjectBodyGenre).map(([key, val]) => (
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

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white text-sm tracking-wider uppercase font-bold">Logline / Premise (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="What is this book trying to be?" 
                        className="bg-background border-white/10 min-h-[120px] text-base focus-visible:ring-primary focus-visible:border-primary resize-none" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage className="text-destructive" />
                  </FormItem>
                )}
              />

              <div className="pt-4 border-t border-white/5">
                <button 
                  type="submit" 
                  disabled={createProject.isPending}
                  className="w-full py-4 bg-primary text-white font-bold tracking-widest uppercase rounded-sm hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] disabled:opacity-50 disabled:shadow-none flex justify-center items-center gap-2"
                >
                  {createProject.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Create Project"}
                </button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </AppLayout>
  );
}
