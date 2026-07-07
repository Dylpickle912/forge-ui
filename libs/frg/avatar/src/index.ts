import { FrgAvatar } from './lib/frg-avatar';
import { FrgAvatarBadge } from './lib/frg-avatar-badge';
import { FrgAvatarFallback } from './lib/frg-avatar-fallback';
import { FrgAvatarGroup } from './lib/frg-avatar-group';
import { FrgAvatarGroupCount } from './lib/frg-avatar-group-count';
import { FrgAvatarImage } from './lib/frg-avatar-image';

export * from './lib/frg-avatar';
export * from './lib/frg-avatar-badge';
export * from './lib/frg-avatar-fallback';
export * from './lib/frg-avatar-group';
export * from './lib/frg-avatar-group-count';
export * from './lib/frg-avatar-image';

export const FrgAvatarImports = [
	FrgAvatar,
	FrgAvatarBadge,
	FrgAvatarFallback,
	FrgAvatarGroup,
	FrgAvatarGroupCount,
	FrgAvatarImage,
] as const;
