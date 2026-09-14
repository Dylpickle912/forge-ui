# @forge-ui/frg/confirmation

Styled confirmation dialog + wiring for `@forge-ui/ore/confirmation`.

```ts
// app.config.ts
providers: [provideFrgConfirmation({ confirmText: 'Yes', cancelText: 'No' })];
```

```ts
private readonly confirmation = inject(OreConfirmationService);

delete() {
  this.confirmation
    .confirm({ title: 'Delete file?', description: 'This cannot be undone.', confirmColor: 'danger' })
    .subscribe(() => this.reallyDelete()); // emits true only on confirm
}
```
