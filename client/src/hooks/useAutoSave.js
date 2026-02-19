import { useEffect, useRef } from 'react';
import useResumeStore from '../store/resumeStore';
import useDebounce from './useDebounce';

export default function useAutoSave(delay = 3000) {
  const activeResume = useResumeStore((s) => s.activeResume);
  const hasUnsavedChanges = useResumeStore((s) => s.hasUnsavedChanges);
  const saveResume = useResumeStore((s) => s.saveResume);
  const debouncedResume = useDebounce(activeResume, delay);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (hasUnsavedChanges && debouncedResume?._id) {
      saveResume();
    }
  }, [debouncedResume]);
}
