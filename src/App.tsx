import { Fragment, useEffect, useState } from "react";
import type { MouseEvent, ReactElement } from "react";
import { products } from "./products";
import type { Product, ProductId } from "./products";

const heading: string = "font-['Space_Grotesk',sans-serif] font-medium tracking-[-0.055em]";
const h2: string = `${heading} text-[clamp(42px,5.7vw,80px)] leading-[1.04]`;
const h3: string = `${heading} mb-[22px] text-[clamp(34px,3.7vw,52px)] leading-[1.08]`;
const note: string = "text-[13px] opacity-70";
const press: string = "hover:motion-safe:-translate-y-0.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:active:not-focus-visible:scale-[0.97] motion-reduce:transition-none";

function Lines({ text }: { text: string }): ReactElement {
  return <>{text.split("<br>").map(function(line: string, index: number): ReactElement {
    return <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>;
  })}</>;
}

function ProductImage({ product, packed = false, detail = false, className = "" }: { product: ProductId; packed?: boolean; detail?: boolean; className?: string }): ReactElement {
  return <img className={`block aspect-[680/570] h-auto w-full object-contain drop-shadow-[0_24px_18px_#19251e20] ${detail ? "scale-115" : ""} ${className}`} src={`${import.meta.env.BASE_URL}assets/${product}-${packed ? "packed" : "open"}.png`} alt={`Photorealistic ${product} concept render, ${packed ? "packed" : "deployed"}`} width={1174} height={1339} loading={detail ? "lazy" : "eager"} />;
}

function Brand({ icon = false }: { icon?: boolean }): ReactElement {
  return <a href="#" aria-label="SUNLABS home" className="flex items-center gap-[11px] font-['Space_Grotesk',sans-serif] text-[19px] font-semibold tracking-[0.08em] min-[761px]:text-[25px]">{icon && <svg className="w-[34px] fill-none stroke-current stroke-[1.6]" viewBox="0 0 38 30" aria-hidden="true"><path d="M3 26h32M9 26a10 10 0 0 1 20 0M19 2v6M3 10l5 5M35 10l-5 5" /></svg>}SUNLABS</a>;
}

export function App(): ReactElement {
  const [current, setCurrent] = useState<ProductId>(window.location.hash === "#flora" ? "flora" : "lumon");
  const [packed, setPacked] = useState<boolean>(false);
  const [animatePage, setAnimatePage] = useState<boolean>(true);
  const [animateConfiguration, setAnimateConfiguration] = useState<boolean>(false);
  const p: Product = products[current];
  const flora: boolean = current === "flora";

  useEffect(function(): void {
    document.title = `${p.name} — SUNLABS`;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", flora ? "#ff987e" : "#e9ed63");
  }, [p.name, flora]);

  useEffect(function(): () => void {
    const reducedMotion: MediaQueryList = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer: IntersectionObserver = new IntersectionObserver(function(entries: IntersectionObserverEntry[]): void {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Reveal once, without delaying content or hiding it if animation is unavailable.
        const animation: Animation = entry.target.animate([
          { opacity: 0, transform: reducedMotion.matches ? "none" : "translateY(16px)" },
          { opacity: 1, transform: "none" },
        ], { duration: reducedMotion.matches ? 150 : 450, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
        animations.push(animation);
      }
    }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
    for (const section of document.querySelectorAll("main > section")) {
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section);
    }
    function finishMotion(): void {
      for (const animation of animations) animation.finish();
    }
    reducedMotion.addEventListener("change", finishMotion);
    return function(): void {
      observer.disconnect();
      reducedMotion.removeEventListener("change", finishMotion);
      for (const animation of animations) animation.cancel();
    };
  }, [current]);

  function selectProduct(product: ProductId, animate: boolean): void {
    if (product === current) return;
    setAnimatePage(animate);
    setAnimateConfiguration(false);
    setCurrent(product);
    setPacked(false);
    window.history.replaceState(null, "", `#${product}`);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const visual: string = "relative grid min-h-[330px] min-w-0 place-items-center overflow-hidden bg-[#ffffff24] min-[761px]:min-h-0";
  const visualImage: string = "h-[360px] px-5 pt-[25px] pb-[45px] min-[761px]:h-[530px] min-[761px]:px-[25px] min-[761px]:pt-[35px]";
  const featureCopy: string = "flex flex-col justify-center px-[8%] pt-[35px] pb-[45px] min-[761px]:px-[12%] min-[761px]:py-[65px]";

  return <div className={`${flora ? "[--accent:#ff987e] [--ink:#3f2631] [--stage:#f2c9b8]" : "[--accent:#e9ed63] [--ink:#19251e] [--stage:#dfe2d6]"} bg-[#f6f6ef] font-['DM_Sans',sans-serif] text-[var(--ink)] [&_p]:leading-[1.6] [&_button]:cursor-pointer [&_a]:text-inherit [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-6 [&_:focus-visible]:outline-current selection:bg-[var(--accent)] selection:text-[var(--ink)]`}>
    <header className="grid h-[78px] grid-cols-[1fr_auto] items-center gap-5 min-[761px]:grid-cols-[1fr_auto_1fr] border-b border-[#19251e26] px-[4%] min-[761px]:h-24">
      <Brand icon />
      <nav aria-label="Products" className="flex items-center gap-[18px] text-sm min-[761px]:gap-7">
        {(["lumon", "flora"] as const).map(function(id: ProductId): ReactElement {
          return <button key={id} onClick={function(event: MouseEvent<HTMLButtonElement>): void { selectProduct(id, event.detail > 0); }} aria-pressed={current === id} className="group relative bg-transparent py-2.5 hover:opacity-70 transition-opacity duration-150">{products[id].name}<span aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${current === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} /></button>;
        })}
        <a className="hidden underline-offset-4 hover:underline min-[761px]:block" href="#details">Explore the details</a>
      </nav>
      <a className="group hidden items-center justify-self-end gap-8 text-sm min-[761px]:flex" href="#package">Meet your kit <span className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-none">↗</span></a>
    </header>
    <main key={current} className={animatePage ? "animate-page-enter motion-reduce:animate-page-fade" : ""}>
      <section className={`relative overflow-hidden bg-[var(--accent)] px-[4%] pt-[25px] min-[761px]:pt-[42px] ${flora ? "min-[761px]:grid min-[761px]:grid-cols-[1.2fr_1fr] min-[761px]:content-between min-[761px]:gap-x-[8%] min-[761px]:min-h-[calc(100svh-96px)]" : ""}`}>
        <div className="flex justify-between text-xs min-[761px]:col-span-full min-[761px]:text-sm"><span>{p.kind}</span><span>Designed for life outside</span></div>
        <h1 className={`${heading} ${animatePage ? "animate-hero-enter motion-reduce:animate-none" : ""} relative z-1 mt-[35px] text-[15.5vw] leading-[0.94] ${flora ? "min-[761px]:my-[45px] min-[761px]:text-[clamp(76px,9vw,140px)]" : "max-w-[1000px] min-[761px]:mt-[34px] min-[761px]:text-[clamp(64px,11.5vw,168px)]"}`}><Lines text={p.headline} /></h1>
        <div className={`grid grid-cols-1 items-end ${flora ? "min-[761px]:content-center min-[761px]:gap-5 min-[761px]:py-[45px]" : "mt-7 min-[761px]:min-h-[460px] min-[761px]:grid-cols-[1fr_1.6fr_1fr]"}`}>
          <div className={`z-1 max-w-[285px] pb-5 ${flora ? "min-[761px]:max-w-[420px] min-[761px]:self-start min-[761px]:pt-0 min-[761px]:pb-0" : "min-[761px]:pb-[45px]"}`}><p className="my-[1em] text-[15px] min-[761px]:text-[17px]">{p.description.split(". ").slice(0, 2).join(". ")}.</p><a className={`${press} group inline-flex items-center justify-between gap-5 rounded-[40px] border border-[var(--ink)] bg-[var(--ink)] px-[18px] py-[15px] text-sm !text-white hover:bg-transparent hover:!text-[var(--ink)] min-[761px]:gap-10 min-[761px]:px-[23px] min-[761px]:py-[18px]`} href="#details">Discover {p.name}<span className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:rotate-90 motion-reduce:transition-none motion-reduce:transform-none">+</span></a></div>
          {!flora && <div className={`relative col-start-1 row-start-1 ${animatePage ? "animate-hero-enter motion-reduce:animate-none" : ""} min-[761px]:col-span-1 min-[761px]:col-start-auto min-[761px]:row-start-auto min-[761px]:-ml-[22.5%] min-[761px]:w-[145%]`}><ProductImage product={current} className="py-[30px] min-[761px]:px-2.5 min-[761px]:pt-[25px] min-[761px]:pb-0" /></div>}
          <div className={`pb-[30px] text-left text-[11px] leading-[1.9] min-[761px]:text-[13px] ${flora ? "min-[761px]:self-end min-[761px]:pb-0 min-[761px]:text-left" : "min-[761px]:pb-12 min-[761px]:text-right"}`}><strong className="block text-lg font-medium min-[761px]:text-[21px]">{p.name}</strong>{p.kind}<br />Reference preorder from $300 CAD</div>
        </div>
        {flora && <div aria-hidden="true" className="pointer-events-none relative -mx-[4.35%] mt-6 h-[220px] overflow-hidden min-[761px]:col-span-full min-[761px]:mt-0 min-[761px]:h-[clamp(260px,29vw,460px)]">
          <img src={`${import.meta.env.BASE_URL}assets/flora-open.png`} alt="" width={1173} height={1341} className="absolute top-0 left-1/2 block h-auto w-[220%] max-w-none -translate-x-1/2 min-[761px]:w-[160%]" />
        </div>}
      </section>
      <div className="grid grid-cols-3 items-center gap-2.5 bg-[var(--ink)] px-[4%] text-center py-[18px] text-[11px] text-white min-[761px]:gap-[25px] min-[761px]:py-[21px] min-[761px]:text-sm"><span>Sun-powered by design</span><span>Built around the outdoors</span><span>Good energy, wherever you go</span></div>
      <section id="details" className={`grid scroll-mt-[90px] gap-[30px] px-[6%] py-[65px] min-[761px]:py-[100px] ${flora ? "mx-auto max-w-[1000px] text-center" : "min-[761px]:grid-cols-2 min-[761px]:items-end min-[761px]:gap-[10%]"}`}><h2 className={h2}><Lines text={p.intro} /></h2><p className={`text-base min-[761px]:text-lg ${flora ? "mx-auto max-w-[580px]" : "max-w-[430px]"}`}>{p.description}</p>{flora && <figure className="mt-3 min-w-0"><img src={`${import.meta.env.BASE_URL}assets/flora-open.png`} alt="Flora fully deployed, showing the solar canopy, telescoping pole and weighted battery base" width={1173} height={1341} loading="lazy" className="mx-auto block h-auto max-h-[780px] w-full object-contain" /><figcaption className="mt-5 text-[13px] opacity-70">Flora, in full. A 2.2 metre canopy. Your own patch of shade.</figcaption></figure>}</section>
      <section className={`mx-[4%] mb-6 grid bg-[var(--stage)] min-[761px]:min-h-[560px] ${flora ? "overflow-hidden rounded-[50px_5px_5px_5px] min-[761px]:grid-cols-[.85fr_1.25fr] min-[761px]:rounded-[100px_8px_8px_8px]" : "min-[761px]:grid-cols-[1.15fr_1fr]"}`}>
        <div className={`${visual} ${flora ? "min-[761px]:order-2" : ""}`}><div className="grid w-full *:col-start-1 *:row-start-1">
          {([false, true] as const).map(function(folded: boolean): ReactElement {
            return <div key={`${current}-${folded}`} aria-hidden={packed !== folded} className={`${animateConfiguration ? "duration-200 motion-reduce:duration-100" : "duration-0"} transition-opacity ease-[cubic-bezier(0.23,1,0.32,1)] ${packed === folded ? "opacity-100" : "opacity-0"}`}><ProductImage product={current} packed={folded} className={visualImage} /></div>;
          })}
        </div><span className="absolute bottom-6 left-[30px] text-[13px]">{packed ? "Packed" : "Deployed"} configuration · Concept render</span></div>
        <div className={featureCopy}><h3 className={h3}><Lines text={p.feature} /></h3><p className="my-[1em] max-w-[370px] text-[17px]">{p.featureText}</p><div className="relative isolate mt-5 grid w-fit grid-cols-2 rounded-[30px] border border-[#19251e50] p-1" role="group" aria-label="Product configuration"><span aria-hidden="true" className={`pointer-events-none absolute inset-y-1 left-1 -z-1 w-[calc((100%-8px)/2)] rounded-[25px] bg-[var(--ink)] transition-transform ease-[cubic-bezier(0.77,0,0.175,1)] ${animateConfiguration ? "duration-200 motion-reduce:duration-0" : "duration-0"} ${packed ? "translate-x-full" : "translate-x-0"}`} />{([false, true] as const).map(function(folded: boolean): ReactElement { return <button key={String(folded)} aria-pressed={packed === folded} onClick={function(event: MouseEvent<HTMLButtonElement>): void { setAnimateConfiguration(event.detail > 0); setPacked(folded); }} className={`relative rounded-[25px] px-[18px] py-2.5 text-[13px] hover:opacity-75 aria-pressed:text-white`}>{folded ? "Packed" : "Deployed"}</button>; })}</div></div>
      </section>
      <section className={`mx-[4%] mb-6 grid min-[761px]:min-h-[560px] ${flora ? "mt-[35px] min-[761px]:mx-[8%] min-[761px]:mt-[45px] min-[761px]:grid-cols-[1.1fr_1fr]" : "bg-[var(--stage)] min-[761px]:grid-cols-[1fr_1.15fr]"}`}>
        <div className={`${visual} ${flora ? "rounded-[8px_8px_100px_8px] bg-[var(--stage)]" : "min-[761px]:order-2"}`}><ProductImage product={current} packed detail className={visualImage} /><span className="absolute bottom-6 left-[30px] text-[13px]">Material &amp; construction study</span></div><div className={featureCopy}><h3 className={h3}><Lines text={p.second} /></h3><p className="my-[1em] max-w-[370px] text-[17px]">{p.secondText}</p></div>
      </section>
      <section className={`grid gap-[30px] px-[6%] py-[65px] min-[761px]:py-[95px] ${flora ? "min-[761px]:gap-10" : "min-[761px]:grid-cols-2 min-[761px]:gap-[10%]"}`}>
        <div className={flora ? "min-[761px]:grid min-[761px]:grid-cols-2 min-[761px]:items-end min-[761px]:gap-x-[10%]" : ""}><h2 className={h2}>The finer<br />details.</h2><p className="my-[1em] max-w-[320px]">Purposeful hardware. Nothing extra between you and a good day outside.</p><p className={`${note} my-[1em] max-w-[320px] ${flora ? "min-[761px]:col-start-2" : ""}`}>Specifications reproduced from the reference concept. Production specifications are not verified.</p></div>
        <dl className={flora ? "min-[761px]:grid min-[761px]:grid-cols-2 min-[761px]:gap-x-10 min-[1001px]:grid-cols-3" : ""}>{p.specs.map(function([label, value]: [string, string]): ReactElement { return <div key={label} className={`flex justify-between gap-5 border-b border-[#19251e38] py-[21px] text-[15px] ${flora ? "min-[761px]:flex-col min-[761px]:gap-3 min-[761px]:py-6" : ""}`}><dt className="opacity-70">{label}</dt><dd className={`text-right ${flora ? "min-[761px]:text-left min-[761px]:text-xl" : ""}`}>{value}</dd></div>; })}</dl>
      </section>
      <section aria-labelledby="packaging-heading" className="px-[6%] pt-5 pb-[65px] min-[761px]:pt-10 min-[761px]:pb-[100px]">
        <div className="grid items-end gap-6 min-[761px]:grid-cols-2 min-[761px]:gap-[10%]">
          <div><p className="mb-5 text-sm">The {p.name} packaging concept</p><h2 id="packaging-heading" className={h2}><Lines text={p.packaging.headline} /></h2></div>
          <p className="max-w-[470px] text-base min-[761px]:text-lg">{p.packaging.description}</p>
        </div>
        <div className="mt-8 grid items-start gap-7 min-[761px]:mt-12 min-[761px]:grid-cols-2 min-[761px]:gap-10">
        <figure>
          <img src={`${import.meta.env.BASE_URL}assets/${current}-packaging.webp`} alt={p.packaging.imageAlt} width={1024} height={1024} loading="lazy" className={`block aspect-square w-full object-contain ${flora ? "rounded-[45px_8px_45px_8px] min-[761px]:rounded-[90px_8px_90px_8px]" : ""}`} />
          <figcaption className={`${note} mt-4`}>Shipping box concept · Final dimensions and materials to be confirmed.</figcaption>
        </figure>
        <figure>
          <img src={`${import.meta.env.BASE_URL}assets/charging-accessories.webp`} alt="Flat studio render of a white USB-C wall charger beside a neatly coiled white braided USB-C cable" width={1024} height={1024} loading="lazy" className="block aspect-square w-full object-contain" />
          <figcaption className="mt-4"><h3 className={`${heading} text-2xl`}>The little essentials.</h3><p className="mt-3 max-w-[470px] text-[15px] opacity-80">{p.packaging.accessoryText}</p></figcaption>
        </figure>
        </div>
        <dl className="mt-8 grid gap-7 min-[761px]:mt-12 min-[761px]:grid-cols-3 min-[761px]:gap-10">{p.packaging.details.map(function([title, description]: [string, string]): ReactElement {
          return <div key={title} className="border-t border-[#19251e38] pt-5"><dt className={`${heading} text-2xl`}>{title}</dt><dd className="mt-3 text-[15px] leading-[1.6] opacity-80">{description}</dd></div>;
        })}</dl>
      </section>
      <section id="package" className={`scroll-mt-[90px] bg-[var(--ink)] px-[6%] py-[60px] text-[#f6f6ef] min-[761px]:py-20 ${flora ? "rounded-t-[45px] min-[761px]:rounded-t-[90px]" : ""}`}>
        <div className={flora ? "" : "min-[761px]:flex min-[761px]:items-end min-[761px]:justify-between min-[761px]:gap-[30px]"}><h2 className={h2}>All set.<br />Go outside.</h2><p className="my-[1em] text-[15px]">A thoughtfully considered {p.name} kit.<br />Package proposal — final contents to be confirmed.</p></div>
        <div className={`mt-[45px] grid items-center gap-[15px] min-[761px]:gap-[8%] ${flora ? "min-[761px]:mt-5 min-[761px]:grid-cols-2" : "min-[761px]:grid-cols-[1.2fr_1fr]"}`}><div className={`bg-[#ffffff0b] p-[15px] ${flora ? "rounded-[100px_100px_8px_8px] min-[761px]:order-2 min-[761px]:rounded-[160px_160px_8px_8px]" : "rounded"}`}><ProductImage product={current} packed className="max-h-[430px] p-[25px]" /></div><div><ul className="my-[1em]">{p.kit.map(function([label, value]: [string, string]): ReactElement { return <li key={label} className="flex items-baseline justify-between gap-4 border-b border-[#ffffff30] py-[21px] text-[17px]">{label}<span className="shrink-0 text-right text-[13px] opacity-60">{value}</span></li>; })}</ul><p className={note}>Illustration shows the product only. Accessories are proposed and are not shown.</p></div></div>
      </section>
      <section className={`grid gap-[30px] px-[6%] py-[65px] min-[761px]:gap-[10%] min-[761px]:py-[90px] ${flora ? "min-[761px]:grid-cols-2" : "min-[761px]:grid-cols-2"}`}><h2 className={h2}>A few good<br />questions.</h2><div>{p.faq.map(function([question, answer]: [string, string]): ReactElement { return <details key={question} className="border-b border-[#19251e38] py-[23px]"><summary className="cursor-pointer text-lg">{question}</summary><p className="my-[1em] text-[15px]">{answer}</p></details>; })}</div></section>
      <section className="mx-[4%] mb-[55px] flex flex-col items-start justify-between gap-[25px] bg-[var(--accent)] p-7 min-[761px]:flex-row min-[761px]:items-center [&>button]:shrink-0 min-[761px]:p-[45px]"><div><p className="my-[1em]">Meet the other sunny side</p><h3 className={`${h3} mb-0`}>{p.otherLine}</h3></div><button className={`${press} rounded-[30px] border border-current px-[25px] py-[17px]`} onClick={function(event: MouseEvent<HTMLButtonElement>): void { selectProduct(flora ? "lumon" : "flora", event.detail > 0); }}>Explore {p.other}</button></section>
    </main>
    <footer className="grid grid-cols-1 items-end gap-[30px] min-[761px]:grid-cols-[1fr_auto_1fr] min-[761px]:[&>p]:justify-self-end bg-[#19251e] px-[6%] py-[50px] text-[#f6f6ef]"><div className="text-4xl leading-[1.05] tracking-[-0.04em]">Good energy.<br />Great outdoors.</div><Brand /><p className="my-[1em] text-[13px]">Solar hardware for a sunnier everyday.<br />© 2026 SUNLABS · Product concept showcase</p></footer>
  </div>;
}
