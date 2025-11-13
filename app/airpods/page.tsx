import Airpods from "../components/Airpods";
import AudioPerformance from "../components/AudioPerformance";
import PersonalizedListening from "../components/PersonalizedListening";
import Fitness from "../components/Fitness";
import HearingHealth from "../components/HearingHealth";
import MagicExperience from "../components/MagicExperience";
import BatteryLife from "../components/BatteryLife";
import WhyApple from "../components/WhyApple";
import Airpods1 from "../components/Airpods1";
import HighlightsCarousel from "../components/HighlightsCarousel";
import CloserCarousel from "../components/CloserCarousel";
import NoiseDescription from "../components/NoiseDescription";
import NoiseControl from "../components/NoiseControl";

export default function AirPodsPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">
      <Airpods1/>
      <HighlightsCarousel/>
      <CloserCarousel/>
      <NoiseControl/>
      <NoiseDescription/>
      <Airpods />
      <AudioPerformance />
      <PersonalizedListening />
      <Fitness />
      <HearingHealth />
      <MagicExperience />
      <BatteryLife />
      <WhyApple />
    </div>
  );
}
