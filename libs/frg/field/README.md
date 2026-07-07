# @forge-ui/frg/field

Secondary entry point of `@forge-ui/frg`. It can be used by importing from `@forge-ui/frg/field`.

## Accessibility helpers

The field package now exposes helpers to automatically wire `aria-describedby` from `frg-field-description` and `frg-field-error` instances. The `OreField` directive provides the `OreFieldA11yService`, `frg-field-description`/`frg-field-error` register unique IDs, and the `oreFieldControlDescribedBy` directive merges those IDs onto focusable controls. To support a new Helm control:

1. Render the control inside an `frgField` container.
2. Apply `oreFieldControlDescribedBy` on the focusable native element (or host directive for standalone input-like directives).
3. Let the description and error elements remain siblings inside the field; their IDs are generated automatically if you don't provide one.
4. If you need to expose a custom `aria-describedby`, the directive will merge it with the field-generated IDs.
