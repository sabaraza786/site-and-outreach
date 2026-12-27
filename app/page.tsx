import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>
  I’m Saba, a Full Stack Developer who builds web applications using the MERN stack.
</h1>

<p>
  I’m looking for a junior full-stack developer role starting in January 2027.
</p>

<a href="mailto:razasaba86@gmail.com">
  razasaba86@gmail.com
</a>
      {/* YOUR TURN end home-hero */}
      {/* YOUR TURN start project-cards */}
  
<h2>Projects</h2>

<ul>
  {projects.map((p) => (
    <li key={p.title}>
      <h3>{p.title}</h3>
      <p>{p.what}</p>
      <p>{p.why}</p>
      <p>{p.result}</p>

      {p.link ? (
        <a href={p.link}>Open {p.title}</a>
      ) : (
        <p>{p.noLinkReason}</p>
      )}
     
    </li>
  ))}
</ul>

      {/* YOUR TURN end project-cards */}
    </main>
  );
}
