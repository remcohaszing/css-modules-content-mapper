## Text

````ts
declare const styles: {
/**
 * ```scss
 * @value primary: #ff0000;
 * ```
 */
readonly primary: string

/**
 * ```scss
 * @value small from "./breakpoints.css";
 * ```
 */
readonly small: string

/**
 * ```scss
 * @value medium as md from "./breakpoints.css";
 * ```
 */
readonly md: string

/**
 * ```scss
 * .button {
 *   color: primary;
 * }
 * ```
 */
readonly button: string
}

export default styles

/**
 * ```scss
 * @value primary: #ff0000;
 * ```
 */
declare const primary: string

export { primary, }


/**
 * ```scss
 * @value small from "./breakpoints.css";
 * ```
 */
declare const small: string

export { small, }


/**
 * ```scss
 * @value medium as md from "./breakpoints.css";
 * ```
 */
declare const md: string

export { md, }


/**
 * ```scss
 * .button {
 *   color: primary;
 * }
 * ```
 */
declare const button: string

export { button, }


````

## Alias mappings

| Original  |     | Virtual   |     | Definition | References |
| --------- | --: | --------- | --: | :--------: | :--------: |
| `primary` |  27 | `primary` |  87 |      ✓     |      ✓     |
| `small`   |  56 | `small`   | 181 |      ✓     |      ✓     |
| `md`      |  73 | `md`      | 280 |      ✓     |      ✓     |
| `button`  | 104 | `button`  | 366 |      ✓     |      ✓     |
| `primary` |  27 | `primary` | 475 |      ✓     |      ✓     |
| `small`   |  56 | `small`   | 596 |      ✓     |      ✓     |
| `md`      |  73 | `md`      | 720 |      ✓     |      ✓     |
| `button`  | 104 | `button`  | 828 |      ✓     |      ✓     |
