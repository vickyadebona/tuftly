import { APP_NAME, CONTACT_EMAIL } from "@/lib/config";
import { Eyebrow, Footer, Nav, SECTION } from "./Landing";

// Written from what the code actually saves and sends. If you add analytics, an AI
// feature, payments or anything else that collects or shares data, update this page too.
const UPDATED = "December 15, 2026";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-pixel text-2xl font-bold text-ink">{title}</h2>
      <div className="flex flex-col gap-3 leading-relaxed text-ink">{children}</div>
    </section>
  );
}

const list = "flex list-disc flex-col gap-2 pl-6";

export function Privacy() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-sky px-5 py-12 sm:px-6">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
            <Eyebrow>Privacy</Eyebrow>
            <h1 className="font-pixel text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              What {APP_NAME} keeps about you
            </h1>
            <p className="text-lg text-ink-soft">
              The short version: only what&apos;s needed to save your practice. No ads, no analytics, and we
              don&apos;t sell your information.
            </p>
            <p className="text-sm text-ink-soft">Last updated {UPDATED}</p>
          </div>
        </section>

        <div className={SECTION}>
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-10">
            <Block title="If you don't sign in">
              <p>
                Your name or guest profile, your progress, your pitch and your voice interview transcripts are saved in
                your own browser. We don&apos;t receive them.
              </p>
            </Block>

            <Block title="If you sign in">
              <p>So your practice can follow you between devices, we save:</p>
              <ul className={list}>
                <li>your email address;</li>
                <li>the name you give Bobbin;</li>
                <li>
                  your progress: lessons and drills you&apos;ve done, where you left off, how you rated yourself, practice days, rest
                  days and whether you&apos;ve seen the tour;
                </li>
                <li>
                  your pitch, including anything you type or paste into it, such as a job description or details
                  about your work.
                </li>
              </ul>
              <p>
                If you use Google, Google also shares your name, email address and profile picture link with our
                sign-in service. We don&apos;t get your Google password or anything else in your Google account.
              </p>
              <p>
                Please leave out anything confidential, like a former employer&apos;s private information, from
                your pitch.
              </p>
            </Block>

            <Block title="What isn't saved">
              <p>
                Answers you type or say during lessons, practice and interviews aren&apos;t sent to us, and we
                don&apos;t save audio or video. Voice interviews keep a transcript of your answers in your browser
                only, up to the latest 20. You can delete or download each one.
              </p>
            </Block>

            <Block title="Your microphone">
              <p>
                Voice interviews use your microphone, only if you allow it. Your browser turns your voice into
                text. Some browsers, including Chrome and Safari, may send the audio to their maker to do that.
              </p>
            </Block>

            <Block title="Who handles it">
              <ul className={list}>
                <li>
                  <strong>Supabase</strong> runs sign-in, sends the sign-in emails and stores your saved data, on
                  servers in the United States.
                </li>
                <li>
                  <strong>Vercel</strong> hosts the website.
                </li>
                <li>
                  <strong>Google</strong>, only if you choose to sign in with it.
                </li>
              </ul>
              <p>
                Like most websites, the hosting and sign-in services log technical details such as your IP address
                and browser, to keep things running and secure. We don&apos;t share your information with anyone
                else, unless the law requires it.
              </p>
            </Block>

            <Block title="Cookies and browser storage">
              <p>
                We use your browser&apos;s storage to keep your profile, progress, pitch and small choices like your
                tea, and a cookie to keep you signed in. There are no advertising or tracking cookies. We don&apos;t track you across other websites, so a &quot;Do Not Track&quot; signal from your browser doesn&apos;t change anything.
              </p>
            </Block>

            <Block title="Your choices">
              <ul className={list}>
                <li>You can use {APP_NAME} without signing in.</li>
                <li>&quot;Start over with a new role&quot; clears your pitch.</li>
                <li>
                  Logging out keeps your name, progress, pitch and transcripts in that browser. On a shared device, clear the site&apos;s data in
                  your browser settings afterward.
                </li>
                <li>
                  To get a copy of your saved data, correct it or have your account deleted,{" "}
                  {CONTACT_EMAIL ? (
                    <>
                      email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-teal-deep underline">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </>
                  ) : (
                    "contact us. [A contact address goes here before this page is published.]"
                  )}
                </li>
              </ul>
              <p>We keep your saved data until you ask us to delete it.</p>
            </Block>

            <Block title="Children">
              <p>{APP_NAME} isn&apos;t meant for children under 13.</p>
            </Block>

            <Block title="Changes">
              <p>If what we collect changes, we&apos;ll update this page and the date at the top.</p>
            </Block>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
