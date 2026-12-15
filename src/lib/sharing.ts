export const MAX_PICKS = 6;
export type ProfileSelection = {
  username: string;
  displayName: string;
  projects: string[];
  skills: string[];
};
export type PracticeProject = { id: string; title: string; category: string };
export type SharedProfile = {
  username: string;
  displayName: string;
  projects: PracticeProject[];
  skills: string[];
};

export function projectSelection(selection: ProfileSelection, options: PracticeProject[]): SharedProfile {
  return {
    username: selection.username,
    displayName: selection.displayName,
    skills: selection.skills,
    projects: options.filter(item => selection.projects.includes(item.id)),
  };
}
