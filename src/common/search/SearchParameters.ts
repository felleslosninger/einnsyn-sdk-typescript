// Auto-generated from our API specification
// https://github.com/felleslosninger/einnsyn-api-spec

import type { FilterParameters } from '../queryparameters/FilterParameters';

/**
 * Search parameters
 */
export interface SearchParameters extends FilterParameters {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
  /**
   * A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 25.
   */
  limit?: number;
  /**
   * The sort order of the result set. The default is ascending.
   */
  sortOrder?: 'asc' | 'desc';
  /**
   * Starts the page immediately after the cursor.
   *
   * Use the two cursor values from the `next` link. The first is the result's
   * value for the field selected by `sortBy`. The second is the result's unique ID.
   *
   * You can also pass a single result ID or slug. If it does not identify a
   * result that matches the search, the API returns `400 Bad Request`.
   */
  startingAfter?: Array<string>;
  /**
   * Ends the page immediately before the cursor.
   *
   * Use the two cursor values from the `previous` link. The first is the result's
   * value for the field selected by `sortBy`. The second is the result's unique ID.
   *
   * You can also pass a single result ID or slug. If it does not identify a
   * result that matches the search, the API returns `400 Bad Request`.
   */
  endingBefore?: Array<string>;
  /**
   * The field to sort results by. The default is "score".
   */
  sortBy?:
    | 'administrativEnhetNavn'
    | 'dokumentetsDato'
    | 'entity'
    | 'fulltekst'
    | 'id'
    | 'journaldato'
    | 'journalpostnummer'
    | 'journalposttype'
    | 'korrespondansepartNavn'
    | 'moetedato'
    | 'oppdatertDato'
    | 'publisertDato'
    | 'standardDato'
    | 'sakssekvensnummer'
    | 'score'
    | 'tittel';
}
