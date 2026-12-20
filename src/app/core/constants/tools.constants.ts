import { DeveloperTool } from '../models/tool.model';

export const DEVELOPER_TOOLS: readonly DeveloperTool[] = [
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format, validate and minify JSON data.',
    category: 'data',
    icon: 'braces',
    route: '/tools/json-formatter',
    status: 'coming-soon',
    popular: true
  },
  {
    id: 'jwt-decoder',
    name: 'JWT Decoder',
    description: 'Decode and inspect JSON Web Tokens.',
    category: 'security',
    icon: 'shield',
    route: '/tools/jwt-decoder',
    status: 'coming-soon',
    popular: true
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test and evaluate regular expressions.',
    category: 'development',
    icon: 'regex',
    route: '/tools/regex-tester',
    status: 'coming-soon',
    popular: true
  },
  {
    id: 'base64-converter',
    name: 'Base64 Converter',
    description: 'Encode and decode Base64 text.',
    category: 'encoding',
    icon: 'binary',
    route: '/tools/base64-converter',
    status: 'coming-soon',
    popular: true
  },
  {
    id: 'text-diff',
    name: 'Text Comparison',
    description: 'Compare text and identify differences.',
    category: 'development',
    icon: 'file-diff',
    route: '/tools/text-diff',
    status: 'coming-soon',
    popular: true
  },
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    description: 'Format and beautify SQL queries.',
    category: 'development',
    icon: 'database',
    route: '/tools/sql-formatter',
    status: 'coming-soon',
    popular: true
  }
];