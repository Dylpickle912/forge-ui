import { type ExistingProvider, inject, InjectionToken, type Type } from '@angular/core';
import type { OreInputOtp } from './ore-input-otp';

export const OreInputOtpToken = new InjectionToken<OreInputOtp>('OreInputOtpToken');

export function injectOreInputOtp(): OreInputOtp {
	return inject(OreInputOtpToken) as OreInputOtp;
}

export function provideOreInputOtp(inputOtp: Type<OreInputOtp>): ExistingProvider {
	return { provide: OreInputOtpToken, useExisting: inputOtp };
}
