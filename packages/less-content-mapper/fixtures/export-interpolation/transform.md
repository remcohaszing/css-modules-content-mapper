## Text

````ts
declare const styles: {
/**
 * ```less
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
readonly primary: string
}

export default styles

/**
 * ```less
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
declare const primary: string

export { primary, }


````

## Alias mappings

| Original |    | Virtual   |     | Definition | References |
| -------- | -: | --------- | --: | :--------: | :--------: |
| `@{key}` | 47 | `primary` | 100 |      ✓     |      ✓     |
| `@{key}` | 47 | `primary` | 223 |      ✓     |      ✓     |
