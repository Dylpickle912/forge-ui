# @forge-ui/ore/theme

Runtime theming for Forge UI. A `ThemeService` applies design tokens (the `ForgeThemeTokens` schema)
as CSS custom properties on the document root and toggles the `.dark` class, so registered themes and
the shipped `@forge-ui/theme.css` stylesheet are interchangeable.

```ts
import { ApplicationConfig } from '@angular/core';
import { provideForgeThemes, type ForgeTheme } from '@forge-ui/ore/theme';

const ocean: ForgeTheme = {
  name: 'ocean',
  light: { /* ...ForgeThemeTokens... */ },
  dark: { /* ...ForgeThemeTokens... */ },
};

export const appConfig: ApplicationConfig = {
  providers: [provideForgeThemes({ themes: [ocean], activeTheme: 'ocean' })],
};
```

```ts
import { ThemeService } from '@forge-ui/ore/theme';

const theme = inject(ThemeService);
theme.registerTheme(customTheme); // add a theme at runtime
theme.setTheme('ocean');          // activate by name
theme.toggle();                   // flip light <-> dark
```

The `default` theme (`DEFAULT_FORGE_THEME`) is always registered and mirrors `@forge-ui/theme.css`.
