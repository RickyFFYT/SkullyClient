import { MotionBoot } from "@/components/motion-boot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  CheckIcon,
  DiscordIcon,
  FeatureIcon,
  MarkGlyph,
} from "@/components/icons";
import { withBase } from "@/lib/paths";
import {
  DISCORD_INVITE,
  FAQS,
  FEATURES,
  SHOTS,
  TERMS_PATH,
  TIERS,
} from "@/lib/site-data";

function TermsNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[0.72rem] leading-relaxed text-[var(--dim)] ${className}`}>
      By buying a key you accept the{" "}
      <a
        href={withBase(TERMS_PATH)}
        className="underline decoration-current underline-offset-2 transition-colors hover:text-[var(--text)]"
      >
        Terms of Use
      </a>
      .
    </p>
  );
}

export function LandingPage() {
  return (
    <div id="top" className="relative min-h-dvh overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <div className="scroll-progress" aria-hidden="true" />
      <MotionBoot />
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="hero">
          <div aria-hidden="true" className="hero-grid-bg" />
          <div aria-hidden="true" className="hero-glow" />
          <div className="wrap relative">
            <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
              <div className="hero-copy">
                <p className="kicker">Free Fire · PC panel</p>
                <h1 className="hero-title mt-5">
                  See first.
                  <br />
                  <span className="hero-title-accent">Hit first.</span>
                </h1>
                <p className="hero-sub mt-6">
                  ESP. Aim. Lobby skins.{" "}
                  <span className="text-[var(--text)]">One panel.</span>
                </p>
                <div className="hero-cta mt-8">
                  <a href="#pricing" className="btn btn-primary btn-lg w-full sm:w-auto">
                    Get Malice · From $3
                  </a>
                  <a
                    href={DISCORD_INVITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-lg w-full sm:w-auto"
                  >
                    <DiscordIcon className="h-[18px] w-[18px]" />
                    Join Discord
                  </a>
                </div>
                <ul className="hero-meta mt-9" aria-label="Supported setup">
                  <li>Windows 10 / 11</li>
                  <li>BlueStacks N32</li>
                  <li>MSI App Player 1</li>
                </ul>
              </div>

              <figure className="hero-stage">
                <div className="hero-viewport">
                  <span className="hud-corner tl" aria-hidden="true" />
                  <span className="hud-corner tr" aria-hidden="true" />
                  <span className="hud-corner bl" aria-hidden="true" />
                  <span className="hud-corner br" aria-hidden="true" />
                  <div className="hud-grid" aria-hidden="true" />
                  <div className="hero-rings" aria-hidden="true">
                    <span className="hero-orbit o1" />
                    <span className="hero-orbit o2" />
                    <span className="hero-orbit o3" />
                  </div>
                  <span className="hero-ghost" aria-hidden="true">
                    Malice
                  </span>
                  <div className="hero-star-wrap">
                    <img
                      src={withBase("/brand/malice-mark.svg")}
                      width={220}
                      height={220}
                      alt="Malice eight-point star mark"
                      fetchPriority="high"
                      decoding="async"
                      className="hero-star"
                    />
                  </div>
                  <div className="hud-scan" aria-hidden="true" />
                  <span className="hud-chip hud-chip-tl">
                    <span className="hud-dot" aria-hidden="true" />
                    Malice // ESP
                  </span>
                  <span className="hud-chip hud-chip-tr">Menu · Insert</span>
                  <span className="hud-chip hud-chip-bl">ESP · Aim · Skins</span>
                </div>
                <div className="hud-float hud-float-l" aria-hidden="true">
                  <FeatureIcon name="aim" className="h-4 w-4 text-[var(--accent-bright)]" />
                  <span>
                    <b>Aim</b>
                    <i>Aim Delay</i>
                  </span>
                </div>
                <div className="hud-float hud-float-r" aria-hidden="true">
                  <FeatureIcon name="esp" className="h-4 w-4 text-[var(--accent-bright)]" />
                  <span>
                    <b>ESP</b>
                    <i>Box · Bone · Radar</i>
                  </span>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {[
                  "ESP",
                  "Aim",
                  "Lobby Skins",
                  "Dark Overlay",
                  "Streamer Mode",
                  "Speed",
                ].map((item) => (
                  <span className="marquee-item" key={`${group}-${item}`}>
                    <MarkGlyph />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <section id="features" className="section">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <p className="kicker">Features</p>
                <h2 className="sec-title mt-4">
                  Every edge. <span className="accent block">One panel.</span>
                </h2>
              </div>
              <p className="sec-note hidden sm:block">Built for Free Fire on PC</p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
              {FEATURES.map((feature, index) => {
                const placement =
                  feature.id === "esp"
                    ? "md:col-span-2 lg:col-span-7"
                    : feature.id === "aim"
                      ? "lg:col-span-5"
                      : feature.id === "lobby-skins"
                        ? "lg:col-span-5"
                        : feature.id === "streamer-mode"
                          ? "lg:col-span-3"
                          : feature.id === "speed"
                            ? "lg:col-span-4"
                            : "md:col-span-2 lg:col-span-12 feature-wide";
                return (
                  <article
                    key={feature.id}
                    className={`feature-card ${feature.shot ? "feature-has-shot" : ""} ${placement}`}
                    data-reveal
                    data-delay={index % 3 === 0 ? undefined : String(index % 3)}
                  >
                    <div className="feature-copy">
                      <span className="feature-icon">
                        <FeatureIcon name={feature.icon} />
                      </span>
                      <h3>{feature.title}</h3>
                      <p className="feature-line">{feature.line}</p>
                      <p className="feature-tag">{feature.tag}</p>
                    </div>

                    {feature.shot && (
                      <div className="feature-shot" aria-hidden="true">
                        <img
                          src={withBase(feature.shot)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}
                    {feature.icon === "overlay" && (
                      <div className="feature-key" aria-hidden="true">
                        <span className="keycap">INSERT</span>
                        <span className="keycap-sub">Open / hide menu</span>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section id="screenshots" className="section section-band">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <div>
                <p className="kicker">Screenshots</p>
                <h2 className="sec-title mt-4">
                  Live from <span className="accent block">the match.</span>
                </h2>
              </div>
              <p className="sec-note hidden sm:block">Real captures · In game</p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
              {SHOTS.map((shot, index) => (
                <figure
                  key={shot.src}
                  className={`shot ${shot.span}`}
                  data-reveal
                  data-delay={index % 2 === 1 ? "1" : undefined}
                >
                  <div className="shot-media">
                    <img
                      src={withBase(shot.src)}
                      width={shot.width}
                      height={shot.height}
                      alt={shot.alt}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>
                  <figcaption className="shot-bar">
                    <span className="shot-cap">{shot.cap}</span>
                    <span className="shot-tag">{shot.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section">
          <div aria-hidden="true" className="pricing-glow" />
          <div className="wrap relative">
            <div className="sec-head" data-reveal>
              <div>
                <p className="kicker">Pricing</p>
                <h2 className="sec-title mt-4">
                  Pick your <span className="accent">run.</span>
                </h2>
              </div>
              <p className="sec-note hidden sm:block">Every plan · Every feature</p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-14">
              {TIERS.map((tier, index) => (
                <article
                  key={tier.id}
                  className={`price-card ${tier.featured ? "is-featured" : ""}`}
                  data-reveal
                  data-delay={index > 0 ? "1" : undefined}
                >
                  <h3 className="font-display text-[1.4rem] font-bold leading-none tracking-[-0.02em]">
                    {tier.name}
                  </h3>
                  <p className="price-amount mt-5">
                    <span className="price-currency">$</span>
                    {tier.price}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{tier.duration}</p>
                  <ul className="include-list mt-6 space-y-2.5 border-t border-[var(--line)] pt-5 text-sm">
                    {tier.includes.map((item) => (
                      <li key={item}>
                        <CheckIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--accent-bright)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a
                      href={DISCORD_INVITE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary w-full"
                      aria-label={`Get ${tier.name} for $${tier.price} in Discord`}
                    >
                      Get {tier.name}
                    </a>
                    <TermsNote className="mt-3" />
                  </div>
                </article>
              ))}
            </div>
            <p className="price-foot" data-reveal>
              USD <span aria-hidden="true">·</span> Paid and delivered in Discord
            </p>
          </div>
        </section>

        {/* How to buy */}
        <section id="how-to-buy" className="pb-20 sm:pb-24 lg:pb-28">
          <div className="wrap">
            <div className="cta-band" data-reveal>
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
                <div>
                  <p className="kicker">How to buy</p>
                  <h2 className="sec-title mt-4">
                    Grab your key in <span className="accent block">Discord.</span>
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                    Pick a plan. Open a ticket. Get your key.
                  </p>
                  <a
                    href={DISCORD_INVITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-lg mt-8 w-full sm:w-auto"
                  >
                    <DiscordIcon className="h-[18px] w-[18px]" />
                    Join the Discord
                  </a>
                </div>

                <div className="key-card" aria-hidden="true">
                  <span className="hud-corner tl" />
                  <span className="hud-corner br" />
                  <div className="key-card-top">
                    <span className="key-card-label">
                      <span className="hud-dot" />
                      License key
                    </span>
                    <span className="key-card-brand">Malice</span>
                  </div>
                  <p className="key-string">SKLY-XXXXX-XXXXX-XXXXX</p>
                  <div className="key-card-bottom">
                    <span>1 key · 1 PC</span>
                    <span className="text-[var(--accent-bright)]">Full access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-band">
          <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div data-reveal>
              <p className="kicker">FAQ</p>
              <h2 className="sec-title mt-4">
                Quick <span className="accent block">answers.</span>
              </h2>
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-7"
              >
                <DiscordIcon className="h-4 w-4" />
                Ask in Discord
              </a>
            </div>

            <div className="faq-list" data-reveal data-delay="1">
              {FAQS.map((item, index) => (
                <details key={item.question} className="faq" open={index === 0}>
                  <summary>
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true" />
                  </summary>
                  <div className="faq-body">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
