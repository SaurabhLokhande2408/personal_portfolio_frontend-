import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { LoadingScreen } from './components/common/LoadingScreen';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useNetworkQuality } from './hooks/useNetworkQuality';

export default function App() {
  const reducedMotion = useReducedMotion();
  const { isSlow } = useNetworkQuality();

  useEffect(() => {
    document.documentElement.classList.toggle('save-data', isSlow);
  }, [isSlow]);

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen reducedMotion={reducedMotion} />
      <MainLayout>
        <Home />
      </MainLayout>
    </MotionConfig>
  );
}
