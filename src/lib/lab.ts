export const tools = {
  focus: { title: 'Focus Timer', path: '/lab/', action: 'Start a focus session', color: '#ffe0bf' },
  codesnap: { title: 'CodeSnap', path: '/lab/codesnap/', action: 'Make a code image', color: '#e2d9ff' },
  trail: { title: 'Trail Notes', path: '/lab/trail/', action: 'Pin a field note', color: '#cde9d8' },
};
export type Tool = keyof typeof tools;
export const toolIds = Object.keys(tools) as Tool[];
