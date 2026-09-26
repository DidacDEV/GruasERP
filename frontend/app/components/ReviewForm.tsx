'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaStar } from 'react-icons/fa';
import { getClientApiUrl } from '../lib/api';
import { company } from '../lib/company';
import { pagePaths, type Locale } from '../lib/i18n';

// Deben coincidir con Field(max_length=...) en backend/app/schemas.py (ReviewCreate).
const AUTHOR_NAME_MAX_LENGTH = 120;
const COMMENT_MAX_LENGTH = 500;

const es = {
  thanks: "¡Gracias por tu reseña! Se publicará en cuanto la revisemos.",
  nameLabel: "Tu nombre",
  namePlaceholder: "Nombre y apellido",
  rating: "Valoración",
  ratingGroup: "Valoración de 1 a 5 estrellas",
  star: "estrella",
  stars: "estrellas",
  commentLabel: "Tu experiencia",
  commentPlaceholder: "Cuéntanos cómo fue el servicio",
  sending: "Enviando...",
  send: "Enviar reseña",
  privacyBefore: `Tu nombre y tu comentario se publicarán en esta web si los aprobamos. Responsable: ${company.legal.fiscalName} (${company.name}). Legitimación: tu consentimiento al enviarla; puedes retirarlo cuando quieras pidiéndonos que la borremos. Más información en la`,
  privacyLink: "política de privacidad",
  errorNetwork: "No se ha podido conectar. Comprueba tu conexión a internet e inténtalo de nuevo.",
  errorServer: "No se pudo enviar la reseña. Inténtalo de nuevo en unos minutos.",
  errorRateLimit:
    "Se han enviado demasiadas reseñas seguidas desde esta conexión. Espera un poco antes de volver a intentarlo.",
};

const texts: Record<Locale, typeof es> = {
  es,
  ca: {
    thanks: "Gràcies per la teva ressenya! Es publicarà tan bon punt la revisem.",
    nameLabel: "El teu nom",
    namePlaceholder: "Nom i cognom",
    rating: "Valoració",
    ratingGroup: "Valoració d'1 a 5 estrelles",
    star: "estrella",
    stars: "estrelles",
    commentLabel: "La teva experiència",
    commentPlaceholder: "Explica'ns com va anar el servei",
    sending: "S'està enviant...",
    send: "Envia la ressenya",
    privacyBefore: `El teu nom i el teu comentari es publicaran en aquest web si els aprovem. Responsable: ${company.legal.fiscalName} (${company.name}). Legitimació: el teu consentiment en enviar-la; el pots retirar quan vulguis demanant-nos que l'esborrem. Més informació a la`,
    privacyLink: "política de privacitat",
    errorNetwork: "No s'ha pogut connectar. Comprova la connexió a internet i torna-ho a provar.",
    errorServer: "No s'ha pogut enviar la ressenya. Torna-ho a provar d'aquí a uns minuts.",
    errorRateLimit:
      "S'han enviat massa ressenyes seguides des d'aquesta connexió. Espera una mica abans de tornar-ho a provar.",
  },
};

export default function ReviewForm({ locale }: { locale: Locale }) {
  const t = texts[locale];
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
        {t.thanks}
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
          {t.nameLabel}
        </label>
        <input
          type="text"
          id="authorName"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          required
          maxLength={AUTHOR_NAME_MAX_LENGTH}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          placeholder={t.namePlaceholder}
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.rating}</span>
        <div className="flex gap-1" role="radiogroup" aria-label={t.ratingGroup}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} ${star > 1 ? t.stars : t.star}`}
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
          {t.commentLabel}
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          rows={3}
          maxLength={COMMENT_MAX_LENGTH}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 dark:focus:ring-red-400"
          placeholder={t.commentPlaceholder}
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
        {isSubmitting ? t.sending : t.send}
      </button>

      {/* Información básica de protección de datos (RGPD, art. 13), igual que en ContactForm.tsx:
          aquí la base legal es el consentimiento, porque la reseña se publica con el nombre. */}
      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
        {t.privacyBefore}{' '}
        <Link href={pagePaths.privacy[locale]} className="underline hover:text-red-600 dark:hover:text-red-400">
          {t.privacyLink}
        </Link>
        .
      </p>

      {submitStatus === 'error-network' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          {t.errorNetwork}
        </div>
      )}

      {submitStatus === 'error-server' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          {t.errorServer}
        </div>
      )}

      {submitStatus === 'error-rate-limit' && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md p-3 text-sm text-red-800 dark:text-red-300">
          {t.errorRateLimit}
        </div>
      )}
    </form>
  );
}
