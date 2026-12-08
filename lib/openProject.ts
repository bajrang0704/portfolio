// Lets any section open a project's detail modal without sharing state:
// ProjectsSection listens for this event and opens the matching project.
export const OPEN_PROJECT_EVENT = "open-project";

export function openProject(projectId: number) {
  window.dispatchEvent(new CustomEvent<number>(OPEN_PROJECT_EVENT, { detail: projectId }));
}
