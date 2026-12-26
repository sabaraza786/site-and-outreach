import VarChip from "../../components/VarChip";

export const metadata = { title: "Style" };

const SIZES = ["--size--1", "--size-0", "--size-1", "--size-2", "--size-3"];
const SPACES = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7"];
const COLOURS = ["--bg", "--ink", "--muted", "--accent"];
const OTHER = ["--measure", "--leading", "--border-width", "--focus-width", "--font-body"];

// YOUR TURN start decisions
// Chapter 2.13. Write your four decisions. Each has a choice, a reason and what you rejected.

const decisions: { title: string; choice: string; reason: string; rejected: string }[] = [
  {
    title: "Type",
    choice: "Lora with regular (400) and bold (700) weights.",
    reason: "I chose Lora because its serif style provides a comfortable reading experience and clear headings without using multiple typefaces.",
    rejected: "I rejected using multiple typefaces because one consistent font keeps the design simple.",
  },
  {
    title: "Space",
    choice: "Seven spacing steps.",
    reason: "I chose seven spacing steps to keep small gaps inside project details and larger gaps between portfolio sections.",
    rejected: "I rejected using too few spacing values because they would limit layout flexibility.",
  },
  {
    title: "Colour",
    choice: "Palette A (Green paper).",
    reason: "Its accent colour #17604a has a contrast ratio of 6.60:1 against the background, making the main heading easy to distinguish.",
    rejected: "I rejected other palettes because I preferred the Green paper colour combination.",
  },
 
 {
    title: "A thing only I would have",
    choice: "My personal experience of fixing the iTask localStorage problem.",
    reason: "In content/site.md, I wrote: \"Adding a save hook fixed the issue so tasks now stay on the screen permanently.\" This shows a real problem I faced and solved while building my project.",
    rejected: "I rejected generic developer descriptions because this experience comes from my own coding journey.",
  },
];

// YOUR TURN end decisions

export default function StylePage() {
  return (
    <main>
      <h1>Style</h1>
      <p>Every variable this site is built from, shown as it is used. A red chip says a value is missing.</p>

      <section aria-labelledby="sizes-heading">
        <h2 id="sizes-heading">Sizes</h2>
        {SIZES.map((name) => (
          <div key={name} style={{ fontSize: `var(${name})` }}>
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="space-heading">
        <h2 id="space-heading">Spacing</h2>
        {SPACES.map((name) => (
          <div key={name} className="space-row">
            <VarChip name={name} />
            <div className="space-bar" style={{ width: `var(${name})` }} />
          </div>
        ))}
      </section>

      <section aria-labelledby="colour-heading">
        <h2 id="colour-heading">Colour</h2>
        {COLOURS.map((name) => (
          <div key={name} className="swatch-row">
            <div className="swatch" style={{ background: `var(${name})` }} />
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="other-heading">
        <h2 id="other-heading">Width, line height, borders and typeface</h2>
        {OTHER.map((name) => (
          <p key={name}>
            <VarChip name={name} />
          </p>
        ))}
      </section>

      <section aria-labelledby="decisions-heading">
        <h2 id="decisions-heading">Four decisions</h2>
        {decisions.map((decision) => (
          <article key={decision.title} className="card" data-decision>
            <h3>{decision.title}</h3>
            <p>
              <span className="label">Choice</span> {decision.choice}
            </p>
            <p>
              <span className="label">Reason</span> {decision.reason}
            </p>
            <p>
              <span className="label">Rejected</span> {decision.rejected}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
