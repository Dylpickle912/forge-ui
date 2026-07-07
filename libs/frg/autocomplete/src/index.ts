import { FrgAutocomplete } from './lib/frg-autocomplete';
import { FrgAutocompleteContent } from './lib/frg-autocomplete-content';
import { FrgAutocompleteEmpty } from './lib/frg-autocomplete-empty';
import { FrgAutocompleteGroup } from './lib/frg-autocomplete-group';
import { FrgAutocompleteInput } from './lib/frg-autocomplete-input';
import { FrgAutocompleteItem } from './lib/frg-autocomplete-item';
import { FrgAutocompleteLabel } from './lib/frg-autocomplete-label';
import { FrgAutocompleteList } from './lib/frg-autocomplete-list';
import { FrgAutocompletePortal } from './lib/frg-autocomplete-portal';
import { FrgAutocompleteSearch } from './lib/frg-autocomplete-search';
import { FrgAutocompleteSeparator } from './lib/frg-autocomplete-separator';
import { FrgAutocompleteStatus } from './lib/frg-autocomplete-status';

export * from './lib/frg-autocomplete';
export * from './lib/frg-autocomplete-content';
export * from './lib/frg-autocomplete-empty';
export * from './lib/frg-autocomplete-group';
export * from './lib/frg-autocomplete-input';
export * from './lib/frg-autocomplete-item';
export * from './lib/frg-autocomplete-label';
export * from './lib/frg-autocomplete-list';
export * from './lib/frg-autocomplete-portal';
export * from './lib/frg-autocomplete-search';
export * from './lib/frg-autocomplete-separator';
export * from './lib/frg-autocomplete-status';

export const FrgAutocompleteImports = [
	FrgAutocomplete,
	FrgAutocompleteContent,
	FrgAutocompleteEmpty,
	FrgAutocompleteGroup,
	FrgAutocompleteInput,
	FrgAutocompleteItem,
	FrgAutocompleteLabel,
	FrgAutocompleteList,
	FrgAutocompletePortal,
	FrgAutocompleteSearch,
	FrgAutocompleteSeparator,
	FrgAutocompleteStatus,
] as const;
