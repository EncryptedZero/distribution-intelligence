# Distribution Intelligence

Distribution Intelligence is a Salesforce portfolio project for investment distribution and relationship management. The planned Lightning app brings together relationship analytics, investment strategy discovery, and a guided client engagement workflow.

The project is in its foundation phase. Demo records and financial figures will be synthetic.

See the [project plan](PROJECT_PLAN.md) for scope, architecture, and MVP acceptance criteria.

Development uses AI assistance for implementation and documentation. The project owner reviews and validates the results.

## Brand colors

Import the shared theme at the top of any Lightning Web Component stylesheet that uses it. The fallback values also support components placed independently in Lightning App Builder.

```css
@import 'c/distributionTheme';

.workspace {
    background-color: var(--di-color-background, var(--di-light-background));
    color: var(--di-color-text-primary, var(--di-light-text-primary));
}
```

| Token | Use |
| --- | --- |
| `--di-color-primary` | Navigation, headers, and primary actions |
| `--di-color-secondary` | Charts, decorative accents, and selected states |
| `--di-color-primary-dark` | Hover states and secondary navigation |
| `--di-color-accent-light` | Highlighted cards and backgrounds |
| `--di-color-background` | Application canvas |
| `--di-color-surface` | Cards and forms |
| `--di-color-text-primary` | Primary text |
| `--di-color-gold` | Optional chart series |

See the [design system](docs/design-system.md) for the full token reference, light and dark themes, component composition, and validation steps.
