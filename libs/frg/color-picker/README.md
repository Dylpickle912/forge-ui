# @forge-ui/frg/color-picker

Styled full-HSV colour picker built on `@forge-ui/ore/color-picker` + `@forge-ui/ore/popover`.

```html
<frg-color-picker [(value)]="color">
  <frg-color-picker-trigger />
  <ng-template frgColorPickerPortal>
    <frg-color-picker-panel />
  </ng-template>
</frg-color-picker>
```

`value` is a hex string (`#rrggbb`, or `#rrggbbaa` when alpha < 1). Works with reactive forms /
`ngModel`. Set `[showAlpha]="false"` on the panel to hide the alpha slider.
