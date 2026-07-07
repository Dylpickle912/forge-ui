import { Directive } from '@angular/core';
import { OreComboboxValues } from '@forge-ui/ore/combobox';

@Directive({ selector: '[frgComboboxValues]', hostDirectives: [OreComboboxValues] })
export class FrgComboboxValues {}
