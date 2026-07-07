import { Directive } from '@angular/core';
import { OreComboboxValueTemplate } from '@forge-ui/ore/combobox';

@Directive({ selector: '[frgComboboxValueTemplate]', hostDirectives: [OreComboboxValueTemplate] })
export class FrgComboboxValueTemplate {}
