import {
  BARLOW_CONDENSED,
  CardGrid,
  Callout,
  CaseStudyFoot,
  CaseStudyHero,
  Compact,
  ComparisonTable,
  Figure,
  Gallery,
  Prose,
  Section,
  Stats,
  Video,
} from "../components/case-study";

import adVideo from "../assets/used-car-scout/ad.mp4";
import adPoster from "../assets/used-car-scout/ad-poster.jpg";
import reportImg from "../assets/used-car-scout/report.jpg";
import scoutAnswerImg from "../assets/used-car-scout/scout-answer.jpg";
import practiceReplyImg from "../assets/used-car-scout/practice-reply.jpg";
import practiceFeedbackImg from "../assets/used-car-scout/practice-feedback.jpg";
import viewingStepImg from "../assets/used-car-scout/viewing-step.jpg";
import viewingResultImg from "../assets/used-car-scout/viewing-result.jpg";
import afterYouBuyImg from "../assets/used-car-scout/after-you-buy.jpg";

const APP = "https://usedcarscout.lovable.app";

const scout = [
  {
    title: "Answers in plain English",
    text: 'Ask anything, from "what\'s a CVT?" to "should the recalls worry me?" One to three sentences, then two or three follow-up questions to tap.',
  },
  {
    title: "Writes to the seller",
    text: "Drafts polite messages asking for records or a lower price, with a Copy button to paste straight into Marketplace.",
  },
  {
    title: "Plays the seller",
    text: "Pick a scenario and a friendly or pushy seller. When you end it, Scout says what you did well, one thing to try, and a stronger phrase.",
  },
  {
    title: "Coaches you at the car",
    text: "Viewing mode walks you through ten checks made for this exact car, then lists what to ask about anything that felt off.",
  },
];

const decisions = [
  {
    title: "Real data first",
    text: 'Every claim comes from NHTSA or fueleconomy.gov and shows its source. Everything else is labeled "Estimate."',
  },
  {
    title: "Tap, don't type",
    text: "Tapping a row opens Scout's short answer and 2 to 3 follow-up questions. Typing is the backup.",
  },
  {
    title: "No mechanic required",
    text: "The app helps her check the car herself. It never tells her she must pay for an inspection.",
  },
  {
    title: "Screenshots are never stored",
    text: "Marketplace screenshots show seller names and phone numbers, so they're read and thrown away.",
  },
];

const cuts: [string, string][] = [
  ["Accounts", "No sign-up means a report in under 30 seconds"],
  ["Carfax-style history", "Paid data; NHTSA's records are free and real"],
  ["Voice and a native app", "30 hours; the web works on the phone she brings to the viewing"],
];

// The app's own six steps, in its order. Numbered because they are one.
const afterYouBuy = [
  "Get the title and a bill of sale",
  "Insure it before you drive away",
  "Register and pay sales tax",
  "Fix open recalls for free",
  "Do a first service",
  "Set up a simple car file",
];

export function UsedCarScout() {
  return (
    <Compact>
      <main>
        <CaseStudyHero
          kicker="Case study · Solo build"
          title="Lovable SheBuilds - Used Car Scout"
          lede="See what a used car will really cost before you buy it. I built it solo in about 30 hours for SheBuilds by Lovable."
          meta={[
            ["My role", "Product Manager, solo build"],
            ["Timeline", "October 2026"],
            ["Tools", "Lovable, Figma, NHTSA data"],
          ]}
          links={[{ label: "Try the live app", href: APP }]}
        />

        <div className="px-5 sm:px-8 -mt-4 mb-4">
          <Video src={adVideo} poster={adPoster} caption="The Used Car Scout ad" />
        </div>

        <Section heading="I bought my first car with no one to ask">
          <Callout label="Why I built it">
            "I bought my first car with no one to ask, and no money for a mechanic."
          </Callout>
          <Prose>
            It's for first-time buyers, young women and newcomers to the US, buying a $5k to $15k car from a private
            seller. They worry about being talked down to or scammed, and can't afford a $3,000 repair in year one, or a
            mechanic's inspection.
          </Prose>
          <Prose>
            Paste a Facebook Marketplace or Craigslist listing, or a screenshot, and get a report grounded in real NHTSA
            data. Scout, a car-savvy friend, answers the questions.
          </Prose>
          <Figure
            src={reportImg}
            alt="A Used Car Scout report on a 2014 Nissan Altima: Scout's take, a low risk meter, a $15,540 three-year cost and a $4,500 opening offer"
            caption="The report: Scout's take, the real 3-year cost and a fair offer"
          />
        </Section>

        <Section heading="Scout is the friend I didn't have">
          <Prose>
            Scout is the voice of the whole product: a car-savvy friend who knows everything in the report. Warm, calm
            and direct, like an older sibling who knows cars, and it assumes you're smart, just new to cars.
          </Prose>
          <CardGrid items={scout} />
          <div className="mt-10">
            <Prose>
              It never invents a complaint count or a price, labels every estimate, and says "I'm not sure" rather than
              guess. It never pushes you to buy or walk away, and it flags warning signs like a seller asking for a
              gift-card deposit.
            </Prose>
          </div>
          <Gallery>
            <Figure
              src={scoutAnswerImg}
              alt="Ask Scout answering what to check before paying for the car, with three follow-up questions underneath"
              caption="Ask Scout: a real answer, then questions to tap"
            />
            <Figure
              src={practiceReplyImg}
              alt="Practice mode, with Scout playing a friendly seller who pushes back on a $3,150 offer"
              caption="Practice mode: Scout plays the seller"
            />
          </Gallery>
          <Figure
            src={practiceFeedbackImg}
            alt="Scout's practice feedback: what you did well, one thing to try, and a stronger phrase to use"
            caption="After practice: what you did well, one thing to try, a stronger phrase"
          />
        </Section>

        <Section heading="Another app already did price checks">
          <Prose>
            Avturo helps confident buyers get a better deal. Used Car Scout helps first-time buyers buy safely, with no
            money for a mechanic and no one to ask. That made Viewing mode a must-have: a step-by-step check at the car,
            made for that exact car.
          </Prose>
          <Gallery>
            <Figure
              src={viewingStepImg}
              alt="Viewing mode step 3 of 10, Start it cold, with Looks fine, Not sure, Problem and Skip buttons"
              caption="One check at a time, at the car"
            />
            <Figure
              src={viewingResultImg}
              alt="The finished Viewing mode summary: 9 fine, 1 not sure, 0 problems, and a question to copy for the seller"
              caption="The summary, with questions to copy"
            />
          </Gallery>
        </Section>

        <Section heading="It doesn't stop at the sale">
          <Prose>
            Most car tools stop once you've bought. For a newcomer, the confusing part comes next, so After you buy is
            your first week as a car owner, in six steps.
          </Prose>
          <ol className="max-w-2xl border-t border-border my-8">
            {afterYouBuy.map((step, i) => (
              <li key={step} className="flex items-baseline gap-5 py-4 border-b border-border">
                <span className="text-2xl font-bold leading-none text-brand w-6 shrink-0" style={BARLOW_CONDENSED}>
                  {i + 1}
                </span>
                <span className="text-base text-foreground" style={{ fontWeight: 300 }}>
                  {step}
                </span>
              </li>
            ))}
          </ol>
          <Figure
            src={afterYouBuyImg}
            alt="The After you buy page, with drawings of a certificate of title and a bill of sale"
            caption="Step one shows what a title and a bill of sale look like"
          />
        </Section>

        <Section heading="Four decisions">
          <CardGrid items={decisions} />
        </Section>

        <Section heading="What changed once people used it">
          <Prose>
            56 people used it in the first month. An early version imported listings by link, and only 60% of listing
            checks were finished. I replaced links with pasted text and screenshots, and completion rose to 85%.
          </Prose>
          <Stats
            items={[
              { figure: "56", label: "Users in the first month" },
              { figure: "60% to 85%", label: "Listing checks finished, after replacing link imports" },
            ]}
          />
          <Prose>
            People also told me they were worried about aggressive sellers. That's why practice mode lets you choose a
            friendly or a pushy one.
          </Prose>
          <Prose>
            These numbers show people using the app, not whether they bought a better car. I don't have a controlled way
            to measure that yet.
          </Prose>
        </Section>

        <Section heading="What I cut">
          <ComparisonTable headings={["Cut", "Why"]} rows={cuts} />
        </Section>

        <Section heading="What's next">
          <Prose>
            Expand translation so more first-time buyers can use Scout in their own language, and test it with a
            wider group of real buyers. I'd also ask people after a chat whether they feel ready to talk to a seller,
            because that's the outcome I care about most.
          </Prose>
        </Section>

        <CaseStudyFoot nextLabel="Next: Real Together" nextTo="/work/real-together" />
      </main>
    </Compact>
  );
}
