import type { Metadata } from 'next';
import LandingPage from '@/components/LandingPage';

export const metadata: Metadata = { title: 'DemenCare | Agora voice lab' };

export default function VoicePage() {
  return <LandingPage />;
}
