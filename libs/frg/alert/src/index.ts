import { FrgAlert } from './lib/frg-alert';
import { FrgAlertAction } from './lib/frg-alert-action';
import { FrgAlertDescription } from './lib/frg-alert-description';
import { FrgAlertTitle } from './lib/frg-alert-title';

export * from './lib/frg-alert';
export * from './lib/frg-alert-action';
export * from './lib/frg-alert-description';
export * from './lib/frg-alert-title';

export const FrgAlertImports = [FrgAlert, FrgAlertAction, FrgAlertDescription, FrgAlertTitle] as const;
