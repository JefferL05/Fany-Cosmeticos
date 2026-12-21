"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  presentations,
  type ShowcaseProduct,
} from "@/lib/vitrine";

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

// Apresentação completa do produto: slides por scroll com snap, indicadores
// e setas, no clima Veluna. Sem botão de compra, só lista de espera.
export function ProductPresentation({
  product,
  onClose,
}: {
  product: ShowcaseProduct;
  onClose: () => void;
}) {
  const data = presentations[product.id];
  const trackRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [slide, setSlide] = useState(0);
  const totalSlides = 4;

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.max(0, Math.min(totalSlides - 1, index));
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    setSlide(next);
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") goTo(slide + 1);
      if (event.key === "ArrowLeft") goTo(slide - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, goTo, slide]);

  if (!data) return null;

  return (
    <div
      className="presentation-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Apresentação de ${product.brand} ${product.name}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="presentation-panel">
        <button
          ref={closeRef}
          type="button"
          className="presentation-close"
          onClick={onClose}
          aria-label="Fechar apresentação e voltar para a vitrine"
        >
          ×
        </button>

        <div className="presentation-carousel">
          <div
            className="presentation-track"
            ref={trackRef}
            onScroll={(event) => {
              const el = event.currentTarget;
              setSlide(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            <section className="presentation-slide slide-cover" aria-label="Slide 1 de 4: o produto">
              <span className="presentation-moon" aria-hidden="true" />
              <span className="product-badge">Em breve</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.image} alt={`${product.brand} ${product.name}`} />
              <div className="slide-cover-copy">
                <span className="product-brand">{product.brand}</span>
                <h3>
                  {product.name} <small>· {product.size}</small>
                </h3>
                <p>{product.tagline}</p>
              </div>
            </section>

            <section className="presentation-slide" aria-label="Slide 2 de 4: benefícios">
              <span className="eyebrow">Para quem é</span>
              <h3>Feito para a sua rotina</h3>
              <p className="slide-text">{data.audience}</p>
              <div className="hair-chips">
                {data.benefits.map((benefit) => (
                  <span key={benefit}>{benefit}</span>
                ))}
              </div>
              <div className="hair-seals slide-seals">
                {data.seals.map((seal) => (
                  <span key={seal}>{seal}</span>
                ))}
              </div>
            </section>

            <section className="presentation-slide" aria-label="Slide 3 de 4: como usar">
              <span className="eyebrow">{data.routineTitle}</span>
              <h3>Passo a passo, sem complicar</h3>
              <ol className="slide-steps">
                {data.routine.map((step, index) => (
                  <li key={step}>
                    <span>{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <section className="presentation-slide" aria-label="Slide 4 de 4: detalhes">
              <span className="eyebrow">Detalhes</span>
              <h3>O que esse produto oferece</h3>
              <ul className="hair-points">
                {data.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
                <li>Coreano original, escolhido com calma pela Veluna</li>
              </ul>
              {product.referencePrice === null ? (
                <>
                  <div className="price-row slide-price">
                    <strong>Preço a confirmar no lançamento</strong>
                  </div>
                  <p className="slide-text">
                    Ainda não está à venda. Entre para a lista de espera e
                    seja avisada quando o preço for confirmado.
                  </p>
                </>
              ) : (
                <>
                  <div className="price-row slide-price">
                    <strong>{money.format(product.referencePrice)}</strong>
                    <span className="showcase-price-note">preço previsto</span>
                  </div>
                  <p className="slide-text">
                    Ainda não está à venda. Preço de referência, sujeito a
                    confirmação no lançamento.
                  </p>
                </>
              )}
            </section>
          </div>

          <button
            type="button"
            className="presentation-arrow prev"
            onClick={() => goTo(slide - 1)}
            disabled={slide === 0}
            aria-label="Slide anterior"
          >
            ‹
          </button>
          <button
            type="button"
            className="presentation-arrow next"
            onClick={() => goTo(slide + 1)}
            disabled={slide === totalSlides - 1}
            aria-label="Próximo slide"
          >
            ›
          </button>
          <div className="presentation-dots" role="tablist" aria-label="Slides da apresentação">
            {Array.from({ length: totalSlides }, (_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={slide === index}
                aria-label={`Ir para o slide ${index + 1}`}
                className={slide === index ? "active" : ""}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <span className="presentation-hint">
            {slide === 0 ? "Deslize para conhecer →" : `${slide + 1} de ${totalSlides}`}
          </span>
        </div>

        <div className="presentation-body">
          <p className="slide-text">{product.description}</p>
          <a
            className="add-button showcase-cta"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
          >
            Avise-me no lançamento
          </a>
          <p className="presentation-note">
            Lista de espera no Instagram {INSTAGRAM_HANDLE}, sem compromisso.
          </p>
          <div className="hair-faq">
            {data.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <button type="button" className="presentation-back" onClick={onClose}>
            ← Voltar para a vitrine
          </button>
        </div>
      </div>
    </div>
  );
}
