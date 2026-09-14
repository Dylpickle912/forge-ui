# @forge-ui/ore/confirmation

A confirmation service built on `@forge-ui/ore/dialog`. `OreConfirmationService.confirm(config)`
returns an `Observable<true>` that emits `true` only when the user confirms and completes silently
otherwise — so you can `.subscribe(() => doThing())` and it runs on confirm only.

Configure the dialog body component once via `provideOreConfirmationDefaults({ component })`, or use
the styled default from `@forge-ui/frg/confirmation` (`provideFrgConfirmation()`).
