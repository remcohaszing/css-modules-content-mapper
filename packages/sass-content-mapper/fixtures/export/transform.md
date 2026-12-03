## Text

````ts
declare const styles: {
/**
 * ```scss
 * .red {
 *   color: $primary;
 * }
 * ```
 */
readonly red: string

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
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
readonly "sidebar-width": string

/**
 * ```scss
 * :export {
 *   size-small: 1px;
 * }
 * ```
 */
readonly "size-small": string

/**
 * ```scss
 * :export {
 *   size-large: 2px;
 * }
 * ```
 */
readonly "size-large": string
}

export default styles

/**
 * ```scss
 * .red {
 *   color: $primary;
 * }
 * ```
 */
declare const red: string

export { red, }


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
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
declare const $0: string

export { $0 as "sidebar-width", }


/**
 * ```scss
 * :export {
 *   size-small: 1px;
 * }
 * ```
 */
declare const $1: string

export { $1 as "size-small", }


/**
 * ```scss
 * :export {
 *   size-large: 2px;
 * }
 * ```
 */
declare const $2: string

export { $2 as "size-large", }


````

## Alias mappings

| Original        |     | Virtual           |      | Definition | References |
| --------------- | --: | ----------------- | ---: | :--------: | :--------: |
| `red`           |  44 | `red`             |   96 |      ✓     |      ✓     |
| `primary`       |  84 | `primary`         |  185 |      ✓     |      ✓     |
| `sidebar-width` | 105 | `"sidebar-width"` |  282 |      ✓     |      ✓     |
| `size-#{$name}` | 227 | `"size-small"`    |  382 |      ✓     |      ✓     |
| `size-#{$name}` | 227 | `"size-large"`    |  479 |      ✓     |      ✓     |
| `red`           |  44 | `red`             |  603 |      ✓     |      ✓     |
| `primary`       |  84 | `primary`         |  715 |      ✓     |      ✓     |
| `sidebar-width` | 105 | `$0`              |  839 |      ✓     |      ✓     |
| `size-#{$name}` | 227 | `$1`              |  967 |      ✓     |      ✓     |
| `size-#{$name}` | 227 | `$2`              | 1092 |      ✓     |      ✓     |
