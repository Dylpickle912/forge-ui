import { FrgInputGroup } from './lib/frg-input-group';
import { FrgInputGroupAddon } from './lib/frg-input-group-addon';
import { FrgInputGroupButton } from './lib/frg-input-group-button';
import { FrgInputGroupInput } from './lib/frg-input-group-input';
import { FrgInputGroupText } from './lib/frg-input-group-text';
import { FrgInputGroupTextarea } from './lib/frg-input-group-textarea';

export * from './lib/frg-input-group';
export * from './lib/frg-input-group-addon';
export * from './lib/frg-input-group-button';
export * from './lib/frg-input-group-input';
export * from './lib/frg-input-group-text';
export * from './lib/frg-input-group-textarea';

export const FrgInputGroupImports = [
	FrgInputGroup,
	FrgInputGroupAddon,
	FrgInputGroupButton,
	FrgInputGroupInput,
	FrgInputGroupText,
	FrgInputGroupTextarea,
] as const;
