import Hero from "../components/watch/Hero";
import WatchHighlights from "../components/watch/WatchHighlights";
import WatchCloserLook from "../components/watch/WatchCloserLook";
import WatchHealth from "../components/watch/WatchHealth";
import WatchFitness from "../components/watch/WatchFitness";
import WatchBattery from "../components/watch/WatchBattery";

export default function WatchPage() {
  return (
    <main className="w-full overflow-x-hidden bg-black">
      <Hero />
      <WatchHighlights />
      <WatchCloserLook />
      <WatchHealth />
      <WatchFitness />
      <WatchBattery />
    </main>
  );
}
