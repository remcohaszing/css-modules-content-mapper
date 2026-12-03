## Text

````ts
declare const styles: {
/**
 * Fade an element in.
 * ```less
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
 * ```less
 * @keyframes @name {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
readonly spin: string

/**
 * ```less
 * .spinner {
 *   animation: @name 1s linear infinite;
 * }
 * ```
 */
readonly spinner: string
}

export default styles

/**
 * Fade an element in.
 * ```less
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
 * ```less
 * @keyframes @name {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
declare const spin: string

export { spin, }


/**
 * ```less
 * .spinner {
 *   animation: @name 1s linear infinite;
 * }
 * ```
 */
declare const spinner: string

export { spinner, }


````

## Alias mappings

| Original  |     | Virtual     |     | Definition | References |
| --------- | --: | ----------- | --: | :--------: | :--------: |
| `fade-in` |  52 | `"fade-in"` | 185 |      ✓     |      ✓     |
| `@name`   | 132 | `spin`      | 305 |      ✓     |      ✓     |
| `spinner` | 174 | `spinner`   | 415 |      ✓     |      ✓     |
| `fade-in` |  52 | `$0`        | 623 |      ✓     |      ✓     |
| `@name`   | 132 | `spin`      | 771 |      ✓     |      ✓     |
| `spinner` | 174 | `spinner`   | 905 |      ✓     |      ✓     |
