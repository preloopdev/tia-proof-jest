import { ValidationOptions } from '../ValidationOptions';
import { buildMessage, ValidateBy } from '../common/ValidateBy';

export const IS_BASE64_URL = 'isBase64Url';

/**
 * Checks if a string is base64url encoded (the URL-safe alphabet, `-` and
 * `_` instead of `+` and `/`, padding optional).
 * If given value is not a string, then it returns false.
 */
export function isBase64Url(value: unknown): boolean {
  return typeof value === 'string' && value.length % 4 !== 1 && /^[A-Za-z0-9_-]*={0,2}$/.test(value);
}

/**
 * Checks if a string is base64url encoded (the URL-safe alphabet, `-` and
 * `_` instead of `+` and `/`, padding optional).
 * If given value is not a string, then it returns false.
 */
export function IsBase64Url(validationOptions?: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: IS_BASE64_URL,
      validator: {
        validate: (value, args): boolean => isBase64Url(value),
        defaultMessage: buildMessage(eachPrefix => eachPrefix + '$property must be base64url encoded', validationOptions),
      },
    },
    validationOptions
  );
}
