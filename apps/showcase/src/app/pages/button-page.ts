import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

@Component({
	selector: 'app-button-page',
	imports: [DOCS_IMPORTS, FrgButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page title="Button" lead="Variant × color, applied with the frgBtn directive.">
			<docs-section heading="Variants">
				<docs-example caption="variant: flat · outline · ghost · link" [code]="variantsCode">
					<button frgBtn variant="flat">Flat</button>
					<button frgBtn variant="outline">Outline</button>
					<button frgBtn variant="ghost">Ghost</button>
					<button frgBtn variant="link">Link</button>
				</docs-example>
			</docs-section>

			<docs-section heading="Colors">
				<docs-example caption="color: primary · success · danger · info · warning">
					<button frgBtn color="primary">Primary</button>
					<button frgBtn color="success">Success</button>
					<button frgBtn color="danger">Danger</button>
					<button frgBtn color="info">Info</button>
					<button frgBtn color="warning">Warning</button>
				</docs-example>
				<docs-example caption="outline × colors">
					<button frgBtn variant="outline" color="primary">Primary</button>
					<button frgBtn variant="outline" color="success">Success</button>
					<button frgBtn variant="outline" color="danger">Danger</button>
					<button frgBtn variant="outline" color="info">Info</button>
					<button frgBtn variant="outline" color="warning">Warning</button>
				</docs-example>
			</docs-section>

			<docs-section heading="Sizes">
				<docs-example caption="size: xs · sm · default · lg">
					<button frgBtn size="xs">Extra small</button>
					<button frgBtn size="sm">Small</button>
					<button frgBtn size="default">Default</button>
					<button frgBtn size="lg">Large</button>
				</docs-example>
			</docs-section>

			<docs-section heading="API">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class ButtonPage {
	protected readonly variantsCode = `<button frgBtn variant="flat" color="primary">Flat</button>
<button frgBtn variant="outline" color="danger">Outline</button>
<a frgBtn variant="link" color="info" href="#">Link</a>`;

	protected readonly api: ApiRow[] = [
		{ name: 'variant', type: `'flat' | 'outline' | 'ghost' | 'link'`, default: `'flat'`, description: 'Shape of the button.' },
		{
			name: 'color',
			type: `'primary' | 'success' | 'danger' | 'info' | 'warning'`,
			default: `'primary'`,
			description: 'Semantic color, painted from theme tokens.',
		},
		{
			name: 'size',
			type: `'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'`,
			default: `'default'`,
			description: 'Height / padding (icon-* for square icon buttons).',
		},
	];
}
