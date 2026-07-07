import { FrgBreadcrumb } from './lib/frg-breadcrumb';
import { FrgBreadcrumbEllipsis } from './lib/frg-breadcrumb-ellipsis';
import { FrgBreadcrumbItem } from './lib/frg-breadcrumb-item';
import { FrgBreadcrumbLink } from './lib/frg-breadcrumb-link';
import { FrgBreadcrumbList } from './lib/frg-breadcrumb-list';
import { FrgBreadcrumbPage } from './lib/frg-breadcrumb-page';
import { FrgBreadcrumbSeparator } from './lib/frg-breadcrumb-separator';

export * from './lib/frg-breadcrumb';
export * from './lib/frg-breadcrumb-ellipsis';
export * from './lib/frg-breadcrumb-item';
export * from './lib/frg-breadcrumb-link';
export * from './lib/frg-breadcrumb-list';
export * from './lib/frg-breadcrumb-page';
export * from './lib/frg-breadcrumb-separator';

export const FrgBreadcrumbImports = [
	FrgBreadcrumb,
	FrgBreadcrumbEllipsis,
	FrgBreadcrumbSeparator,
	FrgBreadcrumbItem,
	FrgBreadcrumbLink,
	FrgBreadcrumbPage,
	FrgBreadcrumbList,
] as const;
