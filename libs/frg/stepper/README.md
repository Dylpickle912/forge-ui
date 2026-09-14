# @forge-ui/frg/stepper

Styled stepper built on `@forge-ui/ore/stepper`.

```html
<frg-stepper [(activeStep)]="step" [linear]="true">
  <frg-stepper-step>
    <frg-stepper-trigger>Details</frg-stepper-trigger>
    <frg-stepper-separator />
  </frg-stepper-step>
  <frg-stepper-step>
    <frg-stepper-trigger>Payment</frg-stepper-trigger>
  </frg-stepper-step>
</frg-stepper>

<div frgStepperContent>…step 0 body…</div>
```

The trigger shows a numbered indicator that becomes a check when the step is complete. Use
`orientation="vertical"` for a vertical layout.
