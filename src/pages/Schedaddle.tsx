import {
  CardGrid,
  Callout,
  CaseStudyFoot,
  Compact,
  CaseStudyHero,
  ComparisonTable,
  Figure,
  Gallery,
  Prose,
  Section,
  Stats,
} from "../components/case-study";

// Captured from the live app's public demo team, so the page shows what a
// reader finds when they open it.
import landingImg from "../assets/schedaddle-app-landing.jpg";
import editImg from "../assets/schedaddle-app-edit.jpg";
import pollImg from "../assets/schedaddle-app-newpoll.jpg";
import swapImg from "../assets/schedaddle-app-swap.jpg";
import weekImg from "../assets/schedaddle-app-myweek.jpg";
import bookImg from "../assets/schedaddle-app-book.jpg";
import teamsImg from "../assets/schedaddle-app-teams.jpg";

const APP = "https://schedaddle-smoky.vercel.app/";
const FIGMA = "https://www.figma.com/design/fGiV23UznJOeMfHrsKR7J2/Schedaddle---Web-App-Design";

const findings = [
  { title: "Double entry", text: "The same availability gets typed into more than one tool. It was the pain people named most." },
  { title: "Constant changes", text: "The hard part isn't building a schedule. It's managing the changes after it's posted." },
  { title: "Fragmented tools", text: "Spreadsheets, When2Meet, texts and paper, and no one sure which version is current." },
  { title: "Buried updates", text: "The schedule goes in the group chat and disappears under newer messages." },
];

const comparison: [string, string, string][] = [
  ["Availability", "Entered again for every poll and booking", "Saved once, then used by polls and booking links"],
  ["Polls", "Everyone counts the same", "Mark someone required and their time weighs more"],
  ["Shift swaps", "Settled by group text", "Teammate and manager both approve, on the record"],
  ["Announcements", "Lost in message threads", "Posts that stay put"],
  ["Outside bookings", "Back-and-forth messages", "A public link that only offers open times"],
];

export function Schedaddle() {
  return (
    <Compact>
      <main>
        <CaseStudyHero
          kicker="Case study · Live web app"
          title="Schedaddle"
          lede="Availability, shifts, swaps and announcements in one place, so small teams stop running their week from a group chat."
          meta={[
            ["My role", "Product lead, team of five"],
            ["Timeline", "January to December 2026"],
            ["Tools", "Figma, Next.js, TypeScript, Supabase"],
          ]}
          links={[
            { label: "Try the live app", href: APP },
            { label: "Figma design file", href: FIGMA },
          ]}
        />

        <Section heading="Stop texting your team">
          <Figure
              src={landingImg}
              alt="The live Schedaddle home page, with a week grid for creating a scheduling link without an account"
              caption="The live home page: mark your times, copy the link, no sign-up"
            />
          <Prose>
            Small teams already have scheduling tools. They have too many, and none of them talk to each other. Schedaddle lets a group find a time without anyone making an account, and lets a team build shifts from the availability people actually gave.
          </Prose>
          <Prose>
            I led product on a five-person team and wrote code too. I built the landing page, the guest scheduling page, typed time entry, team defaults, and requests for a time when nothing is open.
          </Prose>
        </Section>

        <Section heading="What 18 interviews told us">
          <Prose>
            We interviewed small business owners, student leaders, field operations managers and university staff.
          </Prose>
          <CardGrid items={findings} />
          <div className="mt-10">
          <Prose>
            One warning shaped everything after it: if the tool is hard for frontline staff, they won't use it. So answering a poll takes a link and a name. That's all.
          </Prose>
          </div>
        </Section>

        <Section heading="Enter your availability once">
          <Figure
              src={editImg}
              alt="The Edit Availability screen, with a week grid to drag across and a panel for typing times by day"
              caption="Drag across the grid, or type the times instead"
            />
          <Prose>
            This is the screen everything else depends on. Your hours are saved once, then polls and booking links read the same record.
          </Prose>
          <Prose>
            Typing is a full alternative to dragging, not a backup. Drag selection shuts out anyone using a keyboard or a screen reader.
          </Prose>
        </Section>

        <Section heading="Some people have to be there">
          <Figure
              src={pollImg}
              alt="The Create Availability Poll screen, with each teammate marked as optional"
              caption="Set the week, the slot size, and who has to be there"
            />
          <Prose>
            In When2Meet, everyone counts the same. Here an organizer can mark someone as required, and their time weighs more in the result.
          </Prose>
        </Section>

        <Section heading="A swap needs two yeses">
          <Gallery>
            <Figure
              src={swapImg}
              alt="The Shift Swap screen, with the team schedule beside three numbered steps"
              caption="Pick the shifts, give a reason, send for approval"
            />
            <Figure
              src={weekImg}
              alt="The My Week screen showing two shifts in the week of December 14"
              caption="Your shifts and bookings in one week"
            />
          </Gallery>
          <div className="mt-10">
          <Prose>
            The hard part of a swap isn't editing the calendar. It's getting everyone to agree and having a record that they did. Nothing changes until your teammate and your manager both approve.
          </Prose>
          </div>
        </Section>

        <Section heading="We cut the chat feature we planned to build">
          <Callout label="The decision">
            Messaging was in our original plan. The interviews changed that: people already had a group chat. Their
            problem was updates getting buried in it. We built announcements instead.
          </Callout>
          <Stats
            items={[
              { figure: "50 to 40", label: "Engineering days for the MVP" },
              { figure: "20%", label: "Less development time" },
            ]}
          />
          <Prose>
            The trade-off is real: there are no two-way conversations in the app, and no read receipts. Back-and-forth stays in the chat people already use.
          </Prose>
        </Section>

        <Section heading="For people outside the team, too">
          <Gallery>
            <Figure
              src={bookImg}
              alt="A public booking page offering four open times on December 28"
              caption="A booking link only offers times that are open"
            />
            <Figure
              src={teamsImg}
              alt="The Teams screen, listing members, their roles and what each role can do"
              caption="Your role says exactly what you can and can't do"
            />
          </Gallery>
          <div className="mt-10">
          <Prose>
            A booking page never says why a time is taken. If a connected calendar can't be checked, those times are hidden rather than risking a double booking.
          </Prose>
          </div>
        </Section>

        <Section heading="What changed for a team">
          <ComparisonTable headings={["Job", "Before", "In Schedaddle"]} rows={comparison} />
        </Section>

        <Section heading="What I'd measure next">
          <Prose>
            The app is live, but I don't have usage results yet. These are targets, not outcomes: at least 80% of people answer a poll before its deadline, and a guest adds their availability in under a minute.
          </Prose>
          <Prose>
            The number I care about most is conflict-free schedules published per active team, per week. If teams are still scheduling in the group chat, it isn't working yet.
          </Prose>
        </Section>

        <CaseStudyFoot nextLabel="Next: DIG Magazine" nextTo="/work/dig" />
      </main>
    </Compact>
  );
}
