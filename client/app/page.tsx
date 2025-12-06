import { AIPreview } from '@/components/ai-preview';
import { AuthSection } from '@/components/auth-section';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex">
      <AIPreview />
      <AuthSection />
    </div>
  );
}
