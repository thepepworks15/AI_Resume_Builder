import { create } from 'zustand';

const useUiStore = create((set) => ({
  sidebarOpen: true,
  activeSection: null,
  previewZoom: 0.75,
  aiPanelOpen: false,
  showAtsPanel: false,
  mobileTab: 'editor', // 'editor' | 'preview'

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setActiveSection: (id) => set({ activeSection: id }),
  setPreviewZoom: (zoom) => set({ previewZoom: zoom }),
  toggleAiPanel: () => set((s) => ({ aiPanelOpen: !s.aiPanelOpen })),
  toggleAtsPanel: () => set((s) => ({ showAtsPanel: !s.showAtsPanel })),
  setMobileTab: (tab) => set({ mobileTab: tab }),
}));

export default useUiStore;
