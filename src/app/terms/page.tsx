import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withBase } from "@/lib/paths";
import { DISCORD_INVITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Use | Skully",
  description:
    "Terms of Use for Skully: as-is software, use at your own risk, account bans are your own responsibility, no refunds for bans or game updates, one PC per key, and age rules.",
};

export default function TermsPage() {
  return (
    <div className="relative min-h-dvh bg-[var(--bg)] text-[var(--text)]">
      <SiteHeader />

      <main id="main-content" className="pb-20 pt-28 sm:pt-32">
        <div className="wrap">
          <div className="max-w-3xl">
            <p className="sec-index">User agreement</p>
            <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
              Terms of Use
            </h1>
            <p className="mt-4 font-data text-xs uppercase tracking-[0.08em] text-[var(--dim)]">
              Last updated: December 26, 2026
            </p>

            <div className="legal mt-10">
              <p>
                These Terms of Use (&quot;Terms&quot;) are an agreement between
                you and Skully (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;).
                They cover the Skully software, license keys, and this website.
                By buying a key or using Skully, you accept these Terms. If you
                do not agree, do not buy or use Skully.
              </p>

              <h2>1. What Skully is</h2>
              <p>
                Skully is a third-party software panel for Free Fire running on
                BlueStacks N32 or MSI App Player 1 on Windows. Skully is not
                affiliated with, endorsed by, or sponsored by Garena, Free Fire,
                BlueStacks, MSI, or Microsoft. All product names and trademarks
                belong to their owners.
              </p>

              <h2>2. Sold as is</h2>
              <p>
                This software is sold as is and as available. We make no
                promises or warranties of any kind, express or implied,
                including warranties of merchantability, fitness for a
                particular purpose, and non-infringement. We do not guarantee
                that Skully will work on your PC, that any feature will work as
                described, or that it will keep working after a Free Fire,
                emulator, or Windows update. We do not promise that Skully is
                undetected or that it will stay undetected. Use Skully only if
                you accept these risks.
              </p>

              <h2>3. Use at your own risk and account bans</h2>
              <p>
                You use Skully at your own risk. Third-party software like
                Skully breaks the Free Fire Terms of Service. Your account may
                be flagged, restricted, suspended, or banned, and you may lose
                access to your account, purchases, items, or progress. Any ban,
                flag, suspension, account loss, or other loss that comes from
                buying or using Skully is your own responsibility. To the
                fullest extent allowed by law, we are not liable for it.
              </p>

              <h2>4. No refunds for bans or broken features</h2>
              <p>
                All sales are final. We do not give refunds because your
                account was banned, flagged, or suspended, because you changed
                your mind, or because a Free Fire, emulator, or Windows update
                broke or changed a feature. If you are not sure whether Skully
                is right for you, ask in the Discord before you buy.
              </p>

              <h2>5. One PC per key, no sharing</h2>
              <p>
                Every license key is bound to the hardware ID (HWID) of the
                first PC that validates it. Keys are for one PC and one user
                only. You may not share, publish, resell, rent, or transfer your
                key. We may revoke any key that is shared, resold, or abused,
                without a refund.
              </p>

              <h2>6. Age</h2>
              <p>
                You must be 18 or older to buy or use Skully. If you are under
                18, you may use Skully only with the permission and involvement
                of a parent or legal guardian.
              </p>

              <h2>7. Changes and discontinuation</h2>
              <p>
                We may change, update, limit, or stop Skully, any feature, the
                license server, or these Terms at any time, without notice. We
                do not promise that Skully or any feature will stay available.
                When we update these Terms, the new version applies from the
                date it is posted on this page.
              </p>

              <h2>8. Limitation of liability</h2>
              <p>
                To the fullest extent permitted by law, our total liability for
                any claim related to Skully is limited to the amount you paid
                for your license key. We are not liable for indirect,
                incidental, special, or consequential damages, including lost
                accounts, lost items, lost time, or lost data.
              </p>

              <h2>9. Contact</h2>
              <p>
                Questions about these Terms or your key? Open a ticket in the
                Skully Discord.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3 border-t border-[var(--line)] pt-8">
              <a href={withBase("/#pricing")} className="btn btn-primary">
                Back to pricing
              </a>
              <a
                href={DISCORD_INVITE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Open a ticket in Discord
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
