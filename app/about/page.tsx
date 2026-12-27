export const metadata = { title: "About" };
import Image from "next/image";
export default function About() {
  return (
    <main>
      {/* YOUR TURN start about-body */}
<h1>About</h1>
<Image
  src="/me.jpg"
  alt="Saba Raza"
  width={320}
  height={320}
/>
<div className="about-text">
  <p>
    I was building my iTask app when I noticed that saved tasks
    disappeared after refreshing the browser.
  </p>

  <p>
    I checked how React state worked and investigated why the
    tasks were not staying on the page.
  </p>

  <p>
    I learned that I needed to save the tasks in the browser's
    localStorage.
  </p>

  <p>I added a save hook to store the tasks.</p>

  <p>
    Now my tasks remain available even after refreshing the page.
  </p>
  <p>
  I am looking for a junior full-stack developer role starting in January 2027.
</p>

<a href="mailto:razasaba86@gmail.com">Email me</a>
</div>
{/* YOUR TURN end about-body */}
    </main>
  );
}
