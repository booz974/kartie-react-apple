import DOMPurify from 'dompurify';
import Modal from '@/components/ui/Modal';
import Media from '@/components/ui/Media';
import type { AlaUneContent } from '@/lib/types/contract';
import { formatEventDate } from '@/utils/dateFormatter';

/** À la une has its own IDs, independent of actualites and events. */
export default function AlaUneDetail({
  item,
  onClose,
}: {
  item: AlaUneContent;
  onClose: () => void;
}) {
  const isEvent = item.type === 'event';

  return (
    <Modal title={item.title || 'À la une'} onClose={onClose} size="wide">
      <article>
        {item.image_url ? (
          <Media
            src={item.image_url}
            category={isEvent ? 'event' : 'news'}
            ratio="16 / 9"
            rounded="var(--k-radius-lg)"
            loading="eager"
            className="mb-5"
          />
        ) : null}
        {isEvent ? (
          <dl className="k-card mb-5 space-y-3 p-4">
            {item.event_date ? (
              <div>
                <dt className="k-caption k-ink-tertiary">Date</dt>
                <dd className="k-callout">{formatEventDate(item.event_date)}</dd>
              </div>
            ) : null}
            {item.location ? (
              <div>
                <dt className="k-caption k-ink-tertiary">Lieu</dt>
                <dd className="k-callout">{item.location}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <div
          className="k-prose whitespace-pre-line"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item.content ?? '') }}
        />
      </article>
    </Modal>
  );
}
