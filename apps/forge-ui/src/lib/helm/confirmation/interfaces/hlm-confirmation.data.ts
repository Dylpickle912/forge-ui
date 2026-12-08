export type HlmConfirmationStatus = 'success' | 'danger' | 'warning' | 'info';

export interface HlmConfirmationData {
	title: string;
	description?: string;
	status?: HlmConfirmationStatus;
}
