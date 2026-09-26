'use client';

import ErrorView from '../views/ErrorView';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorView locale="ca" error={error} reset={reset} />;
}
