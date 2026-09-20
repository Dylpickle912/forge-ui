import { Directive } from '@angular/core';
import { CorDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';

/**
 * Marks the template that becomes the alert dialog's panel.
 *
 * Structural, and it has to be: the panel is rendered into the CDK overlay, which is where
 * `CorDialogRef` is provided. Content written directly inside `<hlm-alert-dialog>` stays in
 * the host tree, never reaches that injector, and fails on the first part that asks for the
 * ref — so the whole surface goes through here, exactly as Sheet and Popover do.
 */
@Directive({
	selector: '[corAlertDialogContent]',
	exportAs: 'corAlertDialogContent',
	providers: [provideExposesStateProviderExisting(() => CorAlertDialogContent)],
})
export class CorAlertDialogContent<T> extends CorDialogPanel<T> {}
