import { ChangeDetectionStrategy, Component, contentChild } from '@angular/core';
import { OreAvatarImage } from './image';

@Component({
	selector: 'ore-avatar',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		@if (_image()?.canShow()) {
			<ng-content select="[oreAvatarImage]" />
		} @else {
			<ng-content select="[oreAvatarFallback]" />
		}
	`,
})
export class OreAvatar {
	protected readonly _image = contentChild(OreAvatarImage);
}
