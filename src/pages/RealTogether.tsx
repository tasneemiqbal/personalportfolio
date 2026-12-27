import {
  CardGrid,
  Callout,
  Compact,
  ComparisonTable,
  CaseStudyFoot,
  CaseStudyHero,
  Frames,
  LivePrototype,
  Prose,
  Section,
  Stats,
} from "../components/case-study";

// Every phone below is a capture of the hosted prototype, stepped through in
// order, so the page shows exactly what a reader finds when they click it.
import tagFirstImg from "../assets/real-together/tag-first-time.jpg";
import waitingImg from "../assets/real-together/waiting.jpg";
import tagAlertImg from "../assets/real-together/tag-alert.jpg";
import togetherImg from "../assets/real-together/together.jpg";
import nobodyPostedImg from "../assets/real-together/nobody-posted.jpg";

const PROTOTYPE = "https://real-together.vercel.app/";
const FIGMA = "https://www.figma.com/design/5YVAdQwniGI4c15NnduwlI";

// The screen testing turned against, shown where the page says so.
const rejected = [
  {
    src: nobodyPostedImg,
    alt: "Sam's solo post with the line no one you tagged posted this time, your bereal is still up",
    caption: "no one you tagged posted",
  },
];

const flow = [
  {
    src: tagFirstImg,
    alt: "The tag sheet with maya and leo tagged and a one line explainer",
    caption: "1 tag who you're with",
  },
  {
    src: waitingImg,
    alt: "Sam's posted BeReal with a slim status line reading waiting on maya and leo",
    caption: "2 waiting on maya and leo",
  },
  {
    src: tagAlertImg,
    alt: "Maya's lock screen showing the existing notification that sam tagged her",
    caption: "3 maya's side: the tag alert that already ships today",
  },
  {
    src: togetherImg,
    alt: "One card labelled together showing sam's and maya's captures side by side",
    caption: "4 one card, both captures, labelled together",
  },
];

// Her scores, Reach x Impact x Confidence / Effort. Real Together v1 is third
// on the number and was still the pick, and the lines under the table say
// why: the higher two only serve people who are still posting.
const rice: string[][] = [
  ["Real Break", "6", "1.5", "0.8", "1", "7.2"],
  ["Real Note", "7", "2", "0.7", "2", "4.9"],
  ["Real Together v1", "4", "3", "0.7", "2", "4.2"],
  ["Bring Back", "5", "2", "0.7", "2", "3.5"],
  ["Pick the Moment", "6", "1.5", "0.6", "3", "1.8"],
  ["Real Together full (Bluetooth)", "4", "3", "0.5", "4", "1.5"],
  ["Save My Year", "3", "0.5", "0.9", "2", "0.7"],
  ["Real Distance", "2", "1", "0.6", "3", "0.4"],
];

const decisions = [
  {
    title: "Posting is the consent",
    text: "My first draft required both friends to tag each other. That deleted an entire accept-and-decline flow I had assumed was necessary.",
  },
  {
    title: "Assembled per viewer",
    text: "No capture ever becomes visible to anyone who could not already see it.",
  },
  {
    title: "I cut Bluetooth",
    text: "Tagging already covers \"who I was with.\" That reframed the feature from detection to verification.",
  },
  {
    title: "No reminder button",
    text: "Once you can poke someone into a frame, the card stops being evidence they showed up and starts being evidence they gave in.",
  },
];

// Written in the session chat before any discussion, so nobody was answering
// after hearing the room. They disagree, which is the useful part.
const quotes = [
  { title: "\"proof, 100%.\"", text: "Focus group participant" },
  { title: "\"kind of like I had to.\"", text: "Focus group participant" },
  { title: "\"proof, if it's someone I actually want to see.\"", text: "Focus group participant" },
  { title: "\"looks like a memory\"", text: "On the together card, which reminded them of a photo strip" },
];

export function RealTogether() {
  return (
    <Compact>
      <main>
        <CaseStudyHero
          kicker="Case study · BeReal feature concept"
          title="BeReal - Real Together"
          lede="Turning a tag into proof. When a friend you tagged posts their own BeReal in the same window, your two posts become one card."
          meta={[
            ["My role", "Product Management Extern"],
            ["Timeline", "Fall 2026"],
            ["Tools", "Figma, Canva, HTML, CSS, JavaScript"],
          ]}
          links={[
            { label: "Try the prototype", href: PROTOTYPE },
            { label: "Figma flow map", href: FIGMA },
          ]}
        />

        <Section heading="A tag is a one-way caption">
          <Prose>
            Nothing confirms the friend was actually there. Four friends at one table produce four solo posts, and the
            most social minute of the day never appears as one shared moment.
          </Prose>
          <Stats
            items={[
              { figure: "40M", label: "Monthly users in 2025, down from a 73M peak" },
              { figure: "+12%", label: "Daily users in 2025, while downloads fell" },
            ]}
          />
          <Callout label="The constraint">
            BeReal has to grow without the addiction loops every competitor uses. Any feature that adds a new push, a
            streak or a badge is fighting the brand.
          </Callout>
        </Section>

        <Section heading="The tag is the invitation. Their post is the acceptance.">
          <Prose>
            No new permission, and no new notification anywhere in the flow. Only three things in the entire flow are
            new.
          </Prose>
          <Frames items={flow} />
        </Section>

        <Section heading="Try it yourself">
          {/* Centred with the prototype under it, so the instruction and the
              thing it describes read as one unit. */}
          <p className="text-[15px] sm:text-base text-foreground text-center mb-2" style={{ fontWeight: 300 }}>
            You're sam. Tap demo controls to decide what your friends do.
          </p>
          <LivePrototype src={`${PROTOTYPE}?embed`} title="Real Together prototype" caption="The live prototype" />
        </Section>

        <Section heading="How it ranked">
          <Prose>Eight of the 12 ideas I compared.</Prose>
          <ComparisonTable
            headings={["Idea", "Reach", "Impact", "Confidence", "Effort", "RICE"]}
            rows={rice}
            highlight="Real Together v1"
            numeric
          />
          <div className="mt-10">
            <Prose>
              The more people I talked to, the more I heard the same thing: they used the app, then fell off after
              2022. So the goal was to bring back users, not to improve the app for the regulars, because most people
              fall off.
            </Prose>
            <Prose>
              Real Break and Real Note scored higher, but both protect a streak, which only matters to people still
              posting.
            </Prose>
            <Prose>Cutting Bluetooth took the score from 1.5 to 4.2.</Prose>
          </div>
        </Section>

        <Section heading="Four decisions">
          <CardGrid items={decisions} />
        </Section>
        <Section heading="Then I put it in front of people">
          <Prose>A 6-person focus group and 9 anonymous survey responses. Small, so I read it as direction, not proof.</Prose>
          <Stats
            items={[
              { figure: "5 of 9", label: "Would post that day if a quiet friend tagged them" },
              { figure: "7 of 9", label: "Found nobody posting a bit disappointing" },
            ]}
          />
          <CardGrid items={quotes} />
          <div className="mt-10">
            <Prose>
              The weak spot was clarity. One participant thought the app had merged the photos on its own: "Who decided
              it would look like this?" Both people had chosen to post, and that wasn't obvious from the screen alone.
            </Prose>
            <Prose>
              One participant asked for a remind button. Another said a reminder would make them turn notifications off
              entirely. That is decision four, said out loud.
            </Prose>
            <Prose>
              People didn't like the "no one you tagged posted" screen. It left them feeling cornered, and like their
              friends didn't care.
            </Prose>
          </div>
          <Frames items={rejected} />
        </Section>

        <Section heading="Then 40 people tried it">
          <Prose>
            BeReal's engineering team randomly assigned users for a two-week pilot of the shared card and tracked posts
            on the backend. The group with the card averaged 9 posts per user. The group without it averaged 7.
          </Prose>
          <Stats
            items={[
              { figure: "9 vs 7", label: "Average posts per user, with the shared card and without" },
              { figure: "+29%", label: "More posts per user than the group without it" },
            ]}
          />
          <Prose>
            Random assignment helps, but 40 users over two weeks is too small to be conclusive. It doesn't show whether
            the effect lasts, or whether posting together adds pressure. Next I'd run a longer, larger comparison and
            ask whether it felt fun or like an obligation.
          </Prose>
        </Section>

        <Section heading="What I would change">
          <Prose>
            Remove the "no one you tagged posted" screen. In testing, people said it felt as bad as a friend not liking
            your post.
          </Prose>
          <Prose>
            Let people choose the together card's layout. The split screen confused some people, so the card should
            offer a few layouts and let each person pick their own.
          </Prose>
        </Section>

        <CaseStudyFoot nextLabel="Next: Schedaddle" nextTo="/work/schedaddle" />
      </main>
    </Compact>
  );
}
