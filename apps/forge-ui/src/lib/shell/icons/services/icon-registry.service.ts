import { inject, Injectable, isDevMode } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

export type IconSet = IconSetLiteralConfiguration | IconSetClassConfiguration;

interface IconSetLiteralConfiguration {
	type: 'Literal',
	svgLiteralMap: Map<string, string>;
}

interface IconSetClassConfiguration {
	type: 'Font',
	className: string;
}

type IconResult = SvgLiteralIconResult | FontIconResult;

export interface IconLiteral {
	name: string;
	svg: string;
}

export interface SvgLiteralIconResult {
	type: 'Literal';
	iconName: string;
	svgContent: string;
}

export interface FontIconResult {
	type: 'Font';
	className: string;
	iconName: string;
}

@Injectable({
	providedIn: 'root'
})
export class IconRegistryService {
	private readonly domSanitizer = inject(DomSanitizer);

	private _iconSetMap = new Map<string, IconSet>();
	private _defaultIconSet: string | undefined = undefined;

	public static disableLogging = true;

	private log(message: string): void {
		if (isDevMode() && !IconRegistryService.disableLogging) {
			console.warn(message);
		}
	}

	public registerIconSet(name: string, set: IconSet): void {
		if (this._iconSetMap.has(name)) {
			this.log(`${name} is already registered.`);
			return;
		}
		this._iconSetMap.set(name, set);
	}

	public unregisterIconSet(name: string): void {
		this._iconSetMap.delete(name);
	}

	public addIconSvgLiteralToIconSet(libraryName: string, iconName: string, svgContent: string): void {
		const library = this._iconSetMap.get(libraryName);
		if (!library) {
			this.log(`${libraryName} does not exist.`);
			return;
		}
		if (library.type !== 'Literal') {
			this.log('You cannot add a literal svg icon to a Font Set.');
			return;
		}
		library.svgLiteralMap.set(libraryName, svgContent);
	}

	public unregisterIconFromLibrary(libraryName: string, iconName: string): void {
		const library = this._iconSetMap.get(libraryName);
		if (!library) {
			this.log(`${libraryName} does not exist.`);
			return;
		}
		if (library.type !== 'Literal') return;
		library.svgLiteralMap.delete(iconName);
	}

	public getIcon(iconName: string, libraryName?: string): IconResult | undefined {
		if (!libraryName) libraryName = this.defaultIconSet;
		if (!libraryName) {
			this.log('No libraries registered.');
			return;
		}
		const library = this._iconSetMap.get(libraryName);
		if (!library) {
			this.log(`${libraryName} does not exist.`);
			return;
		}
		switch (library.type) {
			case 'Font':
				return this.getFontIcon(iconName, library);
			case 'Literal':
				return this.getSvgLiteralIcon(iconName, library);
		}
	}

	public setDefaultIconSet(set: string): void {
		this._defaultIconSet = set;
	}

	private get defaultIconSet(): string | undefined {
		return this._defaultIconSet ?? Array.from(this._iconSetMap.keys())[0];
	}

	private getSvgLiteralIcon(iconName: string, library: IconSetLiteralConfiguration): SvgLiteralIconResult {
		const svgContent = this.domSanitizer.bypassSecurityTrustHtml(library.svgLiteralMap.get(iconName) ?? '') as string;
		return {
			type: 'Literal',
			iconName,
			svgContent,
		};
	}

	private getFontIcon(iconName: string, library: IconSetClassConfiguration): FontIconResult {
		return {
			type: 'Font',
			iconName,
			className: library.className,
		};
	}
}
