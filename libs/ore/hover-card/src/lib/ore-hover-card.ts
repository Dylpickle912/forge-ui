import { type AfterContentInit, contentChild, Directive } from '@angular/core';
import { OreHoverCardContent, OreHoverCardContentService, OreHoverCardTrigger } from './ore-hover-card-content.service';

@Directive({
	selector: '[oreHoverCard],ore-hover-card',
	providers: [OreHoverCardContentService],
})
export class OreHoverCard implements AfterContentInit {
	private readonly _trigger = contentChild(OreHoverCardTrigger);
	private readonly _content = contentChild(OreHoverCardContent);

	public ngAfterContentInit() {
		if (!this._trigger() || !this._content()) return;
		this._trigger()?.mutableOreHoverCardTriggerFor().set(this._content());
	}
}
