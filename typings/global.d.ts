
declare interface Window {
  fetch: typeof fetch;
  FileReader: typeof FileReader;
}

declare const fetch: typeof globalThis.fetch;
declare const FileReader: typeof globalThis.FileReader;