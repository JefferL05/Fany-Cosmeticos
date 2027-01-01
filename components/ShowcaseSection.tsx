"use client";

import { useEffect, useRef, useState } from "react";
import { ProductPresentation } from "@/components/ProductPresentation";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  catalogGroups,
  productGroup,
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
            {product.referencePrice === null ? (
              <>
                <div className="price-row">
                  <strong>Preço a confirmar no lançamento</strong>
                </div>
                <span className="payment-copy">
                  Ainda não está à venda. Entre para a lista de espera e
                  seja avisada quando o preço for confirmado.
                </span>
              </>
            ) : (
              <>
                <div className="price-row">
                  <strong>{money.format(product.referencePrice)}</strong>
                  <span className="showcase-price-note">preço previsto</span>
                </div>
                <span className="payment-copy">
                  Ainda não está à venda. Preço de referência, sujeito a
                  confirmação no lançamento.
                </span>
              </>
            )}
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
  const [groupFilter, setGroupFilter] = useState<string>("Todos");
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
    if (hash === "cabelos") setTab("Cabelos");
    const brand = showcaseBrands.find(
      (b) => b.toLowerCase().replace(/[^a-z]/g, "") === hash,
    );
    if (brand) setTab(brand);
  }, []);
  const brandImages: Record<string, string> = {
    Anua: "/produtos/anua-heartleaf-77-toner.svg",
    "Dr. Althea": "/produtos/dr-althea-345-relief-cream.svg",
    Medicube: "/produtos/medicube-collagen-night-mask.svg",
    Cabelos: "/produtos/medicube-rosemary-pdrn-shampoo.svg",
  };
  const tabs = [...showcaseBrands, "Cabelos"];
  const tabProducts =
    tab === "Cabelos"
      ? showcaseProducts.filter((p) => p.category === "cabelos")
      : showcaseProducts.filter((p) => p.brand === tab && !p.category);
  const visibleGroups = catalogGroups.filter(
    (group) =>
      tabProducts.some((p) => productGroup(p) === group) &&
      (groupFilter === "Todos" || groupFilter === group),
  );
  const filterGroups = catalogGroups.filter((group) =>
    tabProducts.some((p) => productGroup(p) === group),
  );
  const shampoo = showcaseProducts.find(
    (p) => p.id === "medicube-rosemary-pdrn-shampoo",
  );
  return (
    <section className="catalog showcase" id="vitrine">
      <span id="cabelos" />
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

      <div className="category-cards" role="tablist" aria-label="Marcas e categorias da vitrine">
        {tabs.map((brand) => (
          <button
            key={brand}
            type="button"
            role="tab"
            aria-selected={tab === brand}
            className={tab === brand ? "category-card active" : "category-card"}
            onClick={() => { setTab(brand); setGroupFilter("Todos"); }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brandImages[brand]} alt="" />
            <strong>{brand}</strong>
            <span>
              {brand === "Cabelos"
                ? showcaseProducts.filter((p) => p.category === "cabelos").length
                : showcaseProducts.filter((p) => p.brand === brand && !p.category).length}{" "}
              produtos em breve
            </span>
          </button>
        ))}
      </div>

      {tab === "Cabelos" && shampoo && (
        <div className="hair-feature">
          <button
            type="button"
            className="hair-feature-photo showcase-open"
            data-open-id={shampoo.id}
            onClick={() => openProduct(shampoo)}
            aria-label={`Ver apresentação de ${shampoo.brand} ${shampoo.name}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shampoo.image} alt={`${shampoo.brand} ${shampoo.name}`} />
            <span className="product-badge">Em breve</span>
            <span className="showcase-open-hint">Ver apresentação</span>
          </button>
          <div className="hair-feature-copy">
            <div className="hair-seals">
              <span>Coreano original</span>
              <span>Medicube</span>
              <span>Uso diário</span>
              <span>Frasco grande</span>
            </div>
            <span className="eyebrow">Cabelos · Medicube</span>
            <h3>
              Shampoo Rosemary PDRN <small>· 400 ml</small>
            </h3>
            <p>
              O destaque da linha capilar da Medicube: limpeza diária com
              sensação refrescante de alecrim e frasco grande para render
              na rotina da família. Preço a confirmar no lançamento,
              ainda não está à venda.
            </p>
            <h4>Indicado para quem busca</h4>
            <div className="hair-chips">
              <span>Sensação refrescante</span>
              <span>Cuidado diário</span>
              <span>Couro cabeludo limpo</span>
              <span>Brilho e maciez</span>
              <span>Frasco que rende</span>
            </div>
            <h4>O que esse produto oferece</h4>
            <ul className="hair-points">
              <li>Alecrim e PDRN na fórmula, a assinatura da linha</li>
              <li>400 ml para uso diário sem pressa de acabar</li>
              <li>Combina com condicionador, máscara e óleo da mesma linha</li>
            </ul>
            <div className="hair-faq">
              <details>
                <summary>Para quem é a linha Rosemary PDRN?</summary>
                <p>
                  Para quem quer uma rotina capilar completa e simples:
                  shampoo, condicionador, sérum para o couro cabeludo,
                  máscara semanal e óleo finalizador, tudo da Medicube.
                </p>
              </details>
              <details>
                <summary>Como usa o shampoo?</summary>
                <p>
                  Molhe bem os cabelos, massageie o couro cabeludo com
                  calma, deixe a espuma agir por instantes e enxágue.
                  Depois siga com o condicionador da linha.
                </p>
              </details>
              <details>
                <summary>Quando chega na Veluna?</summary>
                <p>
                  A linha capilar faz parte da primeira leva da loja.
                  Entre para a lista de espera no Instagram{" "}
                  {INSTAGRAM_HANDLE} e seja avisada no lançamento.
                </p>
              </details>
            </div>
            <a
              className="add-button showcase-cta hair-cta"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
            >
              Avise-me no lançamento
            </a>
          </div>
        </div>
      )}

      <div className="catalog-filter" role="tablist" aria-label="Catálogos dentro da marca">
        {["Todos", ...filterGroups].map((group) => (
          <button
            key={group}
            type="button"
            role="tab"
            aria-selected={groupFilter === group}
            className={groupFilter === group ? "catalog-chip active" : "catalog-chip"}
            onClick={() => setGroupFilter(group)}
          >
            {group}
            <span>
              {group === "Todos"
                ? tabProducts.length
                : tabProducts.filter((p) => productGroup(p) === group).length}
            </span>
          </button>
        ))}
      </div>

      {visibleGroups.map((group) => (
        <section className="catalog-group" key={group} aria-label={`Catálogo ${group}`}>
          <div className="catalog-group-heading">
            <h3>{group}</h3>
            <span>
              {tabProducts.filter((p) => productGroup(p) === group).length} produtos
            </span>
          </div>
          <ProductGrid
            products={tabProducts.filter((p) => productGroup(p) === group)}
            onOpen={openProduct}
          />
        </section>
      ))}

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
