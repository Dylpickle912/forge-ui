import { inject, Injectable } from '@angular/core';
import { HlmDialogService } from '@forge-ui';
import { HlmConfirmationDialogComponent } from '../components/hlm-confirmation-dialog';
import { HlmConfirmationDialogData } from '../interfaces/hlm-confirmation-dialog.data';
import { filter, map, Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class HlmConfirmationService {
	private readonly hlmDialogService = inject(HlmDialogService);

	public getConfirmation(data: HlmConfirmationDialogData): Observable<true> {
		return this.openDialog(data).afterClosed().pipe(
			filter(Boolean),
		);
	}

	public getResult(data: HlmConfirmationDialogData): Observable<boolean> {
		return this.openDialog(data).afterClosed().pipe(
			map(result => Boolean(result)),
		);
	}

	private openDialog(data: HlmConfirmationDialogData) {
		return this.hlmDialogService.open<HlmConfirmationDialogComponent, HlmConfirmationDialogData, boolean>(HlmConfirmationDialogComponent, {
			panelClass: 'w-[450px]',
			data
		});
	}
}
