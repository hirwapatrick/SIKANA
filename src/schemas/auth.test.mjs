import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  verificationSchema,
} from './auth.ts';

const checks = [
  [
    'accepts valid login credentials',
    loginSchema.safeParse({
      email: 'person@example.com',
      password: 'securepass',
    }).success,
    true,
  ],
  [
    'rejects invalid login credentials',
    loginSchema.safeParse({ email: 'bad-email', password: 'short' }).success,
    false,
  ],
  [
    'accepts matching registration passwords',
    registerSchema.safeParse({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'securepass',
      confirmPassword: 'securepass',
    }).success,
    true,
  ],
  [
    'rejects mismatched registration passwords',
    registerSchema.safeParse({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'securepass',
      confirmPassword: 'different',
    }).success,
    false,
  ],
  [
    'rejects malformed recovery email addresses',
    forgotPasswordSchema.safeParse({ email: 'not-an-email' }).success,
    false,
  ],
  [
    'rejects mismatched reset passwords',
    resetPasswordSchema.safeParse({
      password: 'securepass',
      confirmPassword: 'different',
    }).success,
    false,
  ],
  [
    'accepts a six-digit verification code',
    verificationSchema.safeParse({ code: '123456' }).success,
    true,
  ],
  [
    'rejects non-numeric verification codes',
    verificationSchema.safeParse({ code: '12ab56' }).success,
    false,
  ],
];

for (const [description, actual, expected] of checks) {
  if (actual !== expected) {
    throw new Error(`Failed: ${description}`);
  }
}

console.log(`Passed ${checks.length} authentication schema checks.`);
