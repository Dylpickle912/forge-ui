export type HlmConfirmationDialogStatus = 'success' | 'danger' | 'warning' | 'info';

export interface HlmConfirmationDialogData {
	title: string;
	description?: string;
	status?: HlmConfirmationDialogStatus;
}
