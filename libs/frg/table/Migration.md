# Migration from Forge Table

We decided to migrate from Forge Brain to Tanstack table.
The Forge Table was built when Tanstack Table was not available. While the Forge Table Brain tried to mimic the style of Tanstack Table, it still lacks features of Tanstack Table.
Addtionially shadcn ui, which also uses tanstack table under the hood, also uses Tanstack under the hood. So we decided to migrate to Tanstack Table.

This gives the user more Features and more similarity to shadcn ui.

## Simple Tables without Brain part

Replace `<frg-table>` or `<ore-table frg>` with `<table frgTable>` and and check the corresponding closing tags.
Replace `<frg-trow>` with `<tr frgTr>` and and check the corresponding closing tags.
Replace `<frg-th>` with `<th frgTh>` and and check the corresponding closing tags.
Replace `<frg-td>` with `<td frgTd>` and and check the corresponding closing tags.

## Brain to Tanstack Table

The forge approach was to define the Columns in the template, whereas the Tanstack approach is to define the Columns in the code, via `ColumnDef` and `createAngularTable`.
The easiest way to migrate is to search for the `ore-column-def` and create a corresponding `ColumnDef`.

```
<ore-column-def name="status" class="w-32 sm:w-40">
	<frg-th truncate *oreHeaderDef>Status</frg-th>
	<frg-td truncate *oreCellDef="let element">
		{{ element.status }}
	</frg-td>
</ore-column-def>
```

```
{
	accessorKey: 'status',
	id: 'status',
	header: () => 'Status',
}
```

After that you can replace the oreTable with the example from the data-table or from the tanstack documentation.
For additional features, you can check the documentation for Tanstack Table.
