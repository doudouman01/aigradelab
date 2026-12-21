'use client';

/**
 * Brevo FR lead capture component — displayed on French pages only.
 * Links to the existing Brevo form (SDP_FR_LEAD_MAGNET, list #6, double opt-in, J0/J2/J5 sequence).
 * No pop-up — inline box after article content.
 */
export default function BrevoCaptureFR() {
  return (
    <div
      className="brevo-capture-fr"
      style={{
        background: '#f0f4ff',
        border: '1px solid #c7d2fe',
        borderRadius: '10px',
        padding: '24px',
        marginTop: '32px',
        marginBottom: '24px',
        textAlign: 'center',
      }}
    >
      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#1e3a5f', margin: '0 0 8px' }}>
        Recevez nos meilleures ressources gratuitement
      </h3>
      <p style={{ fontSize: '0.95rem', color: '#475569', margin: '0 0 16px', lineHeight: 1.5 }}>
        Guides pratiques, comparatifs exclusifs et conseils d&apos;experts — directement dans votre boîte mail.
      </p>
      <a
        href="https://5d1b5799.sibforms.com/serve/MUIFALYO0hxf3b0JmTRfNyWGWgz-IWdHkx4TlNwyaQTPb-FdIil0Ilpq9fSf6YUdXvVSTKT0bXeUKOfOwmU4UyKzmDr9fIVrS-6uxO94_of62yGwIzblsGy_KZ89gF7WAelDM4dJUrISC-5u8K63NOxjmLvDo27booQsYRGdWLWLTeGI7XRZEsalFRRvBv_orxSgOa6XaiOIcGtWRg=="
        target="_blank"
        rel="noopener"
        style={{
          display: 'inline-block',
          padding: '10px 28px',
          background: '#2563eb',
          color: '#fff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.95rem',
        }}
      >
        S&apos;inscrire gratuitement →
      </a>
      <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: '12px 0 0', lineHeight: 1.4 }}>
        En vous inscrivant, vous acceptez de recevoir nos emails. Désinscription possible à tout moment.
      </p>
    </div>
  );
}
