import { create } from 'zustand';
import * as resumeApi from '../api/resume.api';

const DEFAULT_SECTION_ORDER = [
  'personalInfo', 'summary', 'experience', 'education', 'skills', 'projects', 'certifications',
];

const useResumeStore = create((set, get) => ({
  // Dashboard
  resumes: [],
  isLoadingList: false,

  // Active resume
  activeResume: null,
  isLoadingResume: false,
  resumeError: null,
  isSaving: false,
  hasUnsavedChanges: false,
  lastSavedAt: null,

  // Dashboard actions
  fetchResumes: async () => {
    set({ isLoadingList: true });
    try {
      const { data } = await resumeApi.getResumes();
      set({ resumes: data.resumes, isLoadingList: false });
    } catch {
      set({ isLoadingList: false });
    }
  },

  deleteResume: async (id) => {
    await resumeApi.deleteResume(id);
    set((state) => ({ resumes: state.resumes.filter((r) => r._id !== id) }));
  },

  duplicateResume: async (id) => {
    const { data } = await resumeApi.duplicateResume(id);
    set((state) => ({ resumes: [data.resume, ...state.resumes] }));
    return data.resume;
  },

  // Editor actions
  fetchResume: async (id) => {
    set({ isLoadingResume: true, resumeError: null });
    try {
      const { data } = await resumeApi.getResume(id);
      set({ activeResume: data.resume, isLoadingResume: false, hasUnsavedChanges: false });
    } catch (err) {
      set({
        isLoadingResume: false,
        resumeError: err.response?.data?.message || 'Failed to load resume. Make sure the server is running.',
      });
    }
  },

  createResume: async (templateId = 'modern') => {
    const { data } = await resumeApi.createResume({ templateId });
    return data.resume;
  },

  saveResume: async () => {
    const { activeResume } = get();
    if (!activeResume?._id) return;
    set({ isSaving: true });
    try {
      const { data } = await resumeApi.updateResume(activeResume._id, activeResume);
      set({ isSaving: false, hasUnsavedChanges: false, lastSavedAt: new Date() });
      return data.resume;
    } catch {
      set({ isSaving: false });
    }
  },

  // Granular update helpers
  updateField: (field, value) => {
    set((state) => ({
      activeResume: state.activeResume ? { ...state.activeResume, [field]: value } : null,
      hasUnsavedChanges: true,
    }));
  },

  updatePersonalInfo: (field, value) => {
    set((state) => ({
      activeResume: state.activeResume
        ? {
            ...state.activeResume,
            personalInfo: { ...state.activeResume.personalInfo, [field]: value },
          }
        : null,
      hasUnsavedChanges: true,
    }));
  },

  updateSummary: (summary) => {
    set((state) => ({
      activeResume: state.activeResume ? { ...state.activeResume, summary } : null,
      hasUnsavedChanges: true,
    }));
  },

  // Experience
  addExperience: () => {
    set((state) => {
      if (!state.activeResume) return state;
      const newExp = {
        company: '', position: '', location: '', startDate: '', endDate: '', current: false, bullets: [''],
      };
      return {
        activeResume: { ...state.activeResume, experience: [...state.activeResume.experience, newExp] },
        hasUnsavedChanges: true,
      };
    });
  },

  updateExperience: (index, field, value) => {
    set((state) => {
      if (!state.activeResume) return state;
      const experience = [...state.activeResume.experience];
      experience[index] = { ...experience[index], [field]: value };
      return { activeResume: { ...state.activeResume, experience }, hasUnsavedChanges: true };
    });
  },

  removeExperience: (index) => {
    set((state) => {
      if (!state.activeResume) return state;
      const experience = state.activeResume.experience.filter((_, i) => i !== index);
      return { activeResume: { ...state.activeResume, experience }, hasUnsavedChanges: true };
    });
  },

  updateExperienceBullets: (expIndex, bullets) => {
    set((state) => {
      if (!state.activeResume) return state;
      const experience = [...state.activeResume.experience];
      experience[expIndex] = { ...experience[expIndex], bullets };
      return { activeResume: { ...state.activeResume, experience }, hasUnsavedChanges: true };
    });
  },

  // Education
  addEducation: () => {
    set((state) => {
      if (!state.activeResume) return state;
      const newEdu = {
        institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '', highlights: [],
      };
      return {
        activeResume: { ...state.activeResume, education: [...state.activeResume.education, newEdu] },
        hasUnsavedChanges: true,
      };
    });
  },

  updateEducation: (index, field, value) => {
    set((state) => {
      if (!state.activeResume) return state;
      const education = [...state.activeResume.education];
      education[index] = { ...education[index], [field]: value };
      return { activeResume: { ...state.activeResume, education }, hasUnsavedChanges: true };
    });
  },

  removeEducation: (index) => {
    set((state) => {
      if (!state.activeResume) return state;
      const education = state.activeResume.education.filter((_, i) => i !== index);
      return { activeResume: { ...state.activeResume, education }, hasUnsavedChanges: true };
    });
  },

  // Skills
  addSkillCategory: () => {
    set((state) => {
      if (!state.activeResume) return state;
      return {
        activeResume: {
          ...state.activeResume,
          skills: [...state.activeResume.skills, { category: '', items: [] }],
        },
        hasUnsavedChanges: true,
      };
    });
  },

  updateSkillCategory: (index, category) => {
    set((state) => {
      if (!state.activeResume) return state;
      const skills = [...state.activeResume.skills];
      skills[index] = { ...skills[index], category };
      return { activeResume: { ...state.activeResume, skills }, hasUnsavedChanges: true };
    });
  },

  updateSkillItems: (index, items) => {
    set((state) => {
      if (!state.activeResume) return state;
      const skills = [...state.activeResume.skills];
      skills[index] = { ...skills[index], items };
      return { activeResume: { ...state.activeResume, skills }, hasUnsavedChanges: true };
    });
  },

  removeSkillCategory: (index) => {
    set((state) => {
      if (!state.activeResume) return state;
      const skills = state.activeResume.skills.filter((_, i) => i !== index);
      return { activeResume: { ...state.activeResume, skills }, hasUnsavedChanges: true };
    });
  },

  // Projects
  addProject: () => {
    set((state) => {
      if (!state.activeResume) return state;
      const newProj = { name: '', description: '', technologies: [], url: '', bullets: [''] };
      return {
        activeResume: { ...state.activeResume, projects: [...state.activeResume.projects, newProj] },
        hasUnsavedChanges: true,
      };
    });
  },

  updateProject: (index, field, value) => {
    set((state) => {
      if (!state.activeResume) return state;
      const projects = [...state.activeResume.projects];
      projects[index] = { ...projects[index], [field]: value };
      return { activeResume: { ...state.activeResume, projects }, hasUnsavedChanges: true };
    });
  },

  removeProject: (index) => {
    set((state) => {
      if (!state.activeResume) return state;
      const projects = state.activeResume.projects.filter((_, i) => i !== index);
      return { activeResume: { ...state.activeResume, projects }, hasUnsavedChanges: true };
    });
  },

  // Certifications
  addCertification: () => {
    set((state) => {
      if (!state.activeResume) return state;
      const newCert = { name: '', issuer: '', date: '', url: '' };
      return {
        activeResume: {
          ...state.activeResume,
          certifications: [...state.activeResume.certifications, newCert],
        },
        hasUnsavedChanges: true,
      };
    });
  },

  updateCertification: (index, field, value) => {
    set((state) => {
      if (!state.activeResume) return state;
      const certifications = [...state.activeResume.certifications];
      certifications[index] = { ...certifications[index], [field]: value };
      return { activeResume: { ...state.activeResume, certifications }, hasUnsavedChanges: true };
    });
  },

  removeCertification: (index) => {
    set((state) => {
      if (!state.activeResume) return state;
      const certifications = state.activeResume.certifications.filter((_, i) => i !== index);
      return { activeResume: { ...state.activeResume, certifications }, hasUnsavedChanges: true };
    });
  },

  // Section ordering
  reorderSections: (newOrder) => {
    set((state) => ({
      activeResume: state.activeResume ? { ...state.activeResume, sectionOrder: newOrder } : null,
      hasUnsavedChanges: true,
    }));
  },

  setTemplate: (templateId) => {
    set((state) => ({
      activeResume: state.activeResume ? { ...state.activeResume, templateId } : null,
      hasUnsavedChanges: true,
    }));
  },

  setTitle: (title) => {
    set((state) => ({
      activeResume: state.activeResume ? { ...state.activeResume, title } : null,
      hasUnsavedChanges: true,
    }));
  },

  clearActiveResume: () => {
    set({ activeResume: null, hasUnsavedChanges: false, lastSavedAt: null });
  },
}));

export default useResumeStore;
