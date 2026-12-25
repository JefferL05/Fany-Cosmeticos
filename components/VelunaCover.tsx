import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/vitrine";

// Capa da vitrine: lua e veludo, rosa suave com toque dourado.
// Fotos reais dos produtos que já estão no projeto, sem promessa de venda.
export function VelunaCover() {
  return (
    <section className="veluna-cover" aria-label="Veluna, beleza coreana original chegando em breve">
      <span className="cover-star star-a" aria-hidden="true">✦</span>
      <span className="cover-star star-b" aria-hidden="true">✦</span>
      <span className="cover-star star-c" aria-hidden="true">✦</span>
      <svg className="cover-moon" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M68 8a42 42 0 1 0 24 62A34 34 0 0 1 68 8Z" fill="currentColor" />
      </svg>

      <div className="cover-copy">
        <span className="cover-eyebrow">Beleza coreana original</span>
        <h1 className="cover-phrase">Cuidar de você, de verdade, em cada detalhe.</h1>
        <p className="cover-sub">
          Uma curadoria calma dos coreanos mais amados, escolhidos um a um
          para a sua rotina. A loja ainda está nascendo. Entre para a lista
          de espera e saiba primeiro quando abrir.
        </p>
      </div>

      <div className="cover-photos" aria-hidden="true">
        <figure className="cover-photo photo-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produtos/anua-heartleaf-77-toner.svg" alt="" />
        </figure>
        <figure className="cover-photo photo-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produtos/dr-althea-345-relief-cream.svg" alt="" />
        </figure>
        <figure className="cover-photo photo-right">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produtos/medicube-collagen-night-mask.svg" alt="" />
        </figure>
      </div>

      <div className="cover-bottom">
        <div className="cover-actions">
          <a className="cover-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Lista de espera no Instagram
          </a>
          <a className="cover-link" href="#vitrine">Ver os produtos em breve</a>
        </div>
        <span className="cover-handle">{INSTAGRAM_HANDLE}</span>
      </div>
    </section>
  );
}
