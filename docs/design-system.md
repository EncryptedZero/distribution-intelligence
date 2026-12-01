# Distribution Intelligence design system

Distribution Intelligence uses deep teal and muted sage with a neutral canvas. The light theme carries the original brand palette. The dark theme uses charcoal and teal surfaces, lighter accents, and chart colors selected for dark surfaces. The CSS module is the source of truth for both themes.

## Color tokens

| Token suffix (`--di-color-*`) | Light | Dark | Use |
| --- | --- | --- | --- |
| `primary` | `#274C50` | `#91C9CC` | Primary action and emphasis |
| `on-primary` | `#FFFFFF` | `#122426` | Text on a primary fill |
| `secondary` | `#709B81` | `#9CC4AC` | Decorative sage accent |
| `primary-dark` | `#1C383B` | `#B0DBDD` | Secondary brand accent |
| `accent-light` | `#E8F0EB` | `#263D36` | Tinted surfaces |
| `background` | `#F5F7F6` | `#141E20` | Workspace canvas |
| `surface` | `#FFFFFF` | `#1D2B2E` | Cards and forms |
| `text-primary` | `#283334` | `#EBF3F2` | Body text |
| `text-secondary` | `#526363` | `#B1C4C3` | Supporting text and chart labels |
| `border` | `#7A8986` | `#617774` | Control boundaries |
| `divider` | `#D5DDDA` | `#394D4F` | Decorative dividers |
| `hover` | `#1C383B` | `#B0DBDD` | Hover outline or emphasis |
| `active` | `#142B2D` | `#CCEAEC` | Pressed outline or emphasis |
| `selected` | `#DFEDE6` | `#304940` | Selected background |
| `focus` | `#176B71` | `#9FE4E7` | Keyboard focus indicator |
| `success` | `#256845` | `#88D5A8` | Success text and icon |
| `warning` | `#78531B` | `#F0CA85` | Warning text and icon |
| `error` | `#A12836` | `#FFADB6` | Error text and icon |
| `info` | `#245B89` | `#A9D4FF` | Information text and icon |
| `gold` | `#C3A471` | `#E4BF82` | Decorative gold accent |
| `chart-1` | `#274C50` | `#91C9CC` | Chart series 1 |
| `chart-2` | `#48745A` | `#A0D2AD` | Chart series 2 |
| `chart-3` | `#84632E` | `#E4BF82` | Chart series 3 |
| `chart-4` | `#685691` | `#C9B5FA` | Chart series 4 |

`--di-color-text` remains an alias for `--di-color-text-primary` within the workspace. `--di-shadow` changes with the theme and `--di-light-shadow` is its standalone fallback.

## Shared layout and type tokens

| Token | Default |
| --- | --- |
| `--di-font-family` | `inherit` |
| `--di-font-size-sm` | `0.875rem` |
| `--di-font-size-md` | `1rem` |
| `--di-font-size-lg` | `1.25rem` |
| `--di-font-weight-semibold` | `600` |
| `--di-line-height` | `1.5` |
| `--di-spacing-xs` | `0.25rem` |
| `--di-spacing-sm` | `0.5rem` |
| `--di-spacing-md` | `1rem` |
| `--di-spacing-lg` | `1.5rem` |
| `--di-spacing-xl` | `2rem` |
| `--di-radius-sm` | `0.25rem` |
| `--di-radius-md` | `0.5rem` |
| `--di-radius-lg` | `0.75rem` |
| `--di-radius-pill` | `999px` |
| `--di-transition-fast` | `150ms` |

The module changes `--di-transition-fast` to zero for reduced-motion preferences. Use body or secondary text for labels and add text or icons to status colors. Use the chart tokens for marks, and distinguish series with labels, shapes, or line patterns. Test text contrast at 4.5:1 for normal text and essential graphics or control boundaries at 3:1 against adjacent colors.

## Style a new component

Import the module into the component stylesheet. The workspace sets semantic colors on its themed wrapper. Nested LWCs inherit them through their hosts and shadow boundaries. A standalone component can use the imported private light defaults without declaring its own semantic colors on its host.

```css
@import 'c/distributionTheme';

.metric-card {
    background: var(--di-color-surface, var(--di-light-surface));
    color: var(--di-color-text-primary, var(--di-light-text-primary));
    padding: var(--di-spacing-md);
    border-radius: var(--di-radius-md);
    box-shadow: var(--di-shadow, var(--di-light-shadow));
}
```

Place themed content inside the workspace section or pass it through the workspace's default slot when composing LWCs. Independently placed App Builder components use the light fallback unless they own a theme boundary. For canvas charts, read the computed tokens from a component-owned element and redraw when the workspace theme changes. SVG rendered by the component can consume CSS variables directly.

## Theme ownership and persistence

`distributionWorkspace` owns the selection and renders `data-theme` on its wrapper. `themeToggle` receives the selection through its public `theme` property and dispatches `themechange` with `detail.theme` set to `light` or `dark`. The event is handled directly by the parent. The toggle uses native buttons for Tab, Enter, and Space interaction and exposes each choice through `aria-pressed`.

The workspace saves only the selected string under `distribution-intelligence.theme` in browser local storage. A new workspace restores it on mount within the same Lightning origin and LWS namespace. Missing or invalid values resolve to light. If storage is blocked, the mounted workspace can still switch themes. Independently mounted workspaces read the same preference on mount. If simultaneous instances ever need live synchronization, use a common owning component or publish the selection through Lightning Message Service. This implementation uses a single owner per mounted workspace.

## Salesforce validation

The custom theme applies within the workspace. Native Salesforce chrome and sibling App Builder regions retain the org's theme. Use public SLDS hooks only where supported by the active theme. SLDS 2 does not support the SLDS 1 `--slds-c-*` component hooks.

Run `npm ci` and `npm test` for the toggle and persistence tests. In Lightning App Builder, place **Distribution Workspace** on a Home or App page. Preview both themes and check the canvas, surface, text, selected state, and keyboard focus. Activate the page to verify navigation and reload persistence in Lightning Experience. Check reduced motion in the browser and test independently placed future components against their standalone fallback.
