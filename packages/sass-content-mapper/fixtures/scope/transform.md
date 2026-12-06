## Text

````ts
declare const styles: {
/**
 * A card.
 * ```scss
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly card: string

/**
 * A card.
 * ```scss
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly tooltip: string

/**
 * ```scss
 * @scope (.icon)
 * ```
 */
readonly icon: string

/**
 * ```scss
 *     :scope {
 *       color: currentColor;
 *     }
 * ```
 */
readonly button: string
}

export default styles

/**
 * A card.
 * ```scss
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const card: string

export { card, }


/**
 * A card.
 * ```scss
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const tooltip: string

export { tooltip, }


/**
 * ```scss
 * @scope (.icon)
 * ```
 */
declare const icon: string

export { icon, }


/**
 * ```scss
 *     :scope {
 *       color: currentColor;
 *     }
 * ```
 */
declare const button: string

export { button, }


````

## Alias mappings

| Original |     | Virtual  |     | Definition | References |
| -------- | --: | -------- | --: | :--------: | :--------: |
| `card`   |  42 | `card`   | 106 |      ✓     |      ✓     |
| `icon`   | 128 | `icon`   | 272 |      ✓     |      ✓     |
| `button` | 108 | `button` | 376 |      ✓     |      ✓     |
| `card`   |  42 | `card`   | 504 |      ✓     |      ✓     |
| `icon`   | 128 | `icon`   | 721 |      ✓     |      ✓     |
| `button` | 108 | `button` | 849 |      ✓     |      ✓     |
