# @forge-ui/ore/stepper

Headless stepper. `oreStepper` owns the active step index (`[(activeStep)]`) and navigation
(`next`, `previous`, `goTo`, `canNavigateTo`). Project `oreStepperStep` elements (order = index); nest
an `oreStepperTrigger` (clickable header) and mark bodies with `oreStepperContent` (shown when active).
`oreStepperSeparator` draws a connector. Set `linear` to gate forward jumps to `next()`. Bring your
own styling — or use `@forge-ui/frg/stepper`.
