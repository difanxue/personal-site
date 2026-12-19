import { pathUnderBase } from './path-prefix.mjs';

export function sitePath(path: string) {
  return pathUnderBase(path, import.meta.env.BASE_URL);
}
