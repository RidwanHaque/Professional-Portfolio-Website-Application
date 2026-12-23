//creating custom hook
import { useInView } from 'react-intersection-observer';
import type { SectionName } from '@/lib/types';

// Keeps the old threshold argument so section components do not change.
// The active nav section is now set by scroll position in the context provider.
export function useSectionInView(_sectionName: SectionName, threshold = 0.2) {
  const { ref } = useInView({ threshold });

  return {
    ref,
  };
}
