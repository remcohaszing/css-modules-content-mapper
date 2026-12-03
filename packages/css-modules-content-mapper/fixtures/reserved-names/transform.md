## Text

````ts
declare const styles: {
/**
 * ```css
 * @value styles: 1px;
 * ```
 */
readonly styles: string

/**
 * ```css
 * @keyframes class {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
readonly class: string

/**
 * ```css
 * :export {
 *   default: #ff0000;
 * }
 * ```
 */
readonly default: string
}

export default styles

/**
 * ```css
 * @value styles: 1px;
 * ```
 */
declare const $0: string

export { $0 as styles, }


/**
 * ```css
 * @keyframes class {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
declare const $1: string

export { $1 as class, }


/**
 * ```css
 * :export {
 *   default: #ff0000;
 * }
 * ```
 */
declare const $2: string

export { }


````

## Alias mappings

| Original  |    | Virtual   |     | Definition | References |
| --------- | -: | --------- | --: | :--------: | :--------: |
| `styles`  |  7 | `styles`  |  81 |      ✓     |      ✓     |
| `class`   | 32 | `class`   | 194 |      ✓     |      ✓     |
| `default` | 82 | `default` | 284 |      ✓     |      ✓     |
| `styles`  |  7 | `$0`      | 388 |      ✓     |      ✓     |
| `class`   | 32 | `$1`      | 529 |      ✓     |      ✓     |
| `default` | 82 | `$2`      | 647 |      ✓     |      ✓     |
