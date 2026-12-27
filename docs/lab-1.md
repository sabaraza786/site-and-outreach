# Lab 1: the site

## Content checklist (chapter 2.4)

1. The home section has exactly two sentences.
2. Each project has What, Why and Result, and a link or a line starting "No link because".
3. The about story is one specific moment, not a list of traits.
4. The ask names one action and one way to reach you.
5. `grep -inE "todo|lorem|project 1|project 2|passionate|welcome to" content/site.md` prints nothing.
6. You can point at the line that proves each of the five above.

## Article outline (chapter 3.10)

- Title: a problem you had
- Problem: what you expected, what happened
- What I tried: two or three attempts, including failures, with the command or output
- What worked and why
- What I would do differently

## Three Questions

1. Does it carry information the visitor needs?
   Yes. My Home section tells visitors who I am, my MERN stack background, my iTask project, and the junior full-stack developer role I am looking for.

2. Can I say who it is for and why I chose it?
   Yes. iTask is for people who want to organize their daily tasks. I chose this project because relying on memory can make people forget tasks, and mixing completed tasks with pending ones can make task management confusing.

3. Does it come from my own content?
   Yes. It describes my actual iTask project, its features, and my learning experience with React and localStorage.

## Three questions (home)

### Hero

1. Does it carry information the visitor needs?
   Yes. It tells visitors that I am a Full Stack Developer using the MERN stack and looking for a junior developer role.
2. Can I say who it is for and why I chose it?
   Yes. It is for recruiters and visitors who want to understand my skills and career goal.
3. Does it come from my own content?
   Yes. It uses my own introduction and career goal from content/site.md.

### First project card – iTask

1. Does it carry information the visitor needs?
   Yes. It explains what iTask does and its main features.
2. Can I say who it is for and why I chose it?
   Yes. It is for people who want to organize daily tasks and avoid forgetting them.
3. Does it come from my own content?
   Yes. It describes my actual iTask project, its purpose, and its result.

### Changes made

I removed the iTask description from the hero because the project card already explains it. This keeps the hero short and avoids repeating information.

## Chapter 3.4 – Verify and reflect

The three questions helped me improve my Home page. I removed the repeated iTask description from the hero because the project card already explains what the app does, why I built it, and its result.

I kept my introduction focused on my MERN stack background and my goal of finding a junior full-stack developer role.

I checked the page at 375px width and ran the design check. The Home page received an accessibility score of 95, and its smallest measure_ch was 32.55, above the required target of 30.
