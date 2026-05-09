"use client";

import { ArrowRight, Box, Globe2, Languages, Menu, Sparkles, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { copy, Locale, products } from "@/lib/content";
import ProductScene from "./ProductScene";
import ChatWidget from "./ChatWidget";

const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [category, setCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const t = copy[locale];
  const featuredProduct = products[0];
  const featuredCopy = featuredProduct[locale];

  const filteredProducts = useMemo(
    () => (category === "All" ? products : products.filter((product) => product.category === category)),
    [category]
  );

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("sending");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, locale, source: "homepage-inquiry" })
    });

    if (response.ok) {
      form.reset();
      setFormStatus("sent");
    } else {
      setFormStatus("error");
    }
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="TwistJoy home">
          <span className="brand-mark">TJ</span>
          <span className="brand-copy">
            <strong>TwistJoy</strong>
            <small>Wholesale Toys</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {t.nav.map((item, index) => {
            const href = ["#products", "#three", "#inquiry"][index];
            return (
              <a key={item} href={href} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <button className="lang-button" type="button" onClick={() => setLocale(locale === "en" ? "zh" : "en")}>
            <Languages size={18} />
            {locale === "en" ? "中文" : "EN"}
          </button>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Globe2 size={16} />
            {t.heroEyebrow}
          </p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-body">{t.heroBody}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#inquiry">
              {t.primaryCta}
              <ArrowRight size={18} />
            </a>
            <a className="secondary-button" href="#products">
              {t.secondaryCta}
            </a>
          </div>
          <div className="hero-trust" aria-label={locale === "en" ? "Wholesale highlights" : "批发亮点"}>
            {t.trust.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
        <div className="hero-visual" aria-label="Interactive product preview">
          <ProductScene compact />
        </div>
      </section>

      <section className="real-product-theater">
        <div className="theater-gridline" aria-hidden="true" />
        <div className="real-product-media">
          <img src={featuredProduct.image} alt={featuredCopy.name} />
        </div>
        <div className="real-product-copy">
          <p className="eyebrow">{locale === "en" ? "Featured product" : "主推产品"}</p>
          <h2>{featuredCopy.name}</h2>
          <p>
            {locale === "en"
              ? "Glossy, bright, and easy to understand at a glance. Built for shelf displays, impulse gifting, and custom wholesale programs."
              : "亮面、高识别度、第一眼就能看懂。适合货架陈列、礼品渠道和批发定制项目。"}
          </p>
          <a className="primary-button theater-button" href="#inquiry">
            {t.primaryCta}
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section id="products" className="section">
        <div className="section-heading">
          <p className="eyebrow">
            <Box size={16} />
            {locale === "en" ? "Catalog foundation" : "目录基础"}
          </p>
          <h2>{t.productsTitle}</h2>
          <p>{t.productsBody}</p>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-count">
            <strong>{filteredProducts.length}</strong>
            <span>{locale === "en" ? "active styles" : "当前款式"}</span>
          </div>
          <div className="category-tabs" aria-label="Product category filter">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="product-carousel">
          <div className="product-grid">
            {filteredProducts.map((product, index) => {
              const productCopy = product[locale];
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-art" style={{ "--accent": product.color } as React.CSSProperties}>
                    {product.image ? (
                      <img className="product-photo" src={product.image} alt={productCopy.name} />
                    ) : (
                      <>
                        <span className="toy-shadow" />
                        <span className="toy-ring ring-one" />
                        <span className="toy-ring ring-two" />
                        <span className="toy-center" />
                      </>
                    )}
                    <small>SKU {String(index + 1).padStart(2, "0")}</small>
                  </div>
                  <div className="product-content">
                    <div>
                      <p className="product-meta">{product.category} · MOQ {product.moq}</p>
                      <h3>{productCopy.name}</h3>
                      <p>{productCopy.tagline}</p>
                    </div>
                    <ul>
                      {productCopy.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                    <a className="product-link" href="#inquiry">
                      {locale === "en" ? "Request quote" : "获取报价"}
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="three" className="three-section">
        <div className="three-copy">
          <p className="eyebrow">
            <Sparkles size={16} />
            {locale === "en" ? "3D interaction" : "3D 交互"}
          </p>
          <h2>{t.threeTitle}</h2>
          <p>{t.threeBody}</p>
          <div className="spec-list">
            <span>{locale === "en" ? "Scroll responsive" : "滚动响应"}</span>
            <span>{locale === "en" ? "Mouse follow" : "鼠标跟随"}</span>
            <span>{locale === "en" ? "Wholesale ready" : "批发询盘"}</span>
          </div>
        </div>
        <div className="three-stage">
          <ProductScene />
        </div>
      </section>

      <section id="inquiry" className="inquiry-section">
        <div className="inquiry-copy">
          <p className="eyebrow">{locale === "en" ? "Lead capture" : "留资入口"}</p>
          <h2>{t.formTitle}</h2>
          <p>{t.formBody}</p>
          <div className="ops-note">
            <strong>{locale === "en" ? "Client-editable next phase" : "下一阶段客户可维护"}</strong>
            <span>
              {locale === "en"
                ? "Connect Strapi/Sanity so products, images, categories, SEO fields, and inquiries can be managed by the client."
                : "接入 Strapi/Sanity 后，客户可自己维护产品、图片、分类、SEO 字段和询盘。"}
            </span>
          </div>
        </div>
        <form className="lead-form" onSubmit={submitLead}>
          <label>
            {t.name}
            <input name="name" required />
          </label>
          <label>
            {t.email}
            <input name="email" type="email" required />
          </label>
          <label>
            {t.company}
            <input name="company" />
          </label>
          <label>
            {t.country}
            <input name="country" required />
          </label>
          <label>
            {t.quantity}
            <input name="quantity" placeholder="500 / 1000 / 3000 pcs" />
          </label>
          <label>
            {t.message}
            <textarea name="message" rows={4} required />
          </label>
          <button className="primary-button full" disabled={formStatus === "sending"} type="submit">
            {formStatus === "sending" ? (locale === "en" ? "Sending..." : "提交中...") : t.submit}
          </button>
          {formStatus === "sent" && (
            <p className="form-success">{locale === "en" ? "Inquiry saved successfully." : "询盘已保存。"}</p>
          )}
          {formStatus === "error" && (
            <p className="form-error">{locale === "en" ? "Submission failed. Please retry." : "提交失败，请重试。"}</p>
          )}
        </form>
      </section>

      <footer>
        <span>{t.footer}</span>
        <span>Logo / brand color / category names are replacement-ready.</span>
      </footer>

      <ChatWidget locale={locale} />
    </main>
  );
}
