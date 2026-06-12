import { cookies } from 'next/headers';
import { homePageConfig as defaultHomePageConfig } from '@/lib/home_page';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import StatsSection from './components/StatsSection';
import CtaSection from './components/CtaSection';

async function getHomePageConfig() {
  const cookieStore = await cookies();
  const savedConfig = cookieStore.get("home-page-config");
  
  if (savedConfig) {
    try {
      const parsedConfig = JSON.parse(savedConfig.value);
      return { ...defaultHomePageConfig, ...parsedConfig };
    } catch (error) {
      // Fall back to default
    }
  }
  
  return defaultHomePageConfig;
}

export default async function Home() {
  const config = await getHomePageConfig();
  
  return (
    <main className="min-h-screen w-full overflow-hidden">
      <HeroSection config={config.hero} />
      <FeaturesSection config={config.comSection1} />
      <StatsSection />
      <CtaSection config={config.comSection3} />
    </main>
  );
}
