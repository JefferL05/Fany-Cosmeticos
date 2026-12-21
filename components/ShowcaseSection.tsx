import { INSTAGRAM_HANDLE, INSTAGRAM_URL, showcaseProducts } from "@/lib/vitrine";

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

// Vitrine "em breve": apresenta marcas/produtos que serão comercializados,
// sem botão de comprar/finalizar.
export function ShowcaseSection() {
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

      <div className="product-grid showcase-grid">
        {showcaseProducts.map((product) => (
          <article className="product-card" key={product.id}>
            <div className={`product-visual ${product.color} showcase-visual`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="showcase-photo"
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                loading="lazy"
              />
              <span className="product-badge">Em breve</span>
            </div>
            <div className="product-copy">
              <span className="product-brand">{product.brand}</span>
              <h3 className="showcase-title">
                {product.name} <small>· {product.size}</small>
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
