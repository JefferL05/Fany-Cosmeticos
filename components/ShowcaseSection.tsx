"use client";

import { useEffect, useRef, useState } from "react";
import { ProductPresentation } from "@/components/ProductPresentation";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  showcaseBrands,
  showcaseProducts,
  type ShowcaseProduct,
} from "@/lib/vitrine";

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function ProductGrid({ products, onOpen }: { products: ShowcaseProduct[]; onOpen: (product: ShowcaseProduct) => void }) {
  return (
    <div className="product-grid showcase-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <button
            type="button"
            className={`product-visual ${product.color} showcase-visual showcase-open`}
            data-open-id={product.id}
            onClick={() => onOpen(product)}
            aria-label={`Ver apresentação de ${product.brand} ${product.name}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="showcase-photo"
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              loading="lazy"
            />
            <span className="product-badge">Em breve</span>
            <span className="showcase-open-hint">Ver apresentação</span>
          </button>
          <div className="product-copy">
            <span className="product-brand">{product.brand}</span>
            <h3 className="showcase-title">
              <button type="button" className="showcase-title-button" onClick={() => onOpen(product)}>
                {product.name} <small>· {product.size}</small>
              </button>
            </h3>
            <p className="showcase-tagline">{product.tagline}</p>
            <p className="showcase-description">{product.description}</p>
            <div className="price-row">
              <strong>{money.format(product.referencePrice)}</strong>
              <span className="showcase-price-note">preço previsto</span>
            </div>
            <span className="payment-copy">
              Ainda não está à venda. Preço de referência, sujeito a
              confirmação no lançamento.
            </span>
            <a
              className="add-button showcase-cta"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Avise-me no lançamento
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

// Vitrine "em breve" com abas por categoria, sem botão de comprar.
export function ShowcaseSection() {
  const [tab, setTab] = useState<string>("Anua");
  const [selected, setSelected] = useState<ShowcaseProduct | null>(null);
  const lastTrigger = useRef<string | null>(null);
  function openProduct(product: ShowcaseProduct) {
    lastTrigger.current = product.id;
    setSelected(product);
  }
  function closeProduct() {
    setSelected(null);
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>(`[data-open-id="${lastTrigger.current}"]`)
        ?.focus({ preventScroll: true });
    });
  }
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const brand = showcaseBrands.find(
      (b) => b.toLowerCase().replace(/[^a-z]/g, "") === hash,
    );
    if (brand) setTab(brand);
  }, []);
  const brandImages: Record<string, string> = {
    Anua: "/produtos/anua-heartleaf-77-toner.svg",
    "Dr. Althea": "/produtos/dr-althea-345-relief-cream.svg",
    Medicube: "/produtos/medicube-collagen-night-mask.svg",
  };
  return (
    <section className="catalog showcase" id="vitrine">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Chegando em breve</span>
          <h2>Três marcas coreanas, escolhidas com calma</h2>
        </div>
        <p>
          A Veluna trabalha só com Anua, Dr. Althea e Medicube, marcas
          coreanas originais que a gente escolheu a dedo. Ainda não estão à
          venda. Entre para a lista de espera no Instagram e seja avisada
          no lançamento.
        </p>
      </div>

      <div className="category-cards" role="tablist" aria-label="Marcas da vitrine">
        {showcaseBrands.map((brand) => (
          <button
            key={brand}
            type="button"
            role="tab"
            aria-selected={tab === brand}
            className={tab === brand ? "category-card active" : "category-card"}
            onClick={() => setTab(brand)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brandImages[brand]} alt="" />
            <strong>{brand}</strong>
            <span>
              {showcaseProducts.filter((p) => p.brand === brand).length}{" "}
              produtos em breve
            </span>
          </button>
        ))}
      </div>

      <ProductGrid
        products={showcaseProducts.filter((p) => p.brand === tab)}
        onOpen={openProduct}
      />

      {selected && (
        <ProductPresentation product={selected} onClose={closeProduct} />
      )}

      <p className="showcase-note">
        Lista de espera e bastidores no Instagram{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
          {INSTAGRAM_HANDLE}
        </a>
        .
      </p>
    </section>
  );
}
