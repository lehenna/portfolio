// The section anchors used to be in Spanish; links already shared must keep working.
const RENAMED: Record<string, string> = {
  '#inicio': '#home',
  '#biografia': '#bio',
  '#experiencia': '#experience',
  '#proyectos': '#projects',
};

export function redirectLegacyAnchor() {
  const target = RENAMED[window.location.hash];
  if (!target) return;
  // replace() scrolls to the section without leaving the old address in the history.
  window.location.replace(target);
}
