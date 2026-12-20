export type ToolCategory =
  | 'data'
  | 'security'
  | 'encoding'
  | 'development'
  | 'utilities';

export type ToolStatus = 'available' | 'coming-soon';

export interface DeveloperTool {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly category: ToolCategory;
  readonly icon: string;
  readonly route: string;
  readonly status: ToolStatus;
  readonly popular?: boolean;
}