import Hero from './components/Hero';
import TheHook from './components/TheHook';
import TheMasterpiece from './components/TheMasterpiece';
import TheCurations from './components/TheCurations';
import TheAlibi from './components/TheAlibi';
import TheAuthority from './components/TheAuthority';
import TheConcierge from './components/TheConcierge';

function App() {
  return (
    <main className="bg-obsidian-base min-h-screen w-full overflow-x-hidden selection:bg-obsidian-accent selection:text-white">
      <Hero />
      <TheHook />
      <TheMasterpiece />
      <TheCurations />
      <TheAlibi />
      <TheAuthority />
      <TheConcierge />

      {/* Global Grain/Noise Overlay for Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[100] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />
    </main>
  );
}

export default App;
