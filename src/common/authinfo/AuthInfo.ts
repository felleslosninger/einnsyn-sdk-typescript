// Auto-generated from our API specification
// https://github.com/felleslosninger/einnsyn-api-spec

export interface AuthInfo {
  readonly entity: 'AuthInfo';
  readonly authType: 'Ansattporten' | 'ApiKey' | 'Bruker';
  /**
   * What the request is authenticated as. `ApiKey` means an API key that acts as neither an Enhet nor a Bruker, like a key with `public` access. `id` is then the id of the key.
   */
  readonly type: 'Bruker' | 'Enhet' | 'ApiKey';
  readonly id: string;
  readonly orgnummer?: string;
  readonly email?: string;
}
