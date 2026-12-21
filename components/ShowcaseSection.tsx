"use client";

import { useEffect, useRef, useState } from "react";
import { ProductPresentation } from "@/components/ProductPresentation";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  hairProducts,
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

// Destaque capilar no padrão de página de produto: selos, chips de
// benefício, diferenciais e perguntas frequentes. Textos originais Veluna.
function HairFeature() {
  const shampoo = hairProducts[0];
  return (
    <div className="hair-feature">
      <div className="hair-feature-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shampoo.image} alt={`${shampoo.brand} ${shampoo.name}`} />
        <span className="product-badge">Em breve</span>
      </div>
      <div className="hair-feature-copy">
        <div className="hair-seals">
          <span>Coreano original</span>
          <span>Uso diário</span>
          <span>Frasco grande</span>
          <span>Para a família</span>
        </div>
        <span className="product-brand">Cabelos · {shampoo.brand}</span>
        <h3>
          Shampoo CER-100 de colágeno <small>{shampoo.size}</small>
        </h3>
        <div className="price-row">
          <strong>{money.format(shampoo.referencePrice)}</strong>
          <span className="showcase-price-note">preço previsto</span>
        </div>
        <p>
          O primeiro capilar da Veluna: shampoo coreano com colágeno e
          queratina na fórmula, limpeza com sensação refrescante e um
          frasco generoso para a rotina de todos os dias.
        </p>
        <h4>Indicado para quem busca</h4>
        <div className="hair-chips">
          <span>Limpeza sem ressecar</span>
          <span>Maciez no toque</span>
          <span>Brilho natural</span>
          <span>Fios mais alinhados</span>
          <span>Rotina simples</span>
        </div>
        <h4>O que esse produto oferece</h4>
        <ul className="hair-points">
          <li>Colágeno e queratina hidrolisados na fórmula</li>
          <li>Sensação refrescante durante a lavagem</li>
          <li>500 ml para render por semanas de uso</li>
          <li>Combina com a essência e o óleo da mesma linha</li>
        </ul>
        <a
          className="add-button showcase-cta hair-cta"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
        >
          Avise-me no lançamento
        </a>
        <div className="hair-faq">
          <details>
            <summary>Para quem é esse shampoo?</summary>
            <p>
              Para quem quer uma lavagem diária com cuidado extra com os
              fios, em especial cabelos que pedem maciez e alinhamento.
              Como todo cosmético, o resultado varia de pessoa para pessoa.
            </p>
          </details>
          <details>
            <summary>Como usa?</summary>
            <p>
              Aplique no cabelo molhado, massageie o couro cabeludo e o
              comprimento com calma e enxágue bem com água morna. Depois,
              se quiser, finalize com a essência ou o óleo da linha.
            </p>
          </details>
          <details>
            <summary>Quando chega na Veluna?</summary>
            <p>
              Estamos preparando a loja com calma e ele faz parte da
              primeira leva capilar. Entre para a lista de espera no
              Instagram {INSTAGRAM_HANDLE} e seja avisada no lançamento.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}

// Vitrine "em breve" com abas por categoria, sem botão de comprar.
export function ShowcaseSection() {
  const [tab, setTab] = useState<"skincare" | "cabelos">("skincare");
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
    if (window.location.hash === "#cabelos") setTab("cabelos");
  }, []);
  return (
    <section className="catalog showcase" id="vitrine">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Chegando em breve</span>
          <h2>Os primeiros coreanos da Veluna</h2>
        </div>
        <p>
          Estamos preparando a loja com calma. Estes são os produtos que vão
          abrir a vitrine. Ainda não estão à venda. Entre para a lista de
          espera no Instagram e seja avisada no lançamento.
        </p>
      </div>

      <div className="category-cards" role="tablist" aria-label="Categorias da vitrine">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "skincare"}
          className={tab === "skincare" ? "category-card active" : "category-card"}
          onClick={() => setTab("skincare")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produtos/beauty-of-joseon-glow-serum.svg" alt="" />
          <strong>Skincare coreano</strong>
          <span>10 produtos em breve</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "cabelos"}
          className={tab === "cabelos" ? "category-card active" : "category-card"}
          onClick={() => setTab("cabelos")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/produtos/elizavecca-cer100-shampoo.svg" alt="" />
          <strong>Cabelos</strong>
          <span>Shampoo e cuidados em breve</span>
        </button>
      </div>

      {tab === "skincare" ? (
        <ProductGrid products={showcaseProducts} onOpen={openProduct} />
      ) : (
        <>
          <HairFeature />
          <ProductGrid products={hairProducts} onOpen={openProduct} />
        </>
      )}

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
