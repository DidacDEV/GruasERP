'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import { getClientApiUrl } from '../lib/api';
import { company } from '../lib/company';

// Deben coincidir con Field(max_length=...) en backend/app/schemas.py (ReviewCreate).
const AUTHOR_NAME_MAX_LENGTH = 120;
const COMMENT_MAX_LENGTH = 500;

export default function ReviewForm() {
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  // Campo trampa antispam: invisible para una persona, pero los bots que rellenan formularios
  // automáticamente sí lo detectan y completan (ver backend/app/routers/reviews.py). Se llama
  // "hp_check" y no "website" a propósito — ver el mismo comentario en ContactForm.tsx.
  const [hpCheck, setHpCheck] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error-network' | 'error-server' | 'error-rate-limit' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    let response: Response;
    try {
      response = await fetch(`${getClientApiUrl()}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author_name: authorName, rating, comment, hp_check: hpCheck }),
      });
    } catch {
      // Igual que en ContactForm.tsx: fetch solo lanza cuando la petición ni siquiera llegó al
      // servidor, no cuando el servidor responde con un error (docs/pre_launch_audit.md, punto 🟢 #7).
      setSubmitStatus('error-network');
      setIsSubmitting(false);
      return;
    }

    if (!response.ok) {
      // 429: mismo límite antispam que ContactForm.tsx (ver backend/app/routers/reviews.py).
      setSubmitStatus(response.status === 429 ? 'error-rate-limit' : 'error-server');
      setIsSubmitting(false);
      return;
    }

    setSubmitStatus('success');
    setAuthorName('');
    setRating(0);
    setComment('');
    setIsSubmitting(false);
  };

  if (submitStatus === 'success') {
    return (
      <div className="max-w-xl mx-auto text-center bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg p-6 text-green-800 dark:text-green-300">
        ¡Gracias por tu reseña! Se publicará en cuanto la revisemos.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
      {/* Campo trampa antispam: oculto de la vista y del tabulador, un humano nunca lo rellena. */}
      <input
        type="text"
        name="hp_check"
        value={hpCheck}
        onChange={(e) => setHpCheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] w-px h-px overflow-hidden"
      />

      <div>
        <label htmlFor="authorName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tu nombre
        </label>
        <input
          type="text"
          id="authorName"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          required
          maxLength={AUTHOR_NAME_MAX_LENGTH}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          placeholder="Nombre y apellido"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Valoración</span>
        <div className="flex gap-1" role="radiogroup" aria-label="Valoración de 1 a 5 estrellas">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} estrella${star > 1 ? 's' : ''}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1"
            >
              <FaStar
                className={`h-6 w-6 ${
                  star <= (hoverRating || rating) ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tu experiencia
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows={3}
          maxLength={COMMENT_MAX_LENGTH}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          placeholder="Cuéntanos cómo fue el servicio"
        />
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500 text-right">
          {comment.length}/{COMMENT_MAX_LENGTH}
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || rating === 0}
        className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Enviando...' : 'Enviar reseña'}
      </button>

      {/* Información básica de protección de datos (RGPD, art. 13), igual que en ContactForm.tsx:
          aquí la base legal es el consentimiento, porque la reseña se publica con el nombre. */}
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
        Tu nombre y tu comentario se publicarán en esta web si los aprobamos. Responsable:{' '}
        {company.legal.fiscalName} ({company.name}). Legitimación: tu consentimiento al enviarla; puedes
        retirarlo cuando quieras pidiéndonos que la borremos. Más información en la{' '}
        <Link href="/politica-de-privacidad" className="underline hover:text-red-600 dark:hover:text-red-400">
          política de privacidad
        </Link>
        .
      </p>

      {submitStatus === 'error-network' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          No se ha podido conectar. Comprueba tu conexión a internet e inténtalo de nuevo.
        </div>
      )}

      {submitStatus === 'error-server' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          No se pudo enviar la reseña. Inténtalo de nuevo en unos minutos.
        </div>
      )}

      {submitStatus === 'error-rate-limit' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          Se han enviado demasiadas reseñas seguidas desde esta conexión. Espera un poco antes de
          volver a intentarlo.
        </div>
      )}
    </form>
  );
}
