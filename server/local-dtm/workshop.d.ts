export function readWorkshopPlanner(text: string): {
  phases: {label: string; current: boolean; details: string[]}[];
  instructions: string[];
  submission: string[];
  submissionUnavailable: boolean;
} | null;
