import Navbar from "@/components/layout/Navbar";
import StarField from "@/components/shared/StarField";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <StarField count={80} />
      <div className="fixed top-0 left-1/4 w-96 h-96 rounded-full bg-violet-900/8 blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-72 h-72 rounded-full bg-cyan-900/6 blur-3xl pointer-events-none" />
      <Navbar />
      <main className="relative z-10 pt-16 pb-24 md:pb-8">
        {children}
      </main>
    </div>
  );
}
