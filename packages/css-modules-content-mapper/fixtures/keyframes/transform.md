## Text

````ts
declare const styles: {
/**
 * Fade an element in.
 * ```css
 * @keyframes fade-in {
 *   from {
 *     opacity: 0;
 *   }
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
readonly "fade-in": string

/**
 * ```css
 * .spin {
 *   animation: spin 1s linear infinite;
 * }
 * ```
 * ```css
 * @keyframes spin {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
readonly spin: string

/**
 * ```css
 * @keyframes :local(local) {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
readonly local: string

/**
 * ```css
 * @-webkit-keyframes prefixed {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
readonly prefixed: string

/**
 * ```css
 *   @keyframes nested {
 *     to {
 *       opacity: 1;
 *     }
 *   }
 * ```
 */
readonly nested: string

/**
 * ```css
 * .after {
 *   color: #ff0000;
 * }
 * ```
 */
readonly after: string
}

export default styles

/**
 * Fade an element in.
 * ```css
 * @keyframes fade-in {
 *   from {
 *     opacity: 0;
 *   }
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
declare const $0: string

export { $0 as "fade-in", }


/**
 * ```css
 * .spin {
 *   animation: spin 1s linear infinite;
 * }
 * ```
 * ```css
 * @keyframes spin {
 *   to {
 *     rotate: 1turn;
 *   }
 * }
 * ```
 */
declare const spin: string

export { spin, }


/**
 * ```css
 * @keyframes :local(local) {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
declare const local: string

export { local, }


/**
 * ```css
 * @-webkit-keyframes prefixed {
 *   to {
 *     opacity: 1;
 *   }
 * }
 * ```
 */
declare const prefixed: string

export { prefixed, }


/**
 * ```css
 *   @keyframes nested {
 *     to {
 *       opacity: 1;
 *     }
 *   }
 * ```
 */
declare const nested: string

export { nested, }


/**
 * ```css
 * .after {
 *   color: #ff0000;
 * }
 * ```
 */
declare const after: string

export { after, }


````

## Alias mappings

| Original   |     | Virtual     |      | Definition | References |
| ---------- | --: | ----------- | ---: | :--------: | :--------: |
| `fade-in`  |  38 | `"fade-in"` |  184 |      ✓     |      ✓     |
| `spin`     | 108 | `spin`      |  376 |      ✓     |      ✓     |
| `local`    | 225 | `local`     |  495 |      ✓     |      ✓     |
| `prefixed` | 342 | `prefixed`  |  618 |      ✓     |      ✓     |
| `nested`   | 445 | `nested`    |  744 |      ✓     |      ✓     |
| `after`    | 547 | `after`     |  832 |      ✓     |      ✓     |
| `fade-in`  |  38 | `$0`        | 1037 |      ✓     |      ✓     |
| `spin`     | 108 | `spin`      | 1257 |      ✓     |      ✓     |
| `local`    | 225 | `local`     | 1400 |      ✓     |      ✓     |
| `prefixed` | 342 | `prefixed`  | 1548 |      ✓     |      ✓     |
| `nested`   | 445 | `nested`    | 1702 |      ✓     |      ✓     |
| `after`    | 547 | `after`     | 1816 |      ✓     |      ✓     |
