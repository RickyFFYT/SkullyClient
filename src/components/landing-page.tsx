import { MotionBoot } from "@/components/motion-boot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  BUY_STEPS,
  DISCORD_INVITE,
  FAQS,
  SETUP_STEPS,
  SPEC_STRIP,
  TERMS_PATH,
  TIERS,
} from "@/lib/site-data";
import { withBase } from "@/lib/paths";

function Check() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
    >
      <path
        d="M3 8.5l3.2 3.2L13 4.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TermsNote({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "paper";
}) {
  const paper = tone === "paper";
  return (
    <p
      className={`text-xs leading-relaxed ${
        paper ? "text-[var(--paper-muted)]" : "text-[var(--dim)]"
      } ${className}`}
    >
      By buying a key you accept the{" "}
      <a
        href={withBase(TERMS_PATH)}
        className={`underline underline-offset-2 ${
          paper
            ? "decoration-current hover:text-[var(--paper-ink)]"
            : "decoration-current hover:text-[var(--text)]"
        }`}
      >
        Terms of Use
      </a>
      .
    </p>
  );
}

export function LandingPage() {
  return (
    <div id="top" className="relative min-h-dvh bg-[var(--bg)] text-[var(--text)]">
      <MotionBoot />
      <SiteHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute -right-48 top-0 h-[680px] w-[680px] max-w-[130vw]"
          />
          <div className="wrap relative grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12">
            <div className="hero-copy">
              <h1 className="font-display text-[clamp(4.2rem,13vw,8.5rem)] font-extrabold leading-[0.86] tracking-[-0.05em]">
                Skully
              </h1>
              <p className="mt-5 max-w-[15ch] font-display text-[clamp(1.7rem,4.2vw,2.9rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                See them first. Hit them first.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                ESP, aimbot, lobby skins, and Guest Reset in one panel for Free
                Fire on BlueStacks N32. Keys start at $3.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#pricing" className="btn btn-primary">
                  Get Skully from $3
                </a>
                <a
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Join the Discord
                </a>
              </div>
              <p className="mt-5 font-data text-xs leading-relaxed text-[var(--dim)]">
                Windows 10/11 · BlueStacks N32 or MSI App Player 1 · 1 key, 1 PC
              </p>
            </div>

            <div className="relative">
              <figure className="frame hero-frame relative">
                <img
                  src={withBase("/images/hero-skully-winter.jpg")}
                  width={1344}
                  height={756}
                  alt="Skully hooded skull artwork in a dark winter forest"
                  fetchPriority="high"
                  decoding="async"
                  className="h-auto w-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent"
                />
              </figure>
              <figure className="frame absolute -bottom-10 -left-2 hidden w-[56%] shadow-[0_18px_40px_rgba(0,0,0,0.55)] sm:block lg:-left-8">
                <img
                  src={withBase("/images/esp-skeleton.jpg")}
                  width={1200}
                  height={693}
                  alt="Skully ESP showing a box, name, health bar, and skeleton on a Free Fire enemy"
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption>ESP in a live match</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Spec strip */}
        <div className="border-y border-[var(--line)] bg-[var(--bg-2)]">
          <div className="wrap grid grid-cols-2 gap-x-5 gap-y-3 py-4 sm:grid-cols-4 lg:grid-cols-8">
            {SPEC_STRIP.map((item) => (
              <span key={item} className="spec-cell">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <section id="features" className="py-20 sm:py-28">
          <div className="wrap">
            <div className="max-w-2xl" data-reveal>
              <p className="sec-index">01 / The kit</p>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
                One panel. The full kit.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
                Everything lives in the in-game menu. Open it with INSERT, flip
                what you need, and get back to the match.
              </p>
            </div>

            <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
              {/* Aimbot */}
              <article className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className="lg:col-span-5" data-reveal>
                  <p className="feat-tag">Aimbot</p>
                  <h3 className="h-feature mt-3">Two aim types. Your pick.</h3>
                  <p className="mt-4 leading-relaxed text-[var(--muted)]">
                    Run Aim Assist for a smooth pull toward the target, or Mouse
                    aim to move your cursor. Set the FOV, aim point, and
                    smoothing to match how you play.
                  </p>
                  <dl className="mt-7 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
                      <dt className="font-semibold">Aim Assist</dt>
                      <dd className="text-sm leading-relaxed text-[var(--muted)]">
                        Pulls toward the target with adjustable speed and pull
                        strength.
                      </dd>
                    </div>
                    <div className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
                      <dt className="font-semibold">Mouse aim</dt>
                      <dd className="text-sm leading-relaxed text-[var(--muted)]">
                        Moves the Windows mouse toward the target with its own
                        speed, snap, and reaction delay.
                      </dd>
                    </div>
                  </dl>
                </div>
                <figure className="frame lg:col-span-7" data-reveal data-delay="1">
                  <img
                    src={withBase("/images/aim-assist.jpg")}
                    width={1100}
                    height={632}
                    alt="Aimbot view in the training room with an FOV circle and target lock"
                    decoding="async"
                    className="h-auto w-full"
                  />
                  <figcaption>FOV circle and target lock in the training room</figcaption>
                </figure>
              </article>

              {/* ESP */}
              <article className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-12">
                <figure
                  className="frame order-2 lg:order-1 lg:col-span-7"
                  data-reveal
                >
                  <img
                    src={withBase("/images/esp-skeleton.jpg")}
                    width={1200}
                    height={693}
                    alt="Free Fire enemy with a corner box, name, HP bar, and blue skeleton lines drawn by Skully ESP"
                    decoding="async"
                    className="h-auto w-full"
                  />
                  <figcaption>Box, name, HP bar, and skeleton on a live target</figcaption>
                </figure>
                <div
                  className="order-1 lg:order-2 lg:col-span-5"
                  data-reveal
                  data-delay="1"
                >
                  <p className="feat-tag">ESP</p>
                  <h3 className="h-feature mt-3">Know the room.</h3>
                  <p className="mt-4 leading-relaxed text-[var(--muted)]">
                    Draw enemies through walls and track them before they round
                    the corner. Every element toggles on its own.
                  </p>
                  <ul className="es-grid mt-7">
                    <li>
                      <span className="font-display text-lg font-bold">Boxes</span>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        Full box or corner brackets around each enemy.
                      </p>
                    </li>
                    <li>
                      <span className="font-display text-lg font-bold">Names</span>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        Player name and distance over every target.
                      </p>
                    </li>
                    <li>
                      <span className="font-display text-lg font-bold">Bones</span>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        Skeleton lines that follow the limbs.
                      </p>
                    </li>
                    <li>
                      <span className="font-display text-lg font-bold">Snaplines</span>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                        A curved or straight line from your side to the target.
                      </p>
                    </li>
                  </ul>
                </div>
              </article>

              {/* Skins, Guest Reset, toggles */}
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
                <article className="lg:col-span-5" data-reveal>
                  <p className="feat-tag">Skin changer</p>
                  <h3 className="h-feature mt-3">Lobby looks. Your screen only.</h3>
                  <p className="mt-4 leading-relaxed text-[var(--muted)]">
                    Swap your lobby outfit and weapon skin from the Skins tab. It
                    is visual only: your inventory stays untouched, and other
                    players see your real look.
                  </p>
                  <figure className="frame mt-7">
                    <img
                      src={withBase("/images/lobby-skin.jpg")}
                      width={1040}
                      height={604}
                      alt="Free Fire lobby showing a character in a golden outfit applied by the Skully skin changer"
                        decoding="async"
                      className="h-auto w-full"
                    />
                    <figcaption>Golden outfit rendered in the lobby</figcaption>
                  </figure>
                </article>

                <div className="flex flex-col justify-between gap-10 lg:col-span-7">
                  <article data-reveal data-delay="1">
                    <p className="feat-tag">Guest Reset</p>
                    <h3 className="h-feature mt-3">
                      Fresh guest. Veteran picked. No tutorial.
                    </h3>
                    <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
                      One button logs out, clears the guest, and creates a fresh
                      account that picks Veteran, so it lands in the lobby instead
                      of the tutorial. Link your old guest to Google first if you
                      want to keep it.
                    </p>
                  </article>
                  <article
                    className="border-t border-[var(--line)] pt-9"
                    data-reveal
                    data-delay="1"
                  >
                    <p className="feat-tag">Built-in toggles</p>
                    <h3 className="h-feature mt-3">Hide Emulator and more.</h3>
                    <p className="mt-4 max-w-2xl leading-relaxed text-[var(--muted)]">
                      Hide Emulator clears the emulator flag on your own player
                      info. Other toggles cover team check, HUD, radar, and ESP
                      style, all from the same menu.
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Screenshots */}
        <section
          id="screenshots"
          className="border-y border-[var(--line)] bg-[var(--bg-2)] py-20 sm:py-28"
        >
          <div className="wrap">
            <div
              className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
              data-reveal
            >
              <div>
                <p className="sec-index">02 / In game</p>
                <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
                  Straight from the match.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                Real captures from the live build. No renders, no mockups.
              </p>
            </div>

            <div className="mt-12 grid gap-4 lg:grid-cols-12">
              <figure className="frame self-start lg:col-span-7" data-reveal>
                <img
                  src={withBase("/images/esp-skeleton-spectate.jpg")}
                  width={1044}
                  height={602}
                  alt="Skeleton ESP and name tag on a spectated enemy in Free Fire"
                  
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption>Skeleton ESP while spectating</figcaption>
              </figure>
              <figure className="frame self-start lg:col-span-5" data-reveal data-delay="1">
                <img
                  src={withBase("/images/esp-boxes.jpg")}
                  width={1024}
                  height={576}
                  alt="Close range ESP with a corner box, health bar, and skeleton on an enemy"
                  
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption>Boxes, HP bar, and skeleton up close</figcaption>
              </figure>
              <figure className="frame self-start lg:col-span-5" data-reveal>
                <img
                  src={withBase("/images/esp-closeup.jpg")}
                  width={1024}
                  height={576}
                  alt="ESP tracking an enemy across the map with skeleton lines and a name tag"
                  
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption>Name and skeleton tracking at range</figcaption>
              </figure>
              <figure className="frame self-start lg:col-span-7" data-reveal data-delay="1">
                <img
                  src={withBase("/images/lobby-skin.jpg")}
                  width={1040}
                  height={604}
                  alt="Free Fire lobby character wearing a golden outfit from the Skully skin changer"
                  
                  decoding="async"
                  className="h-auto w-full"
                />
                <figcaption>Lobby skin changer</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 sm:py-28">
          <div className="wrap">
            <div
              className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
              data-reveal
            >
              <div>
                <p className="sec-index">03 / Pricing</p>
                <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
                  Pick your run.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
                Every tier unlocks every feature. Keys arrive through Discord and
                bind to the first PC that uses them.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {TIERS.map((tier, index) => (
                <article
                  key={tier.id}
                  className={`pricing-card ${tier.featured ? "is-featured" : ""}`}
                  data-reveal
                  data-delay={index > 0 ? String(index) : undefined}
                >
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
                    {tier.name}
                  </h3>
                  <p className="mt-6 font-display text-5xl font-extrabold leading-none tracking-[-0.04em]">
                    ${tier.price}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {tier.duration}
                  </p>
                  <ul className="include-list mt-6 space-y-2.5 border-t border-[var(--line)] pt-5 text-sm">
                    {tier.includes.map((item) => (
                      <li key={item}>
                        <Check />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <a
                      href={DISCORD_INVITE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn w-full ${
                        tier.featured ? "btn-primary" : "btn-ghost"
                      }`}
                      aria-label={`Get ${tier.name} for $${tier.price} in Discord`}
                    >
                      Get {tier.name}
                    </a>
                    <TermsNote className="mt-3" />
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-[var(--dim)]">
              Prices in USD. Payment and delivery happen in a Discord ticket. No
              card details go through this site.
            </p>
          </div>
        </section>

        {/* How to buy */}
        <section id="how-to-buy" className="on-paper bg-[var(--paper)] text-[var(--paper-ink)]">
          <div className="wrap py-16 sm:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <div data-reveal>
                <p className="sec-index !text-[#b01d28]">04 / How to buy</p>
                <h2 className="mt-4 font-display text-[clamp(2.3rem,4.8vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
                  Four steps. One ticket.
                </h2>
                <p className="mt-4 max-w-md leading-relaxed text-[var(--paper-muted)]">
                  No checkout on this page. Every order runs through the Skully
                  Discord, so your key, download, and setup help all come from
                  the same place.
                </p>
                <a
                  href={DISCORD_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark mt-7"
                >
                  Open a ticket in Discord
                </a>
                <TermsNote className="mt-4" tone="paper" />
              </div>

              <ol
                className="grid gap-px overflow-hidden rounded-[8px] border border-[#101114]/15 bg-[#101114]/15 sm:grid-cols-2"
                data-reveal
                data-delay="1"
              >
                {BUY_STEPS.map((step, index) => (
                  <li key={step.title} className="buy-card">
                    <span className="font-data text-xs font-medium text-[#b01d28]">
                      Step 0{index + 1}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--paper-muted)]">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Setup */}
        <section id="setup" className="py-20 sm:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <p className="sec-index" data-reveal>
                05 / Download and setup
              </p>
              <h2
                className="mt-4 font-display text-[clamp(2.3rem,5vw,3.7rem)] font-extrabold leading-[0.96] tracking-[-0.035em]"
                data-reveal
              >
                From download to menu.
              </h2>
              <p
                className="mt-4 max-w-md leading-relaxed text-[var(--muted)]"
                data-reveal
              >
                Skully is a Windows panel that attaches its reader to the
                emulator and draws the menu over Free Fire.
              </p>
              <dl
                className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm"
                data-reveal
              >
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-data text-[0.7rem] uppercase tracking-[0.08em] text-[var(--dim)] pt-0.5">
                    OS
                  </dt>
                  <dd>Windows 10 or 11, 64-bit</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-data text-[0.7rem] uppercase tracking-[0.08em] text-[var(--dim)] pt-0.5">
                    Emulator
                  </dt>
                  <dd>BlueStacks N32 or MSI App Player 1 (Nougat 32-bit)</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-data text-[0.7rem] uppercase tracking-[0.08em] text-[var(--dim)] pt-0.5">
                    Game
                  </dt>
                  <dd>Free Fire, installed inside the emulator</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-data text-[0.7rem] uppercase tracking-[0.08em] text-[var(--dim)] pt-0.5">
                    Download
                  </dt>
                  <dd>Sent in your Discord ticket (no public link)</dd>
                </div>
                <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                  <dt className="font-data text-[0.7rem] uppercase tracking-[0.08em] text-[var(--dim)] pt-0.5">
                    Key format
                  </dt>
                  <dd className="font-data">SKLY-XXXXX-XXXXX-XXXXX</dd>
                </div>
              </dl>
            </div>

            <ol className="border-t border-[var(--line)]" data-reveal data-delay="1">
              {SETUP_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.6rem_1fr] gap-4 border-b border-[var(--line)] py-5 sm:grid-cols-[3.4rem_1fr] sm:gap-5 sm:py-6"
                >
                  <span className="pt-1 font-data text-sm text-[var(--accent-bright)]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-[0.95rem]">
                      {step.body}
                    </p>
                    {step.code && (
                      <code className="mt-3 inline-block max-w-full break-words rounded-[5px] border border-[var(--line)] bg-[var(--bg-2)] px-3 py-1.5 text-sm text-[var(--text)]">
                        {step.code}
                      </code>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="border-t border-[var(--line)] bg-[var(--bg-2)] py-20 sm:py-28"
        >
          <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
            <div data-reveal>
              <p className="sec-index">06 / FAQ</p>
              <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,3.7rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
                Straight answers.
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-[var(--muted)]">
                Something not covered here? Ask in the Discord before you buy.
              </p>
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost mt-6"
              >
                Ask in the Discord
              </a>
            </div>

            <div className="border-t border-[var(--line)]" data-reveal>
              {FAQS.map((item, index) => (
                <details key={item.question} className="faq border-b border-[var(--line)]" open={index === 0}>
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
