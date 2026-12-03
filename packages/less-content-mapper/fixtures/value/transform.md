## Text

````ts
declare const styles: {
/**
 * ```less
 * @value primary: #ff0000;
 * ```
 */
readonly primary: string

/**
 * ```less
 * @value small from "./breakpoints.css";
 * ```
 */
readonly small: string

/**
 * ```less
 * @value medium as md from "./breakpoints.css";
 * ```
 */
readonly md: string

/**
 * ```less
 * .button {
 *   color: primary;
 * }
 * ```
 */
readonly button: string
}

export default styles

/**
 * ```less
 * @value primary: #ff0000;
 * ```
 */
declare const primary: string

export { primary, }


/**
 * ```less
 * @value small from "./breakpoints.css";
 * ```
 */
declare const small: string

export { small, }


/**
 * ```less
 * @value medium as md from "./breakpoints.css";
 * ```
 */
declare const md: string

export { md, }


/**
 * ```less
 * .button {
 *   color: primary;
 * }
 * ```
 */
declare const button: string

export { button, }


````

## Alias mappings

| Original  |    | Virtual   |     | Definition | References |
| --------- | -: | --------- | --: | :--------: | :--------: |
| `primary` |  7 | `primary` |  87 |      ✓     |      ✓     |
| `small`   | 32 | `small`   | 181 |      ✓     |      ✓     |
| `md`      | 49 | `md`      | 280 |      ✓     |      ✓     |
| `button`  | 80 | `button`  | 366 |      ✓     |      ✓     |
| `primary` |  7 | `primary` | 475 |      ✓     |      ✓     |
| `small`   | 32 | `small`   | 596 |      ✓     |      ✓     |
| `md`      | 49 | `md`      | 720 |      ✓     |      ✓     |
| `button`  | 80 | `button`  | 828 |      ✓     |      ✓     |
