export const openRouterModels: string[];
export function configuredOpenRouterModels(): string[];
export function runOpenRouterCampusAgent(options: {
  agent: {
    model: string;
    reasoning: {effort: string};
    instructions: string;
    tools: Array<{type: string; name?: string; allowed_domains?: string[]; context_size?: string}>;
  };
  input: string | Array<{role: string; content: unknown}>;
  runAction?: (action: {name: string; call_id: string; arguments: Record<string, unknown>}) => Promise<{output?: string; error?: string}>;
  report?: (kind: string, label: string, detail: string, status: string) => void;
  signal: AbortSignal;
}): Promise<{answer?: string; citations?: Array<{url: string; title: string}>; problem?: string}>;
