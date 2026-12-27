import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { InkStar } from "@/components/ink-star";
import { markMaskStyle } from "@/components/icons";
import { withBase } from "@/lib/paths";
import {
  DISCORD_INVITE,
  FAQS,
  FEATURES,
  SHOTS,
  TERMS_PATH,
  TIERS,
  type FeatureItem,
} from "@/lib/site-data";

function WindowBar({ title }: { title: string }) {
  return (
    <div className="bar">
      ◩　{title}
      <span>−　□　×</span>
    </div>
  );
}

function FeatureWindow({ feature }: { feature: FeatureItem }) {
  switch (feature.id) {
    case "esp":
      return (
        <div className="win">
          <WindowBar title="ESP — Box · Name · Skeleton" />
          <img
            className="shot-img"
            src={withBase(feature.shot ?? "/images/esp-skeleton.jpg")}
            alt={SHOTS[0].alt}
            width={SHOTS[0].width}
            height={SHOTS[0].height}
            loading="lazy"
            decoding="async"
          />
        </div>
      );
    case "aim":
      return (
        <div className="win">
          <WindowBar title="Aim — Native assist" />
          <div className="aimDemo">
            <div className="sample">Head</div>
            <div>
              <label>
                Aim Delay
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="35"
                  aria-label="Aim Delay demo slider"
                />
              </label>
            </div>
          </div>
        </div>
      );
    case "lobby-skins":
      return (
        <div className="win">
          <WindowBar title="Lobby — Golden outfit" />
          <img
            className="shot-img"
            src={withBase(feature.shot ?? "/images/lobby-skin.jpg")}
            alt={SHOTS[1].alt}
            width={SHOTS[1].width}
            height={SHOTS[1].height}
            loading="lazy"
            decoding="async"
          />
        </div>
      );
    case "streamer-mode":
      return (
        <div className="win">
          <WindowBar title="Streamer Mode — Overlay" />
          <pre>
            <b>on your screen</b>
            {"\n  overlay stays\n\n"}
            <b>in recordings</b>
            {"\n  overlay stays out"}
          </pre>
        </div>
      );
    case "speed":
      return (
        <div className="win">
          <WindowBar title="Speed — Movement" />
          <pre>
            <b>movement only</b>
            {"\n\n  move speed\n  aim   unchanged"}
          </pre>
        </div>
      );
    default:
      return (
        <div className="win">
          <WindowBar title="Dark Overlay — Menu" />
          <div className="keydemo">
            <kbd>INSERT</kbd>
            <span>Open / hide menu</span>
          </div>
        </div>
      );
  }
}

export function LandingPage() {
  return (
    <div id="top" className="ink">
      <SiteHeader />

      <main id="main-content">
        <section className="poster">
          <InkStar sticker="Free Fire · PC" />
          <h1>
            See first.
            <br />
            Hit first.
          </h1>
          <p>
            A Free Fire PC panel. ESP, aim, lobby skins, overlay, streamer mode and
            speed.
          </p>
          <div className="actions">
            <a className="cta" href="#pricing">
              Get Malice · From $3 →
            </a>
            <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
              Join Discord
            </a>
          </div>
        </section>

        <section id="features" className="ideas" aria-label="Features">
          {FEATURES.map((feature, index) => (
            <article key={feature.id}>
              <strong>0{index + 1}</strong>
              <div>
                <small>Feature 0{index + 1}</small>
                <h3>{feature.title}.</h3>
                <p>{feature.line}</p>
              </div>
              <FeatureWindow feature={feature} />
            </article>
          ))}
        </section>

        <section id="screenshots" className="engine">
          <div>
            <h2>
              In game.
              <br />
              No renders.
            </h2>
            <p>Real Malice captures. ESP, aim and lobby skins.</p>
            <a href="#pricing">Get a key ↗</a>
          </div>
          <svg viewBox="0 0 500 400" id="print" aria-hidden="true">
            {Array.from({ length: 29 }, (_, index) => (
              <ellipse
                key={index}
                cx="250"
                cy="200"
                rx={6 + index * 7}
                ry={10 + index * 9}
              />
            ))}
          </svg>
          <div className="win">
            <WindowBar title="Gallery — 6 captures" />
            <div className="gallery">
              {SHOTS.map((shot) => (
                <figure key={shot.src}>
                  <img
                    src={withBase(shot.src)}
                    width={shot.width}
                    height={shot.height}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>
                    <span>{shot.cap}</span>
                    <span>{shot.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="publish" aria-label="Pricing">
          <div className="publish-head">
            <div className="stamp" aria-hidden="true">
              <i style={markMaskStyle} />
            </div>
            <div>
              <h2>
                Pick your
                <br />
                run.
              </h2>
              <p>
                Every plan unlocks every feature. Pick a plan, open a ticket in
                Discord, get your key.
              </p>
              <div className="actions">
                <a
                  className="cta"
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join the Discord ↗
                </a>
                <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
                  How buying works
                </a>
              </div>
            </div>
          </div>

          <div className="tiers">
            {TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`win tier ${tier.featured ? "is-featured" : ""}`}
              >
                <WindowBar title={`${tier.name} — $${tier.price}`} />
                <div className="tier-body">
                  <p className="tier-price">
                    ${tier.price}
                    <span>{tier.duration}</span>
                  </p>
                  <ul>
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    className="cta"
                    href={DISCORD_INVITE}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get ${tier.name} for $${tier.price} in Discord`}
                  >
                    Get {tier.name} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="tier-note">
            USD. Paid and delivered in Discord. By buying a key you accept the{" "}
            <a href={withBase(TERMS_PATH)}>Terms of Use</a>.
          </p>
        </section>

        <section id="faq" className="ideas faq-sec" aria-label="FAQ">
          <div className="faq-head">
            <h2>
              Quick
              <br />
              answers.
            </h2>
            <p>
              Still unsure? Ask in{" "}
              <a href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer">
                Discord ↗
              </a>
            </p>
          </div>
          <div className="faq-list">
            {FAQS.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>
                  <span>{item.question}</span>
                  <span className="mark" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="faq-body">{item.answer}</div>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
