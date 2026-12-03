declare module "*.html" {
  const value: any;
  export default value;
}

declare module "*.jgz" {
  const value: number;
  export default value;
}

declare module "pako" {
  export function inflate(data: Uint8Array, options: { to: "string" }): string;
  export function inflate(data: Uint8Array): Uint8Array;
  export function deflate(data: string | Uint8Array, options?: { level?: number }): Uint8Array;
}
