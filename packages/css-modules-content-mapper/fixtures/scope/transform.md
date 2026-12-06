## Text

````ts
declare const styles: {
/**
 * A card.
 * ```css
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly card: string

/**
 * A card.
 * ```css
 * @scope (.card) to (.tooltip > *)
 * ```
 */
readonly tooltip: string

/**
 * ```css
 * @scope (#app, :global(.theme) .panel) to (:global .external)
 * ```
 */
readonly app: string

/**
 * ```css
 * @scope (#app, :global(.theme) .panel) to (:global .external)
 * ```
 */
readonly panel: string

/**
 * ```css
 * @scope to (.limit)
 * ```
 */
readonly limit: string

/**
 * ```css
 * @scope (.same) to (.same .inner)
 * ```
 */
readonly same: string

/**
 * ```css
 * @scope (.same) to (.same .inner)
 * ```
 */
readonly inner: string

/**
 * ```css
 * .button {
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
 * ```css
 * @scope (.icon)
 * ```
 */
readonly icon: string

/**
 * Inline.
 * ```css
 *   .inline {
 *     color: blue;
 *   }
 * ```
 */
readonly inline: string
}

export default styles

/**
 * A card.
 * ```css
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const card: string

export { card, }


/**
 * A card.
 * ```css
 * @scope (.card) to (.tooltip > *)
 * ```
 */
declare const tooltip: string

export { tooltip, }


/**
 * ```css
 * @scope (#app, :global(.theme) .panel) to (:global .external)
 * ```
 */
declare const app: string

export { app, }


/**
 * ```css
 * @scope (#app, :global(.theme) .panel) to (:global .external)
 * ```
 */
declare const panel: string

export { panel, }


/**
 * ```css
 * @scope to (.limit)
 * ```
 */
declare const limit: string

export { limit, }


/**
 * ```css
 * @scope (.same) to (.same .inner)
 * ```
 */
declare const same: string

export { same, }


/**
 * ```css
 * @scope (.same) to (.same .inner)
 * ```
 */
declare const inner: string

export { inner, }


/**
 * ```css
 * .button {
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
 * ```css
 * @scope (.icon)
 * ```
 */
declare const icon: string

export { icon, }


/**
 * Inline.
 * ```css
 *   .inline {
 *     color: blue;
 *   }
 * ```
 */
declare const inline: string

export { inline, }


````

## Alias mappings

| Original  |     | Virtual   |      | Definition | References |
| --------- | --: | --------- | ---: | :--------: | :--------: |
| `card`    |  24 | `card`    |  105 |      ✓     |      ✓     |
| `tooltip` |  35 | `tooltip` |  200 |      ✓     |      ✓     |
| `app`     |  96 | `app`     |  315 |      ✓     |      ✓     |
| `panel`   | 118 | `panel`   |  426 |      ✓     |      ✓     |
| `limit`   | 200 | `limit`   |  497 |      ✓     |      ✓     |
| `same`    | 246 | `same`    |  582 |      ✓     |      ✓     |
| `inner`   | 263 | `inner`   |  666 |      ✓     |      ✓     |
| `button`  | 302 | `button`  |  817 |      ✓     |      ✓     |
| `icon`    | 322 | `icon`    |  885 |      ✓     |      ✓     |
| `inline`  | 410 | `inline`  |  986 |      ✓     |      ✓     |
| `card`    |  24 | `card`    | 1113 |      ✓     |      ✓     |
| `tooltip` |  35 | `tooltip` | 1232 |      ✓     |      ✓     |
| `app`     |  96 | `app`     | 1374 |      ✓     |      ✓     |
| `panel`   | 118 | `panel`   | 1508 |      ✓     |      ✓     |
| `limit`   | 200 | `limit`   | 1604 |      ✓     |      ✓     |
| `same`    | 246 | `same`    | 1714 |      ✓     |      ✓     |
| `inner`   | 263 | `inner`   | 1822 |      ✓     |      ✓     |
| `button`  | 302 | `button`  | 1998 |      ✓     |      ✓     |
| `icon`    | 322 | `icon`    | 2092 |      ✓     |      ✓     |
| `inline`  | 410 | `inline`  | 2217 |      ✓     |      ✓     |
