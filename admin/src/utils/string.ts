import { marked } from 'marked';
import DOMPurify from 'isomorphic-dompurify';
import { DOMPURIFY_ALLOWLIST } from '../constants';

interface RenderTextSafelyProps {
  value: string;
  options?: {
    noTags?: boolean;
    noAttrs?: boolean;
  };
}

export function renderTextSafely(props: RenderTextSafelyProps) {
  const markdown = marked.parse(props.value, { async: false });
  return DOMPurify.sanitize(markdown, {
    ALLOWED_TAGS: props.options?.noTags ? [] : DOMPURIFY_ALLOWLIST.TAGS,
    ALLOWED_ATTR: props.options?.noAttrs ? [] : DOMPURIFY_ALLOWLIST.ATTRS,
  });
}
