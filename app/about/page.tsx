export const metadata = { title: "About" };

export default function About() {
  return (
    <main>
      {/* YOUR TURN start about-body */}
<h1>About</h1>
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
</div>
{/* YOUR TURN end about-body */}
    </main>
  );
}
