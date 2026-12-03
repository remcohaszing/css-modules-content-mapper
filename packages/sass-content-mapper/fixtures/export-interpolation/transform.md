## Text

````ts
declare const styles: {
/**
 * ```scss
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
readonly primary: string

/**
 * ```scss
 * @value secondary: secondary;
 * ```
 */
readonly secondary: string
}

export default styles

/**
 * ```scss
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
declare const primary: string

export { primary, }


/**
 * ```scss
 * @value secondary: secondary;
 * ```
 */
declare const secondary: string

export { secondary, }


````

## Alias mappings

| Original   |    | Virtual     |     | Definition | References |
| ---------- | -: | ----------- | --: | :--------: | :--------: |
| `#{$key}`  | 65 | `primary`   | 100 |      ✓     |      ✓     |
| `#{$name}` | 94 | `secondary` | 184 |      ✓     |      ✓     |
| `#{$key}`  | 65 | `primary`   | 309 |      ✓     |      ✓     |
| `#{$name}` | 94 | `secondary` | 420 |      ✓     |      ✓     |
