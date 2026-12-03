## Text

````ts
declare const styles: {
/**
 * ```less
 * .red {
 *   color: @primary;
 * }
 * ```
 */
readonly red: string

/**
 * ```less
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
readonly primary: string

/**
 * ```less
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
readonly "sidebar-width": string
}

export default styles

/**
 * ```less
 * .red {
 *   color: @primary;
 * }
 * ```
 */
declare const red: string

export { red, }


/**
 * ```less
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
declare const primary: string

export { primary, }


/**
 * ```less
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
declare const $0: string

export { $0 as "sidebar-width", }


````

## Alias mappings

| Original        |     | Virtual           |     | Definition | References |
| --------------- | --: | ----------------- | --: | :--------: | :--------: |
| `red`           |  44 | `red`             |  96 |      ✓     |      ✓     |
| `primary`       |  84 | `primary`         | 185 |      ✓     |      ✓     |
| `sidebar-width` | 105 | `"sidebar-width"` | 282 |      ✓     |      ✓     |
| `red`           |  44 | `red`             | 409 |      ✓     |      ✓     |
| `primary`       |  84 | `primary`         | 521 |      ✓     |      ✓     |
| `sidebar-width` | 105 | `$0`              | 645 |      ✓     |      ✓     |
