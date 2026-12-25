"use client";

import { useEffect, useMemo, useState } from "react";
import { categories } from "@/lib/products";
import type { CartItem, Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { CartDrawer } from "./CartDrawer";
import { CheckoutModal } from "./CheckoutModal";
import { ProductModal } from "./ProductModal";
import { supabase } from "@/lib/supabase";
import { loadProducts } from "@/lib/catalog";
import { AccountPanel } from "./AccountPanel";
import { InventoryPanel } from "./InventoryPanel";
import { OrdersPanel } from "./OrdersPanel";
import { INSTAGRAM_URL, SHOWCASE_MODE } from "@/lib/vitrine";
import { ShowcaseSection } from "./ShowcaseSection";
import { VelunaCover } from "./VelunaCover";

export function Storefront() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [ready, setReady] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [authRevision, setAuthRevision] = useState(0);
  const [signedIn, setSignedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  async function refreshCatalog() {
    setLoading(true); setCatalogError("");
    try { setProducts(await loadProducts()); }
    catch { setCatalogError("Não foi possível carregar os produtos. Tente novamente."); }
    finally { setLoading(false); }
  }
  useEffect(() => { void refreshCatalog(); }, []);
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session)); setIsAdmin(false); setAuthRevision(value => value + 1);
      if (_event === "PASSWORD_RECOVERY") { setRecovery(true); setAccountOpen(true); }
    });
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    let active = true;
    if (signedIn) supabase.from("store_admins").select("user_id").then(({ data }) => { if (active) setIsAdmin(Boolean(data?.length)); });
    return () => { active = false; };
  }, [signedIn, authRevision]);
  const [category, setCategory] = useState<Category>("Todos");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      // Read the legacy key once so existing customers keep their saved cart.
      const saved = JSON.parse(window.localStorage.getItem("veluna-cart-v2") ?? window.localStorage.getItem("fany-cart-v2") ?? window.localStorage.getItem("fanny-cart-v2") ?? "[]");
      if (Array.isArray(saved)) setCart(saved.filter(i => i && typeof i.id === "string" && Number.isInteger(i.quantity) && i.quantity > 0).flatMap(i => {
        const product = products.find(p => p.id === i.id);
        return product && product.stock > product.reserved ? [{ product, quantity: Math.min(i.quantity, product.stock - product.reserved) }] : [];
      }));
    } catch { /* An invalid saved cart must not prevent opening the store. */ }
    if (!loading && !catalogError) setReady(true);
  }, [products, loading, catalogError]);
  useEffect(() => {
    if (ready) {
      window.localStorage.setItem("veluna-cart-v2", JSON.stringify(cart.map(i => ({ id: i.product.id, quantity: i.quantity }))));
      window.localStorage.removeItem("fany-cart-v2");
      window.localStorage.removeItem("fanny-cart-v2");
    }
  }, [cart, ready]);

  const filtered = useMemo(() => products.filter(p => {
    const matchesCategory = category === "Todos" || p.category === category;
    const haystack = `${p.name} ${p.brand} ${p.concern} ${p.skinTypes.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [category, query, products]);

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  function notify(message: string) {
    setToast(message); window.setTimeout(() => setToast(""), 2400);
  }

  function add(product: Product) {
    if (SHOWCASE_MODE) return; // vitrine: vendas ainda não abertas
    if (product.stock <= product.reserved) { notify("Produto indisponível no momento"); return; }
    setCart(current => {
      const existing = current.find(item => item.product.id === product.id);
      if (existing) return current.map(item => item.product.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock - product.reserved) } : item);
      return [...current, { product, quantity: 1 }];
    });
    setActiveProduct(null); notify(`${product.name} foi adicionado ao carrinho`);
  }

  function change(id: string, amount: number) {
    setCart(current => current.map(item => item.product.id === id ? { ...item, quantity: Math.min(item.quantity + amount, item.product.stock - item.product.reserved) } : item).filter(item => item.quantity > 0));
  }

  if (adminOpen && isAdmin) return <InventoryPanel open onClose={() => { setAdminOpen(false); void refreshCatalog(); }} />;

  return <>
    {SHOWCASE_MODE ? <div className="announcement">Vitrine em preparação · Produtos coreanos chegando em breve · Vendas ainda não abertas</div> : <div className="announcement">Loja em preparação · Catálogo demonstrativo · Nenhuma cobrança será realizada</div>}
    <header className="site-header"><a className="brand" href="#top" aria-label="Veluna, início"><strong>Veluna</strong><span>COSMÉTICOS</span></a>{SHOWCASE_MODE ? <nav><a href="#vitrine">Em breve</a><a href="#ritual">Seu ritual</a></nav> : <nav><a href="#catalogo">Novidades</a><a href="#catalogo">Skincare</a><a href="#catalogo">Maquiagem</a><a href="#ritual">Seu ritual</a></nav>}<div className="account-actions" role="group" aria-label="Acesso à conta">{isAdmin && <button onClick={() => setAdminOpen(true)}>Administrar</button>}{signedIn ? <button onClick={() => { void supabase.auth.signOut(); }}>Sair</button> : SHOWCASE_MODE ? <a className="waitlist-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Lista de espera</a> : <button onClick={() => setAccountOpen(true)}>Entrar</button>}</div>{!SHOWCASE_MODE && <div className="header-actions"><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar seu cuidado" aria-label="Buscar produtos" /></label><button className="cart-button" onClick={() => setCartOpen(true)} aria-label={`Carrinho com ${count} itens`}>Sacola <span>{count}</span></button></div>}</header>

    {signedIn && <div className="customer-toolbar"><button className="secondary-button" onClick={() => setOrdersOpen(true)}>Meus pedidos</button></div>}
    <main id="top">
      {SHOWCASE_MODE ? <VelunaCover /> : <section className="hero"><div className="hero-copy"><span className="eyebrow">K-beauty escolhida com calma</span><h1>Uma rotina que faz você se sentir <em>bem.</em></h1><p>Cosméticos coreanos selecionados com calma, para cuidar de você, de verdade, em cada detalhe.</p>{SHOWCASE_MODE ? <div className="hero-actions"><a className="primary-button" href="#vitrine">Ver o que vem aí</a><a className="secondary-button" href="#ritual">Montar uma rotina</a></div> : <div className="hero-actions"><a className="primary-button" href="#catalogo">Encontrar meu cuidado</a><a className="secondary-button" href="#ritual">Montar uma rotina</a></div>}{SHOWCASE_MODE ? <div className="hero-proof"><span>✦ Curadoria especializada</span><span>✦ Marcas coreanas originais</span><span>✦ Lançamento em breve</span></div> : <div className="hero-proof"><span>✦ Curadoria especializada</span><span>✦ Produtos regularizados</span><span>✦ Compra protegida</span></div>}</div><div className="hero-art" aria-label="Composição decorativa de cosméticos"><span className="petal petal-one"/><span className="petal petal-two"/><div className="hero-pack hero-tube"><span>Veluna</span><small>DAILY DEW</small></div><div className="hero-pack hero-dropper"><i/><span>Veluna</span><small>CALM GLOW</small></div><div className="hero-pack hero-jar"><i/><span>Veluna</span><small>BARRIER CLOUD</small></div><div className="hero-stamp">Korean<br/>beauty<br/><strong>edit</strong></div></div></section>}

      {SHOWCASE_MODE ? <ShowcaseSection /> : <section className="catalog" id="catalogo"><div className="section-heading"><div><span className="eyebrow">Escolhas para o seu momento</span><h2>Cuidados que combinam com você</h2></div><p>Explore por categoria, necessidade ou textura. Sem pressa, porque sua rotina pode ser simples.</p></div><div className="category-row">{categories.map(item => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>{loading ? <p role="status">Carregando produtos…</p> : catalogError ? <div role="alert"><p>{catalogError}</p><button onClick={() => void refreshCatalog()}>Tentar novamente</button></div> : filtered.length ? <div className="product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} onAdd={() => add(product)} onOpen={() => setActiveProduct(product)} />)}</div> : <div className="no-results"><h3>Nenhum cuidado encontrado</h3><p>Tente outro termo ou explore todas as categorias.</p><button onClick={() => { setQuery(""); setCategory("Todos"); }}>Limpar busca</button></div>}</section>}

      <section className="ritual" id="ritual"><div className="ritual-card"><span className="eyebrow">Seu primeiro ritual coreano</span><h2>Três passos. Alguns minutos. Um cuidado só seu.</h2><div className="steps"><article><span>01</span><h3>Limpar</h3><p>Uma textura gentil para começar sem sensação de repuxamento.</p></article><article><span>02</span><h3>Tratar</h3><p>Escolha uma necessidade principal e mantenha a rotina consistente.</p></article><article><span>03</span><h3>Proteger</h3><p>Finalize a manhã com proteção solar adequada à sua pele.</p></article></div>{SHOWCASE_MODE ? <a className="secondary-button" href="#vitrine">Conhecer os produtos em breve</a> : <button className="secondary-button" onClick={() => { setCategory("Kits"); document.querySelector("#catalogo")?.scrollIntoView({ behavior: "smooth" }); }}>Ver kits essenciais</button>}</div><aside className="newsletter"><span className="eyebrow">Cartas da Veluna</span><h2>Beleza sem excesso, direto na sua caixa de entrada.</h2><p>{SHOWCASE_MODE ? "Entre para a lista de espera e saiba primeiro quando a loja abrir." : "Guias curtos, novidades e condições especiais, no seu ritmo."}</p><form onSubmit={e => { e.preventDefault(); notify(SHOWCASE_MODE ? "Lista de espera em preparação. Acompanhe pelo Instagram @velunacosmeticos." : "A newsletter estará disponível em breve."); }}><input type="email" required placeholder="Seu melhor e-mail" aria-label="Seu e-mail"/><button>Quero receber</button></form><small>Sem spam. Você pode sair quando quiser.</small></aside></section>
    </main>

    <footer><div className="footer-brand"><strong>Veluna</strong><span>Cuidar de você, de verdade, em cada detalhe.</span></div>{SHOWCASE_MODE ? <div><strong>Vitrine</strong><a href="#vitrine">Em breve</a><a href="#ritual">Seu ritual</a></div> : <div><strong>Comprar</strong><a href="#catalogo">Novidades</a><a href="#catalogo">Best-sellers</a><a href="#catalogo">Kits</a></div>}<div><strong>Ajuda</strong><a href="#">Entrega e rastreio</a><a href="#">Trocas e devoluções</a><a href="#">Fale com a gente</a></div>{SHOWCASE_MODE ? <div><strong>Transparência</strong><span>Vendas ainda não abertas</span><span>Preços previstos na vitrine</span><span>Produtos originais</span></div> : <div><strong>Segurança</strong><span>Checkout protegido</span><span>Privacidade e LGPD</span><span>Produtos verificados</span></div>}<p>© 2026 Veluna · {SHOWCASE_MODE ? "Vitrine em preparação: produtos em breve, preços previstos e vendas ainda não abertas." : "Experiência demonstrativa. Produtos, preços e avaliações são fictícios."}</p></footer>

    {!SHOWCASE_MODE && <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onChange={change} onCheckout={() => { setCartOpen(false); if (!signedIn) { notify("Entre na sua conta para registrar um pedido de teste"); setAccountOpen(true); } else setCheckoutOpen(true); }} />}
    {accountOpen && <AccountPanel recovery={recovery} onClose={() => { setAccountOpen(false); setRecovery(false); }} />}
    {ordersOpen && signedIn && <OrdersPanel onClose={() => setOrdersOpen(false)} />}
    {!SHOWCASE_MODE && checkoutOpen && <CheckoutModal key="checkout" open={checkoutOpen} items={cart} onClose={() => setCheckoutOpen(false)} onSuccess={() => setCart([])} />}
    {!SHOWCASE_MODE && <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} onAdd={() => activeProduct && add(activeProduct)} />}
    <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
  </>;
}
