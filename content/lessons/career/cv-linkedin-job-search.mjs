export default {
  title: "CV, LinkedIn and the job search",
  description:
    "How to land your first digital marketing job: write a marketing CV with results, optimise your LinkedIn profile, find jobs and internships, network without awkwardness and get past applicant tracking systems.",
  minutes: 12,
  body: /* html */ `
<p class="lead">Looking for a job is a marketing campaign where you are the product. You need to know your target audience (employers), your value proposition (skills plus proof), your channels (job boards, LinkedIn, network) and your conversion steps (CV, interview, case task). Everything you learned in this course applies.</p>

<h2>Your marketing CV</h2>
<p>Recruiters often spend well under a minute on the first look at a CV. Make it easy:</p>
<ul>
  <li><strong>One to two pages</strong>, clean layout, easy to scan.</li>
  <li><strong>A short profile at the top</strong> (two to three lines): who you are, what role you want, your strongest skills and proof. "Junior paid media marketer, Google Ads and GA4 certified, with a portfolio of 5 campaign projects including a local Google Ads campaign that delivered 84 bookings at 96 kr each."</li>
  <li><strong>Skills and tools</strong> matching the job ad (only true ones): Google Ads, Meta Ads Manager, GA4, Google Tag Manager, Looker Studio, Search Console, Semrush, MailerLite, Canva, Excel/Sheets, WordPress, AI tools.</li>
  <li><strong>Experience and projects</strong> with results. Include course projects, freelance work and your own projects under "Projects" if you lack work experience.</li>
  <li><strong>Certifications and education.</strong></li>
  <li><strong>A link to your portfolio</strong> and LinkedIn at the top.</li>
</ul>

<div class="callout key">
  <p class="callout-title">Key idea: numbers and verbs</p>
  <p>Turn duties into achievements. Weak: "Responsible for social media." Strong: "Planned and posted 3 Reels a week for a local café, growing Instagram followers from 400 to 1,900 and reach by 260% in 4 months." Start with an action verb, add a number, show the result.</p>
</div>

<h2>Applicant tracking systems (ATS)</h2>
<p>Many companies use software to collect and filter applications. Help it read your CV:</p>
<ul>
  <li>Use the same words as the job ad ("paid social", "Google Ads", "GA4") where they truthfully describe your skills.</li>
  <li>Use a simple layout with standard headings; avoid putting text inside images or complex tables.</li>
  <li>Send a PDF or Word file as requested.</li>
</ul>
<p>Tailor the CV and the short cover letter for each application. Ten tailored applications beat a hundred identical ones.</p>

<h2>Your LinkedIn profile</h2>
<ul>
  <li><strong>Professional photo</strong> and a simple banner.</li>
  <li><strong>Headline:</strong> not just "Student". Try "Digital marketer | Google Ads &amp; GA4 certified | Paid search and analytics".</li>
  <li><strong>About section:</strong> a short story of what you do, what you have built, and what you are looking for.</li>
  <li><strong>Featured:</strong> pin your portfolio and best case studies.</li>
  <li><strong>Licences &amp; certifications</strong> and <strong>skills</strong> matching job ads.</li>
  <li><strong>Open to work:</strong> set it (visible to recruiters only, if you prefer).</li>
</ul>

<h2>Learning in public</h2>
<p>Posting on LinkedIn about what you learn and build ("I ran my first Google Ads test with 500 kr. Here are 3 things I learned") shows skills, curiosity and communication, all at once. Recruiters and hiring managers notice consistent, genuine posts. Engage with others' posts thoughtfully too.</p>

<h2>Where to find jobs</h2>
<ul>
  <li><strong>LinkedIn Jobs</strong> and job alerts for your target titles.</li>
  <li><strong>National job boards:</strong> in Sweden, for example, Platsbanken (Arbetsförmedlingen) and other job sites; in other countries Indeed and local equivalents.</li>
  <li><strong>Agency and company career pages:</strong> make a list of 30 target employers and check them weekly.</li>
  <li><strong>Trainee programmes and internships</strong> at agencies and big brands.</li>
  <li><strong>Recruitment agencies</strong> specialising in marketing.</li>
  <li><strong>Your network:</strong> many jobs are filled through referrals before they are posted.</li>
</ul>

<h2>Networking without awkwardness</h2>
<ul>
  <li>Message people in roles you want and ask for a 15-minute chat about their work. Be specific and respectful of their time.</li>
  <li>Go to local marketing meetups, webinars and industry events.</li>
  <li>Follow up with a thank-you and share something useful later. Relationships, not favours.</li>
</ul>

<div class="callout tip">
  <p class="callout-title">Pro tip</p>
  <p>Track your job search like a campaign: a spreadsheet with company, role, date applied, contact, status and next step. Look at your "funnel": applications → replies → interviews → offers. If few applications get replies, improve the CV. If interviews do not lead to offers, practise interviews.</p>
</div>

<div class="callout warn">
  <p class="callout-title">Watch out</p>
  <p>Never invent experience, results or certifications. Interviewers ask detailed follow-up questions, and dishonesty is easy to spot and ends applications. Small, true results are always better than impressive fake ones.</p>
</div>

<h2>Summary</h2>
<ul>
  <li>Treat the job search like a campaign: audience, value proposition, channels and conversion.</li>
  <li>Write a short, scannable CV with action verbs, numbers, matching keywords and a portfolio link.</li>
  <li>Optimise LinkedIn and learn in public.</li>
  <li>Use job boards, target company lists, internships and your network, and track your job search funnel.</li>
</ul>
`,
  quiz: [
    {
      q: "Which CV bullet is strongest?",
      options: [
        "Responsible for social media",
        "Worked with marketing",
        "Grew Instagram followers from 400 to 1,900 in 4 months with 3 Reels a week",
        "Good at computers",
      ],
      answer: 2,
      explain: "Action verb, concrete numbers and a result.",
    },
    {
      q: "How can you help an applicant tracking system read your CV?",
      options: [
        "Put all text inside images",
        "Use a simple layout and the job ad's keywords where they are true",
        "Use as many fonts as possible",
        "Leave out the skills section",
      ],
      answer: 1,
      explain: "Simple formatting and matching keywords help ATS software.",
    },
    {
      q: "Many applications but almost no replies. What should you improve first?",
      options: ["Interview skills", "The CV and how well it is tailored", "Your salary expectations", "Nothing"],
      answer: 1,
      explain: "Low replies point to the CV and targeting, the first step of the funnel.",
    },
    {
      q: "What is \"learning in public\"?",
      options: [
        "Studying in a library",
        "Sharing what you learn and build, for example on LinkedIn",
        "Taking exams outdoors",
        "Posting your grades",
      ],
      answer: 1,
      explain: "It shows skills and curiosity to recruiters and builds a network.",
    },
  ],
};
