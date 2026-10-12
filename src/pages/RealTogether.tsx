import {
  CardGrid,
  Callout,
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
import completedLaterImg from "../assets/real-together/completed-later.jpg";

const PROTOTYPE = "https://real-together.vercel.app/";
const FIGMA = "https://www.figma.com/design/5YVAdQwniGI4c15NnduwlI";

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

const states = [
  {
    src: nobodyPostedImg,
    alt: "Sam's solo post with the line no one you tagged posted this time, your bereal is still up",
    caption: "frame never completes",
  },
  {
    src: completedLaterImg,
    alt: "A together card with a banner saying a friend posted 3 h later and the post is a together now",
    caption: "completed later",
  },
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
    <main>
      <CaseStudyHero
        kicker="Case study · BeReal feature concept"
        title="Real Together"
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
        <Prose>You're sam. Tap demo controls to decide what your friends do.</Prose>
        <LivePrototype src={PROTOTYPE} title="Real Together prototype" caption="The live prototype" />
      </Section>

      <Section heading="Four decisions">
        <CardGrid items={decisions} />
      </Section>

      <Section heading="The failure state got the most attention">
        <Prose>
          The incomplete frame is the most common outcome, not an edge case. So the failure copy is the screen that
          decides whether the feature feels generous or nagging.
        </Prose>
        <Callout label="The failure copy">"no one you tagged posted this time. your bereal is still up."</Callout>
        <Prose>
          No retry. No reminder. And because a late post still stitches, your BeReal can quietly become a together
          hours after you closed the app.
        </Prose>
        <Frames items={states} />
      </Section>

      <Section heading="Then I put it in front of people">
        <Prose>A 6-person focus group and 9 anonymous survey responses. Small, so I read it as direction, not proof.</Prose>
        <Stats
          items={[
            { figure: "5 of 9", label: "Would post that day if a quiet friend tagged them" },
            { figure: "7 of 9", label: "Found nobody posting a bit disappointing, but okay" },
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
        </div>
      </Section>

      <Section heading="What I would change">
        <Prose>
          The together card has to show that both people chose to post. Testing found that, and it is the first thing
          I would fix.
        </Prose>
        <Prose>
          I would define the posting window precisely. I never wrote down when the window closes, and drawing the
          screens is what exposed the gap.
        </Prose>
      </Section>

      <CaseStudyFoot nextLabel="Next: Schedaddle" nextTo="/work/schedaddle" />
    </main>
  );
}
