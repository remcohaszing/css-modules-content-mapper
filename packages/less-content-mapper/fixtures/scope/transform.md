## Text

````ts
declare const styles: {
/**
 * A card.
 * ```less
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly card: string

/**
 * A card.
 * ```less
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly tooltip: string

/**
 * ```less
 * .button {
 *   display: flex;
 * 
 *   @scope (.icon) {
 *     :scope {
 *       color: currentColor;
 *     }
 *   }
 * }
 * ```
 */
readonly button: string

/**
 * ```less
 * @scope (.icon)
 * ```
 */
readonly icon: string
}

export default styles

/**
 * A card.
 * ```less
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const card: string

export { card, }


/**
 * A card.
 * ```less
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const tooltip: string

export { tooltip, }


/**
 * ```less
 * .button {
 *   display: flex;
 * 
 *   @scope (.icon) {
 *     :scope {
 *       color: currentColor;
 *     }
 *   }
 * }
 * ```
 */
declare const button: string

export { button, }


/**
 * ```less
 * @scope (.icon)
 * ```
 */
declare const icon: string

export { icon, }


````

## Alias mappings

| Original  |     | Virtual   |     | Definition | References |
| --------- | --: | --------- | --: | :--------: | :--------: |
| `card`    |  24 | `card`    | 106 |      ✓     |      ✓     |
| `tooltip` |  35 | `tooltip` | 202 |      ✓     |      ✓     |
| `button`  |  88 | `button`  | 380 |      ✓     |      ✓     |
| `icon`    | 126 | `icon`    | 449 |      ✓     |      ✓     |
| `card`    |  24 | `card`    | 575 |      ✓     |      ✓     |
| `tooltip` |  35 | `tooltip` | 695 |      ✓     |      ✓     |
| `button`  |  88 | `button`  | 900 |      ✓     |      ✓     |
| `icon`    | 126 | `icon`    | 995 |      ✓     |      ✓     |
