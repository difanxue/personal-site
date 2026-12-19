/** Prefix internal root-relative URLs while leaving external URLs unchanged.
 * @param {string} path
 * @param {string} base
 */
export function pathUnderBase(path, base) {
  return path.startsWith('/') && !path.startsWith('//')
    ? base.replace(/\/$/, '') + path
    : path;
}
