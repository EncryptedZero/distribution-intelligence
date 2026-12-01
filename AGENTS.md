# Distribution Intelligence project guidance

## Lightning Web Component styling

- Import `c/distributionTheme` and use semantic `--di-*` tokens for styling. Keep palette values and shared measurements in the module.
- Apply the theme on a workspace-owned `.di-theme` element. Child components inherit the semantic colors. Use the documented fallback syntax for components that also run on their own.
- Use Lightning base components and public SLDS hooks compatible with the active org theme. Style custom markup within its owning LWC.
- Preserve visible keyboard focus. Pair color with text, shape, or markers for status, selection, and chart series. Respect reduced motion.
- Read [the design system](docs/design-system.md) before adding or changing themed components. Validate theme behavior in Lightning Experience as well as in Jest.
