## Text

````ts
declare const styles: {
/**
 * ```css
 * .red {
 *   color: #ff0000;
 * }
 * ```
 * ```css
 * :export {
 *   red: #ff0000;
 * }
 * ```
 */
readonly red: string

/**
 * ```css
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
readonly primary: string

/**
 * The width of the sidebar.
 * ```css
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
readonly "sidebar-width": string
}

export default styles

/**
 * ```css
 * .red {
 *   color: #ff0000;
 * }
 * ```
 * ```css
 * :export {
 *   red: #ff0000;
 * }
 * ```
 */
declare const red: string

export { red, }


/**
 * ```css
 * :export {
 *   primary: #ff0000;
 * }
 * ```
 */
declare const primary: string

export { primary, }


/**
 * The width of the sidebar.
 * ```css
 * :export {
 *   sidebar-width: 240px;
 * }
 * ```
 */
declare const $0: string

export { $0 as "sidebar-width", }


````

## Alias mappings

| Original        |    | Virtual           |     | Definition | References |
| --------------- | -: | ----------------- | --: | :--------: | :--------: |
| `red`           |  1 | `red`             | 148 |      ✓     |      ✓     |
| `primary`       | 40 | `primary`         | 236 |      ✓     |      ✓     |
| `sidebar-width` | 95 | `"sidebar-width"` | 361 |      ✓     |      ✓     |
| `red`           |  1 | `red`             | 540 |      ✓     |      ✓     |
| `primary`       | 40 | `primary`         | 651 |      ✓     |      ✓     |
| `sidebar-width` | 95 | `$0`              | 803 |      ✓     |      ✓     |
