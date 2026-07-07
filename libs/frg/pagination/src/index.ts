import { FrgNumberedPagination } from './lib/frg-numbered-pagination';
import { FrgNumberedPaginationQueryParams } from './lib/frg-numbered-pagination-query-params';
import { FrgPagination } from './lib/frg-pagination';
import { FrgPaginationContent } from './lib/frg-pagination-content';
import { FrgPaginationEllipsis } from './lib/frg-pagination-ellipsis';
import { FrgPaginationItem } from './lib/frg-pagination-item';
import { FrgPaginationLink } from './lib/frg-pagination-link';
import { FrgPaginationNext } from './lib/frg-pagination-next';
import { FrgPaginationPrevious } from './lib/frg-pagination-previous';

export * from './lib/frg-numbered-pagination';
export * from './lib/frg-numbered-pagination-query-params';
export * from './lib/frg-pagination';
export * from './lib/frg-pagination-content';
export * from './lib/frg-pagination-ellipsis';
export * from './lib/frg-pagination-item';
export * from './lib/frg-pagination-link';
export * from './lib/frg-pagination-next';
export * from './lib/frg-pagination-previous';

export const FrgPaginationImports = [
	FrgPagination,
	FrgPaginationContent,
	FrgPaginationItem,
	FrgPaginationLink,
	FrgPaginationPrevious,
	FrgPaginationNext,
	FrgPaginationEllipsis,
	FrgNumberedPagination,
	FrgNumberedPaginationQueryParams,
] as const;
