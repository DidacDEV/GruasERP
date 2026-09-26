'use client';

import ErrorView from '../views/ErrorView';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorView locale="es" error={error} reset={reset} />;
}
