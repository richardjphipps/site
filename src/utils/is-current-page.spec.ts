import { assert, describe, it } from 'vitest';
import { isCurrentPage } from './is-current-page';

describe('is-current-page', () => {
  it('returns true if url begins with href', () => {
    assert.ok(isCurrentPage(new URL('https://example.com/page-1'), '/page-1'));
  });

  it('returns true if href has trailing slash', () => {
    assert.ok(isCurrentPage(new URL('https://example.com/page-1'), '/page-1/'));
  });
  it('returns true if url has sub path', () => {
    assert.ok(
      isCurrentPage(new URL('https://example.com/page-1/sub-path'), '/page-1/'),
    );
  });
});
