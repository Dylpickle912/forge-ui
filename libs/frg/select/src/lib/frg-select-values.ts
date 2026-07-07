import { Directive } from '@angular/core';
import { OreSelectValues } from '@forge-ui/ore/select';

@Directive({ selector: '[frgSelectValues]', hostDirectives: [OreSelectValues] })
export class FrgSelectValues {}
