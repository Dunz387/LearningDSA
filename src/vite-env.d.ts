/// <reference types="vite/client" />

declare module 'markdown-it-container' {
  import type MarkdownIt from 'markdown-it';
  const container: (
    md: MarkdownIt,
    name: string,
    options?: {
      validate?: (params: string) => boolean;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      render?: (tokens: any[], idx: number) => string;
      marker?: string;
    }
  ) => void;
  export default container;
}
