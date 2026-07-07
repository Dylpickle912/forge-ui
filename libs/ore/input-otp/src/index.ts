import { OreInputOtp } from './lib/ore-input-otp';
import { OreInputOtpSlot } from './lib/ore-input-otp-slot';

export * from './lib/ore-input-otp';
export * from './lib/ore-input-otp-slot';

export const OreInputOtpImports = [OreInputOtp, OreInputOtpSlot] as const;
