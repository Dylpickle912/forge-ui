# @forge-ui/ore/color-picker

Headless full-HSV colour picker. `oreColorPicker` owns the colour (HSVA) and exposes a hex `value`
model + `ControlValueAccessor`. Compose the primitives inside it: `oreColorPickerArea`
(saturation/brightness), `oreColorPickerHue`, `oreColorPickerAlpha`, `oreColorPickerInput` (hex),
and `oreColorPickerTrigger` (opens the panel via an `orePopover`). Bring your own styling — or use
`@forge-ui/frg/color-picker`.
