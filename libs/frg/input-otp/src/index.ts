import { FrgInputOtp } from './lib/frg-input-otp';
import { FrgInputOtpFakeCaret } from './lib/frg-input-otp-fake-caret';
import { FrgInputOtpGroup } from './lib/frg-input-otp-group';
import { FrgInputOtpSeparator } from './lib/frg-input-otp-separator';
import { FrgInputOtpSlot } from './lib/frg-input-otp-slot';

export * from './lib/frg-input-otp';
export * from './lib/frg-input-otp-fake-caret';
export * from './lib/frg-input-otp-group';
export * from './lib/frg-input-otp-separator';
export * from './lib/frg-input-otp-slot';

export const FrgInputOtpImports = [
	FrgInputOtp,
	FrgInputOtpGroup,
	FrgInputOtpSeparator,
	FrgInputOtpSlot,
	FrgInputOtpFakeCaret,
] as const;
