import { setRequestLocale } from "next-intl/server";
import { pageMetadata } from "../../../../lib/seo";

/* The address given to app stores. English only, like the posts. */
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/tuktuk-rush/privacy",
    title: "Tuktuk Rush privacy policy",
    description:
      "Tuktuk Rush: Bangkok collects no personal information. What the game saves on your phone, and how to delete it.",
    translated: false,
  });
}

export default async function TuktukRushPrivacyPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <article className="fade-in post-wrap" lang="en">
      <p className="post-pub-date">
        Last updated <time dateTime="2026-12-26">26 December 2026</time>
      </p>
      <div className="prose">
        <h1>Tuktuk Rush privacy policy</h1>
        <p>
          This policy covers the mobile game Tuktuk Rush: Bangkok, published by
          Riz1 Games. The game does not collect or share any personal
          information. It has no accounts, no ads and no analytics, and it works
          offline.
        </p>
        <h2>What stays on your phone</h2>
        <p>
          Your progress, scores and settings are saved on your phone. If backup
          is turned on in your phone’s settings, Android may include them in the
          backup it keeps in your own Google account. We cannot see that backup.
        </p>
        <h2>Motion sensor</h2>
        <p>
          The game reads your phone’s motion sensor to steer when you tilt. The
          readings are used only while you play, and are not saved or sent
          anywhere.
        </p>
        <h2>Deleting your data</h2>
        <p>
          To delete everything the game has saved, clear its storage in your
          phone’s settings or uninstall it.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy:{" "}
          <a href="mailto:support@riz1.dev">support@riz1.dev</a>
        </p>
      </div>
    </article>
  );
}
