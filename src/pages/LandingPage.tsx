import { ArrowRight, CheckCircle2, Users, BarChart3, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <CheckCircle2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
            Equitask
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
          <a href="#about" className="hover:text-primary transition-colors">For Students</a>
        </nav>
        <div className="flex gap-4">
          <Link to="/signin">
            <Button variant="ghost" className="font-medium hidden sm:flex">Log In</Button>
          </Link>
          <Link to="/signin">
            <Button className="font-medium shadow-md">Try Demo Workspace</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-20 md:py-32 max-w-6xl mx-auto text-center">
          <Badge className="mb-6 px-3 py-1 text-sm bg-primary/10 text-primary hover:bg-primary/20 cursor-default border-primary/20">
            Now in beta for University Students
          </Badge>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-tight">
            Stop doing <span className="text-primary relative inline-block">all the work<svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none"/></svg></span> in <br className="hidden md:block"/> your group assignments.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Equitask is a fair-workload collaboration platform that uses democratic story-point voting to ensure every team member does their equal share.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signin">
              <Button size="lg" className="h-14 px-8 text-base shadow-xl shadow-primary/20 w-full sm:w-auto">
                Open Demo Workspace <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          
          {/* Dashboard Preview Mockup */}
          <div className="mt-20 rounded-xl border border-slate-200/60 shadow-2xl overflow-hidden bg-white max-w-5xl mx-auto relative group">
            <div className="h-8 bg-slate-100 border-b flex items-center px-4 gap-2">
              <div className="h-3 w-3 rounded-full bg-rose-400"></div>
              <div className="h-3 w-3 rounded-full bg-amber-400"></div>
              <div className="h-3 w-3 rounded-full bg-emerald-400"></div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=2000" 
              alt="Dashboard Preview" 
              className="w-full h-auto object-cover opacity-10"
            />
            <div className="absolute inset-x-0 bottom-0 top-8 bg-gradient-to-t from-white via-white/80 to-transparent flex items-center justify-center p-8">
               <div className="max-w-md text-center">
                 <h3 className="text-2xl font-bold mb-2">Ready to explore?</h3>
                 <p className="text-muted-foreground mb-6">Click the button above to enter the fully functional prototype workspace.</p>
               </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Equitask is different</h2>
              <p className="text-lg text-slate-600">Built specifically to solve the "freeloader problem" in student projects.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Democratic Voting</h3>
                <p className="text-slate-600 leading-relaxed">
                  Before any task is assigned, the whole team votes on how hard it is using story points. No more underestimating work.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors md:-translate-y-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                  <Scale className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Fair Assignment</h3>
                <p className="text-slate-600 leading-relaxed">
                  Our algorithm recommends who should take the next task based on current workload, past completion, and approaching deadlines.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/30 transition-colors">
                <div className="h-12 w-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Transparent Analytics</h3>
                <p className="text-slate-600 leading-relaxed">
                  The Fairness Score actively monitors team balance. If someone is doing too much, the whole team sees it instantly.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="bg-primary p-1 rounded">
            <CheckCircle2 className="h-4 w-4 text-white" />
          </div>
          <span className="text-lg font-bold text-white">Equitask</span>
        </div>
        <p className="text-sm">Prototype built for a university capstone project.</p>
      </footer>
    </div>
  );
}

// Inline badge for Landing Page only
function Badge({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${className}`} {...props}>
      {children}
    </div>
  )
}
