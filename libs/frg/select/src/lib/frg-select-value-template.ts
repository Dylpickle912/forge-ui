import { Directive } from '@angular/core';
import { OreSelectValueTemplate } from '@forge-ui/ore/select';

@Directive({ selector: '[frgSelectValueTemplate]', hostDirectives: [OreSelectValueTemplate] })
export class FrgSelectValueTemplate {}
