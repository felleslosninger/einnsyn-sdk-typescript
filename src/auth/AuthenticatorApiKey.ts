import { AuthenticationError } from '../common/error/EInnsynError';
import type { EInnsynOptions } from '../EInnsynOptions';
import { Authenticator } from './Authenticator';

// The base Authenticator adds the API-KEY header
export class AuthenticatorApiKey extends Authenticator {
  constructor(eInnsynOptions: EInnsynOptions) {
    super(eInnsynOptions);

    if (!eInnsynOptions.apiKey) {
      throw new AuthenticationError('Missing apiKey');
    }
  }
}
