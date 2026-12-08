import { inject, Injectable } from '@angular/core';
import { HlmDialogService } from '../../dialog';
import { HlmConfirmationDialogComponent } from '../components/hlm-confirmation-dialog';
import { HlmConfirmationData } from '../interfaces/hlm-confirmation.data';
import { filter, map, Observable } from 'rxjs';

@Injectable({
	providedIn: 'root',
})
export class HlmConfirmationService {
	private readonly hlmDialogService = inject(HlmDialogService);

	public getConfirmation(data: HlmConfirmationData): Observable<true> {
		return this.openDialog(data).afterClosed().pipe(
			filter(Boolean),
		);
	}

	public getResult(data: HlmConfirmationData): Observable<boolean> {
		return this.openDialog(data).afterClosed().pipe(
			map(result => Boolean(result)),
		);
	}

	private openDialog(data: HlmConfirmationData) {
		return this.hlmDialogService.open<HlmConfirmationDialogComponent, HlmConfirmationData, boolean>(HlmConfirmationDialogComponent, {
			panelClass: 'w-[450px]',
			data
		});
	}
}
