import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';
import { DOMPURIFY_ALLOWLIST } from '../constants';

export function renderAsSafeOutput(output: string) {
  const markdown = marked.parse(output, { async: false });
  return DOMPurify.sanitize(markdown, {
    ALLOWED_TAGS: DOMPURIFY_ALLOWLIST.TAGS,
    ALLOWED_ATTR: DOMPURIFY_ALLOWLIST.ATTRS,
  });
}
