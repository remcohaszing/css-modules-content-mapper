## Text

````ts
declare const styles: {
/**
 * Fade an element in.
 * ```scss
 * @keyframes fade-in {
 *   from {
 *     opacity: 0;
 *   }
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
readonly "fade-in": string

/**
 * ```scss
 * @keyframes #{$name} {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
readonly spin: string

/**
 * ```scss
 * .spinner {
 *   animation: #{$name} 1s linear infinite;
 * }
 * ```
 */
readonly spinner: string
}

export default styles

/**
 * Fade an element in.
 * ```scss
 * @keyframes fade-in {
 *   from {
 *     opacity: 0;
 *   }
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
declare const $0: string

export { $0 as "fade-in", }


/**
 * ```scss
 * @keyframes #{$name} {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
declare const spin: string

export { spin, }


/**
 * ```scss
 * .spinner {
 *   animation: #{$name} 1s linear infinite;
 * }
 * ```
 */
declare const spinner: string

export { spinner, }


````

## Alias mappings

| Original   |     | Virtual     |     | Definition | References |
| ---------- | --: | ----------- | --: | :--------: | :--------: |
| `fade-in`  |  52 | `"fade-in"` | 185 |      ✓     |      ✓     |
| `#{$name}` | 132 | `spin`      | 308 |      ✓     |      ✓     |
| `spinner`  | 177 | `spinner`   | 421 |      ✓     |      ✓     |
| `fade-in`  |  52 | `$0`        | 629 |      ✓     |      ✓     |
| `#{$name}` | 132 | `spin`      | 780 |      ✓     |      ✓     |
| `spinner`  | 177 | `spinner`   | 917 |      ✓     |      ✓     |
