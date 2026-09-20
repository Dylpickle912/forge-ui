import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsCode } from '../../shared/docs';

const INSTALL = `bun add @forge-ui
# peers: tailwindcss v4, tailwind-merge, clsx,
#        class-variance-authority, @angular/cdk`;

const STYLES = `/* styles.css */
@import 'tailwindcss';
@import '@forge-ui/styles.css';`;

/** The two steps to a working install: the package plus its peers, then the stylesheet. */
@Component({
	selector: 'app-overview-install-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsCode],
	host: { class: 'flex flex-col gap-3' },
	template: `
		<docs-code [code]="install" />
		<docs-code [code]="styles" />
	`,
})
export class OverviewInstallExample {
	protected readonly install = INSTALL;
	protected readonly styles = STYLES;
}
