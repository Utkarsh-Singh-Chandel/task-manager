import { create } from 'zustand';

type FilterState = {
  label: string;
  priority: string;
  status: string;
  setLabel: (label: string) => void;
  setPriority: (priority: string) => void;
  setStatus: (status: string) => void;
};

export const useTaskFilters = create<FilterState>((set) => ({
  label: '',
  priority: '',
  status: '',
  setLabel: (label) => set({ label }),
  setPriority: (priority) => set({ priority }),
  setStatus: (status) => set({ status }),
}));

