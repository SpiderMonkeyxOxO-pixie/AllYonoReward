import type { Metadata } from "next";
import Link from "next/link";
import { StaticPageShell } from "@/components/layout/StaticPageShell";
import { DisclaimerBox } from "@/components/ui/DisclaimerBox";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const LAST_UPDATED = "2026-12-23";

export const metadata: Metadata = buildMetadata({
  title: "Legal Status of Yono-Style Games in India",
  description: "General, non-legal-advice information on the Promotion and Regulation of Online Gaming Act, 2025, which has banned online money games across India since 1 May 2026.",
  path: "/legalities",
});

export default function LegalitiesPage() {
  return (
    <StaticPageShell
      title="Legalities"
      crumbName="Legalities"
      crumbPath="/legalities"
      lastUpdated={LAST_UPDATED}
      intro="This page provides general, non-exhaustive background information. It is not legal advice and has not been verified by qualified legal counsel."
    >
      <DisclaimerBox title="This is not legal advice">
        Online money games have been banned across India since 1 May 2026, whether they rely on skill or chance.
        {" "}{siteConfig.name} does not provide legal conclusions about any specific game. For advice on a specific
        platform or activity, consult a qualified legal professional.
      </DisclaimerBox>

      <section>
        <h2>The National Law Since 1 May 2026</h2>
        <p>
          The Promotion and Regulation of Online Gaming Act, 2025 received presidential assent on 22 August 2025.
          The Act and the Online Gaming Rules, 2026 came into force on 1 May 2026. Together they ban online money
          games across India, whether the game relies on skill or chance, and they make advertising such games an
          offence. The ban is national: it does not vary from state to state.
        </p>
      </section>

      <section>
        <h2>Why Classification Matters</h2>
        <p>
          Games referenced in this directory may be social/free-to-play games, e-sports, or games played for real
          money. A game played for real money is an online money game and falls under the ban described above.
        </p>
      </section>

      <section>
        <h2>Our Classification Fields</h2>
        <p>
          Each game page includes a classification field (Social Game, E-sport, Online Money Game, Unclear, or Not
          Yet Verified). Unless a page states otherwise, treat this field as an administrative starting point, not
          an independently verified legal determination.
        </p>
      </section>

      <section>
        <h2>What This Means for This Site</h2>
        <p>
          Pages on {siteConfig.name} explain how rewards and bonuses are described. They are not an invitation to
          deposit money or to play any online money game. For what happened to balances held in money-game apps,
          see{" "}
          <Link
            href="/blog/bonus-and-deposit-balances-after-gaming-ban"
            className="font-semibold text-brand-gold-dark hover:underline"
          >
            deposit and bonus balances after the ban
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Related Pages</h2>
        <p>
          See also our{" "}
          <Link href="/responsible-gaming" className="font-semibold text-brand-gold-dark hover:underline">
            Responsible Gaming
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer" className="font-semibold text-brand-gold-dark hover:underline">
            Disclaimer
          </Link>{" "}
          pages.
        </p>
      </section>
    </StaticPageShell>
  );
}
