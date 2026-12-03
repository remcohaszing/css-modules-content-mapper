## Text

````ts
declare const styles: {
/**
 * ```sass
 * @value secondary: #00ff00;
 * ```
 */
readonly secondary: string

/**
 * ```sass
 * @keyframes fade-in
 *   from
 *     opacity: 0
 *   to
 *     opacity: 1
 * ```
 */
readonly "fade-in": string

/**
 * ```sass
 * .button
 *   animation: fade-in 1s
 * ```
 */
readonly button: string

/**
 * ```sass
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
readonly primary: string
}

export default styles

/**
 * ```sass
 * @value secondary: #00ff00;
 * ```
 */
declare const secondary: string

export { secondary, }


/**
 * ```sass
 * @keyframes fade-in
 *   from
 *     opacity: 0
 *   to
 *     opacity: 1
 * ```
 */
declare const $0: string

export { $0 as "fade-in", }


/**
 * ```sass
 * .button
 *   animation: fade-in 1s
 * ```
 */
declare const button: string

export { button, }


/**
 * ```sass
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
declare const primary: string

export { primary, }


````

## Alias mappings

| Original    |     | Virtual     |     | Definition | References |
| ----------- | --: | ----------- | --: | :--------: | :--------: |
| `secondary` |  26 | `secondary` |  89 |      ✓     |      ✓     |
| `fade-in`   |  57 | `"fade-in"` | 219 |      ✓     |      ✓     |
| `button`    | 109 | `button`    | 311 |      ✓     |      ✓     |
| `primary`   | 151 | `primary`   | 403 |      ✓     |      ✓     |
| `secondary` |  26 | `secondary` | 515 |      ✓     |      ✓     |
| `fade-in`   |  57 | `$0`        | 674 |      ✓     |      ✓     |
| `button`    | 109 | `button`    | 794 |      ✓     |      ✓     |
| `primary`   | 151 | `primary`   | 912 |      ✓     |      ✓     |
