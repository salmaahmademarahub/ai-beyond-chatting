Hub.define('Main', `
<div class="abc" style="min-height: 640px; box-sizing: border-box; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px">

<header inert="{{ hasModal }}" style="position: sticky; top: 0; z-index: 20; background: #FFFFFF; box-shadow: 0 3px 0 #E6D6E0">
<div style="max-width: 1200px; margin: 0 auto; padding: 8px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px">
<button onClick="{{ goHome }}" style="display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0; border: 0; background: transparent; color: #22102F; font-weight: 800; font-size: 17px">
<img src="assets/logo.png" alt="" style="width: 48px; height: 47px; object-fit: contain">
<span>AI Beyond Chatting</span>
</button>
<nav aria-label="Main" style="display: flex; flex-wrap: wrap; gap: 2px">
<sc-for list="{{ nav }}" as="n">
<button class="abc-nav" onClick="{{ n.go }}" aria-current="{{ n.current }}" style="min-height: 44px; padding: 0 clamp(8px, 1.3vw, 16px); border: 0; border-radius: 999px; font-weight: 700; font-size: 14.5px; color: {{ n.color }}; background: {{ n.bg }}">{{ n.label }}</button>
</sc-for>
</nav>
</div>
</header>

<main inert="{{ hasModal }}" style="max-width: 1200px; margin: 0 auto; padding: 28px 16px 96px; display: flex; flex-direction: column; gap: 88px">

<sc-if value="{{ isHome }}">
<div style="display: flex; flex-direction: column; gap: 24px">

<section style="border-radius: 32px; overflow: hidden; padding: clamp(32px, 5vw, 64px) clamp(20px, 5vw, 64px); background: #FFC9DE radial-gradient(circle,#F7A9C9 2.4px,transparent 2.8px) 0 0/30px 30px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 48px 40px; align-items: center">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 24px">
<div style="background: #22102F; color: #FFFFFF; border-radius: 999px; padding: 8px 18px; font-weight: 700; font-size: 14px; display: flex; align-items: center; gap: 9px"><svg width="14" height="14" viewBox="0 0 24 24" fill="#FF8A2B" aria-hidden="true"><path d="M12 0l3.4 8.6L24 12l-8.6 3.4L12 24l-3.4-8.6L0 12l8.6-3.4z"></path></svg><span>The Practical AI Series</span></div>
<h1 style="margin: 0; font-weight: 800; font-size: clamp(38px, 6.2vw, 80px); line-height: 1.08; letter-spacing: -0.02em; display: flex; flex-direction: column; align-items: flex-start">
<span style="display: inline-block; background: #FFFFFF; padding: 8px 22px 12px; transform: rotate(-1.5deg); box-shadow: 0 5px 0 #E39ABB; white-space: nowrap">AI Learning</span>
<span style="display: inline-block; background: #EC4096; color: #FFFFFF; padding: 8px 26px 12px; margin: -4px 0 0 clamp(20px, 5vw, 72px); transform: rotate(1.2deg); box-shadow: 0 5px 0 #C42A79">Hub</span>
</h1>
<p style="margin: 4px 0 0; max-width: 460px; font-size: 19px; font-weight: 500; line-height: 1.5; text-wrap: pretty">Explore practical guides, prompts and templates to put AI to work in your day-to-day.</p>
<form onSubmit="{{ submitSearch }}" style="width: 100%; max-width: 480px; box-sizing: border-box; background: #FFFFFF; border-radius: 999px; padding: 6px 6px 6px 24px; display: flex; align-items: center; gap: 10px; box-shadow: 0 4px 0 #E39ABB">
<label for="abc-q" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">Search the library</label>
<input id="abc-q" type="search" value="{{ query }}" onChange="{{ onQuery }}" placeholder="Search the library…" style="flex: 1; min-width: 0; min-height: 48px; border: 0; background: transparent; font-size: 16px; font-weight: 500; color: #22102F; border-radius: 12px">
<button type="submit" aria-label="Search" style="flex: none; width: 48px; height: 48px; border: 0; border-radius: 50%; background: #22102F; color: #FFFFFF; display: grid; place-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
</form>
</div>
<div style="position: relative; width: 100%; max-width: 460px; margin: 0 auto; padding: 44px 0 40px; box-sizing: border-box">
<img class="abc-float" src="assets/logo.png" alt="AI Beyond Chatting logo" style="display: block; width: 84%; margin: 0 auto; height: auto">
<div style="position: absolute; left: 0; top: 4px; background: #FFFFFF; font-weight: 800; font-size: 18px; padding: 6px 16px 8px; transform: rotate(-5deg); box-shadow: 0 3px 0 #E39ABB">Context <span lang="ar" style="font-family: 'IBM Plex Sans Arabic', sans-serif; font-weight: 700; color: #C42A79">هي الـ</span></div>
<div style="position: absolute; right: 0; top: 8px; background: #4E2EE2; color: #FFFFFF; font-weight: 800; font-size: 18px; padding: 6px 16px 8px; transform: rotate(4deg); box-shadow: 0 3px 0 #331BA6">Prompts</div>
<div style="position: absolute; left: 34%; bottom: 0; background: #FF8A2B; font-weight: 800; font-size: 18px; padding: 6px 16px 8px; transform: rotate(-2deg); box-shadow: 0 3px 0 #C9620F">Templates</div>
<div style="position: absolute; right: 0; bottom: 26px; background: #E2263A; color: #FFFFFF; font-weight: 800; font-size: 20px; letter-spacing: .04em; padding: 6px 14px; transform: rotate(-4deg)">TEST IT</div>
</div>
</section>

<section aria-label="What this hub is for" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 24px">
<div style="background: #FFFFFF; border-radius: 32px; box-shadow: 0 4px 0 #E6D6E0; padding: clamp(24px, 3.4vw, 40px); display: flex; flex-direction: column; gap: 26px">
<h2 style="margin: 0; font-weight: 800; font-size: clamp(25px, 3vw, 36px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start">
<span style="background: #EFEBFF; padding: 5px 16px 8px; transform: rotate(-1.5deg)">isn't just for</span>
<span style="background: #EC4096; color: #FFFFFF; padding: 5px 18px 8px; margin-left: 28px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">business plans</span>
</h2>
<div style="border: 2px solid #22102F; border-radius: 999px; padding: 6px 6px 6px 22px; display: flex; align-items: center; justify-content: space-between; gap: 12px">
<s style="font-weight: 500; text-decoration-color: #E2263A; text-decoration-thickness: 3px">Make me a business plan</s>
<span style="flex: none; width: 44px; height: 44px; border-radius: 50%; background: #EC4096; color: #FFFFFF; display: grid; place-items: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg></span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px 18px; font-weight: 800; font-size: 18px">
<span style="background: #FFD23F; padding: 5px 14px 7px; transform: rotate(-2deg)">Find the gap</span>
<span style="background: #E2263A; color: #FFFFFF; letter-spacing: .04em; padding: 5px 13px; transform: rotate(-4deg)">TEST IT</span>
<span style="background: #FFC9DE; padding: 5px 14px 7px; transform: rotate(2deg)">Context <span lang="ar" style="font-family: 'IBM Plex Sans Arabic', sans-serif; font-weight: 700">هي الـ</span></span>
</div>
<div aria-hidden="true" style="display: flex; gap: 14px">
<span style="width: 60px; height: 60px; border-radius: 18px; background: #FF8A2B; color: #22102F; display: grid; place-items: center; transform: rotate(-4deg)"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.6c.6.6.8 1.2.8 1.9h6c0-.7.2-1.3.8-1.9A6 6 0 0 0 12 3z"></path></svg></span>
<span style="width: 60px; height: 60px; border-radius: 18px; background: #EC4096; color: #FFFFFF; display: grid; place-items: center; transform: rotate(3deg)"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.4" fill="currentColor"></circle></svg></span>
<span style="width: 60px; height: 60px; border-radius: 18px; background: #12A06A; color: #FFFFFF; display: grid; place-items: center; transform: rotate(-2deg)"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 20v-6M12 20V9M19 20V4"></path></svg></span>
<span style="width: 60px; height: 60px; border-radius: 18px; background: #4E2EE2; color: #FFFFFF; display: grid; place-items: center; transform: rotate(4deg)"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.500 15.400 12 20 12 20z"></path></svg></span>
</div>
</div>
<div style="border-radius: 32px; background: #EFEBFF radial-gradient(circle,#D8D0FA 1.7px,transparent 2px) 0 0/22px 22px; padding: clamp(24px, 3.4vw, 40px); display: flex; flex-direction: column; align-items: flex-start; gap: 28px">
<h2 style="margin: 0; font-weight: 800; font-size: clamp(23px, 2.7vw, 32px); line-height: 1.2; background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #C9BFF5">Turn it into a roadmap</h2>
<ol style="list-style: none; margin: 0; padding: 0; width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; font-weight: 700; font-size: 17px; line-height: 1.3">
<li style="background: #EC4096; color: #22102F; border-radius: 999px; padding: 8px 22px 8px 8px; display: flex; align-items: center; gap: 12px"><span style="flex: none; width: 38px; height: 38px; border-radius: 50%; background: #FFFFFF; color: #22102F; display: grid; place-items: center; font-weight: 800">1</span><span>Fill it with your files</span></li>
<li style="background: #4E2EE2; color: #FFFFFF; border-radius: 999px; padding: 8px 22px 8px 8px; margin-left: 7%; display: flex; align-items: center; gap: 12px"><span style="flex: none; width: 38px; height: 38px; border-radius: 50%; background: #FFFFFF; color: #22102F; display: grid; place-items: center; font-weight: 800">2</span><span>Build the strategy</span></li>
<li style="background: #FF8A2B; color: #22102F; border-radius: 999px; padding: 8px 22px 8px 8px; margin-left: 14%; display: flex; align-items: center; gap: 12px"><span style="flex: none; width: 38px; height: 38px; border-radius: 50%; background: #FFFFFF; color: #22102F; display: grid; place-items: center; font-weight: 800">3</span><span>Check the risks</span></li>
<li style="background: #22102F; color: #FFFFFF; border-radius: 999px; padding: 8px 22px 8px 8px; margin-left: 21%; display: flex; align-items: center; gap: 12px"><span style="flex: none; width: 38px; height: 38px; border-radius: 50%; background: #FFFFFF; color: #22102F; display: grid; place-items: center; font-weight: 800">4</span><span>Ship and measure</span></li>
</ol>
</div>
</section>

<section aria-label="In numbers" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 16px">
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 20px"><div style="font-weight: 800; font-size: 44px; line-height: 1.15; color: #C42A79">2</div><div style="font-weight: 500; font-size: 15px; line-height: 1.4">downloadable kits</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 20px"><div style="font-weight: 800; font-size: 44px; line-height: 1.15; color: #4E2EE2">30</div><div style="font-weight: 500; font-size: 15px; line-height: 1.4">designed PDF pages</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 20px"><div style="font-weight: 800; font-size: 44px; line-height: 1.15; color: #C9560A">30+</div><div style="font-weight: 500; font-size: 15px; line-height: 1.4">ready-to-copy prompts</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 20px"><div style="font-weight: 800; font-size: 44px; line-height: 1.15; color: #0E7F54">6</div><div style="font-weight: 500; font-size: 15px; line-height: 1.4">interactive tools</div></div>
</section>
</div>

<section style="border-radius: 32px; background: #22102F radial-gradient(circle,#3A2450 1.7px,transparent 2px) 0 0/22px 22px; color: #FFFFFF; padding: clamp(28px, 4.6vw, 60px) clamp(20px, 4.6vw, 60px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 40px 56px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 24px">
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 3.4vw, 42px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start">
<span style="background: #FFFFFF; color: #22102F; padding: 6px 18px 9px; transform: rotate(-1.5deg)">Not sure where</span>
<span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 32px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">to start?</span>
</h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; max-width: 420px; text-wrap: pretty">Answer two quick questions and get the resources that fit you best.</p>
<div style="width: 100%; max-width: 440px; box-sizing: border-box; background: #38224A; border-radius: 22px; padding: 20px 22px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 14px; font-weight: 700; font-size: 15px"><span>Your progress</span><span>{{ progressText }}</span></div>
<div role="progressbar" aria-label="Resources opened" aria-valuemin="0" aria-valuemax="11" aria-valuenow="{{ openedCount }}" style="height: 14px; border-radius: 999px; background: #22102F; overflow: hidden"><div style="height: 100%; width: {{ progressPct }}; background: #EC4096; border-radius: 999px"></div></div>
<div style="font-size: 14.5px">{{ progressMsg }}<sc-if value="{{ allOpened }}"> <span lang="ar" dir="rtl" style="font-family: 'IBM Plex Sans Arabic', sans-serif; font-weight: 600">زكاة العلم نشره</span>: share it with a friend.</sc-if></div>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 30px">
<div>
<h3 style="margin: 0 0 14px; font-size: 19px; font-weight: 700; line-height: 1.35">What do you want to get better at?</h3>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<sc-for list="{{ q1 }}" as="o"><button onClick="{{ o.pick }}" aria-pressed="{{ o.on }}" style="min-height: 48px; padding: 0 22px; border-radius: 999px; border: 2px solid {{ o.border }}; background: {{ o.bg }}; color: {{ o.color }}; font-weight: 700; font-size: 15.5px">{{ o.label }}</button></sc-for>
</div>
</div>
<div>
<h3 style="margin: 0 0 14px; font-size: 19px; font-weight: 700; line-height: 1.35">How much time do you have?</h3>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<sc-for list="{{ q2 }}" as="o"><button onClick="{{ o.pick }}" aria-pressed="{{ o.on }}" style="min-height: 48px; padding: 0 22px; border-radius: 999px; border: 2px solid {{ o.border }}; background: {{ o.bg }}; color: {{ o.color }}; font-weight: 700; font-size: 15.5px">{{ o.label }}</button></sc-for>
</div>
</div>
<sc-if value="{{ hasQuiz }}">
<div aria-live="polite">
<h3 style="margin: 0 0 14px; font-size: 19px; font-weight: 700">Start with:</h3>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 14px">
<sc-for list="{{ quizCards }}" as="r">
<div class="abc-card" style="position: relative; background: #FFFFFF; color: #22102F; border-radius: 22px; padding: 20px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px">
<span style="background: {{ r.badge }}; border-radius: 999px; padding: 3px 12px; font-size: 13px; font-weight: 700">{{ r.topic }}</span>
<div style="font-weight: 700; font-size: 18px; line-height: 1.3">{{ r.title }}</div>
<button class="abc-hit" onClick="{{ r.open }}" style="margin-top: auto; min-height: 32px; padding: 0; border: 0; background: transparent; color: #C42A79; font-weight: 700; font-size: 15px">{{ r.cta }} ↗</button>
</div>
</sc-for>
</div>
</div>
</sc-if>
</div>
</section>

<section>
<h2 style="margin: 0 0 40px; width: fit-content; font-weight: 800; font-size: clamp(27px, 3.4vw, 42px); line-height: 1.15; background: #FFFFFF; padding: 6px 20px 10px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">Browse by topic</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr)); gap: 28px 20px">
<sc-for list="{{ topics }}" as="t">
<div class="abc-card" style="position: relative">
<div style="width: 46%; height: 24px; background: {{ t.bg }}; border-radius: 16px 16px 0 0"></div>
<div style="background: {{ t.bg }}; border-radius: 0 22px 22px 22px; box-shadow: 0 4px 0 {{ t.shade }}; padding: 20px 22px 24px; display: flex; flex-direction: column; align-items: flex-start; gap: 18px">
<span aria-hidden="true" style="width: 58px; height: 58px; border-radius: 18px; background: {{ t.tile }}; color: {{ t.ink }}; display: grid; place-items: center; transform: rotate(-4deg)"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="{{ t.icon }}"></path></svg></span>
<div>
<button class="abc-hit" onClick="{{ t.go }}" style="min-height: 32px; padding: 0; border: 0; background: transparent; color: #22102F; font-weight: 800; font-size: 22px; line-height: 1.25; text-align: left">{{ t.name }}</button>
<div style="font-weight: 500; font-size: 15px">{{ t.count }}</div>
</div>
</div>
</div>
</sc-for>
</div>
</section>

<section id="abc-kits" style="scroll-margin-top: 90px">
<h2 style="margin: 0 0 22px; width: fit-content; font-weight: 800; font-size: clamp(27px, 3.4vw, 42px); line-height: 1.15; background: #EC4096; color: #FFFFFF; padding: 6px 22px 10px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">The kits</h2>
<p style="margin: 0 0 32px; font-size: 18px; font-weight: 500; max-width: 760px; text-wrap: pretty">Flip through every page here, then add your email to download the PDF.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(500px, 100%), 1fr)); gap: 24px">
<article style="background: #FFFFFF; border-radius: 28px; box-shadow: 0 4px 0 #E6D6E0; padding: clamp(24px, 2.8vw, 34px); display: flex; flex-wrap: wrap; gap: 32px 34px">
<div style="position: relative; flex: 0 1 180px; align-self: flex-start">
<img src="assets/kits/mk-01.jpg" alt="Cover of the AI-Powered Marketing Kit" style="display: block; width: 100%; aspect-ratio: 900 / 1273; border-radius: 12px; transform: rotate(-3deg); box-shadow: 0 6px 0 #E6D6E0">
<span style="position: absolute; top: -12px; right: -14px; background: #E2263A; color: #FFFFFF; font-weight: 800; font-size: 16px; letter-spacing: .04em; padding: 4px 12px; transform: rotate(6deg)">NEW</span>
</div>
<div style="flex: 1 1 250px; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 14px">
<span style="background: #FFC0DA; border-radius: 999px; padding: 4px 14px; font-size: 13.5px; font-weight: 700">Marketing</span>
<h3 style="margin: 0; font-weight: 800; font-size: 26px; line-height: 1.2; text-wrap: balance">AI-Powered Marketing Kit</h3>
<div style="font-size: 14px; font-weight: 600; color: #4A3858">24 pages · EP. 03 · A4 PDF</div>
<p style="margin: 0 0 6px; font-size: 15.5px; text-wrap: pretty">From strategy to creative production and execution: 8 Skills, 6 context templates, 8 documents, 6 workflows, 24 prompts and the FLOW case study.</p>
<div style="margin-top: auto; display: flex; flex-wrap: wrap; gap: 10px">
<button onClick="{{ openMk }}" style="min-height: 48px; padding: 0 18px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 15px">Flip through</button>
<button onClick="{{ pdfMk }}" style="min-height: 48px; padding: 0 15px; border: 2px solid #22102F; border-radius: 999px; background: transparent; color: #22102F; font-weight: 700; font-size: 15px">Download PDF</button>
</div>
</div>
</article>
<article style="background: #FFFFFF; border-radius: 28px; box-shadow: 0 4px 0 #E6D6E0; padding: clamp(24px, 2.8vw, 34px); display: flex; flex-wrap: wrap; gap: 32px 34px">
<div style="position: relative; flex: 0 1 180px; align-self: flex-start">
<img src="assets/kits/cs-01.jpg" alt="Cover of Your AI Career Strategist" style="display: block; width: 100%; aspect-ratio: 900 / 1273; border-radius: 12px; transform: rotate(3deg); box-shadow: 0 6px 0 #E6D6E0">
<span style="position: absolute; top: -12px; right: -14px; background: #E2263A; color: #FFFFFF; font-weight: 800; font-size: 16px; letter-spacing: .04em; padding: 4px 12px; transform: rotate(-5deg)">NEW</span>
</div>
<div style="flex: 1 1 250px; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 14px">
<span style="background: #BDE8D3; border-radius: 999px; padding: 4px 14px; font-size: 13.5px; font-weight: 700">Career Growth</span>
<h3 style="margin: 0; font-weight: 800; font-size: 26px; line-height: 1.2; text-wrap: balance">Your AI Career Strategist</h3>
<div style="font-size: 14px; font-weight: 600; color: #4A3858">6 pages · Prompt guide · A4 PDF</div>
<p style="margin: 0 0 6px; font-size: 15.5px; text-wrap: pretty">One prompt, seven outputs: map how AI changes your job, score your five core skills and build a 30-day roadmap.</p>
<div style="margin-top: auto; display: flex; flex-wrap: wrap; gap: 10px">
<button onClick="{{ openCs }}" style="min-height: 48px; padding: 0 18px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 15px">Flip through</button>
<button onClick="{{ pdfCs }}" style="min-height: 48px; padding: 0 15px; border: 2px solid #22102F; border-radius: 999px; background: transparent; color: #22102F; font-weight: 700; font-size: 15px">Download PDF</button>
</div>
</div>
</article>
</div>
</section>
</sc-if>

<section id="abc-library" style="scroll-margin-top: 90px">
<h2 style="margin: 0 0 30px; width: fit-content; font-weight: 800; font-size: clamp(27px, 3.4vw, 42px); line-height: 1.15; background: #4E2EE2; color: #FFFFFF; padding: 6px 22px 10px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #331BA6">{{ libTitle }}</h2>
<sc-if value="{{ isLibrary }}">
<form onSubmit="{{ submitSearch }}" style="max-width: 520px; margin: 0 0 22px; box-sizing: border-box; background: #FFFFFF; border-radius: 999px; padding: 4px 22px; box-shadow: 0 4px 0 #E6D6E0; display: flex; align-items: center; gap: 12px">
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22102F" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M16.500 16.500L21 21"></path></svg>
<label for="abc-q2" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">Search the library</label>
<input id="abc-q2" type="search" value="{{ query }}" onChange="{{ onQuery }}" placeholder="Search the library…" style="flex: 1; min-width: 0; min-height: 48px; border: 0; background: transparent; font-size: 16px; font-weight: 500; color: #22102F">
</form>
</sc-if>
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; margin-bottom: 18px">
<div style="display: flex; flex-wrap: wrap; gap: 8px">
<sc-for list="{{ filters }}" as="f"><button onClick="{{ f.pick }}" aria-pressed="{{ f.on }}" style="min-height: 44px; padding: 0 20px; border-radius: 999px; border: 2px solid #22102F; background: {{ f.bg }}; color: {{ f.color }}; font-weight: 700; font-size: 15px">{{ f.label }}</button></sc-for>
</div>
<label style="display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 15px"><span>Sort</span>
<select value="{{ sort }}" onChange="{{ onSort }}" style="min-height: 44px; padding: 0 14px; border-radius: 14px; border: 2px solid #22102F; background: #FFFFFF; color: #22102F; font-weight: 600; font-size: 15px">
<option value="new">Newest first</option>
<option value="old">Oldest first</option>
<option value="az">A to Z</option>
</select></label>
</div>
<sc-if value="{{ hasChips }}">
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px">
<sc-for list="{{ chips }}" as="c"><button onClick="{{ c.clear }}" aria-label="{{ c.aria }}" style="min-height: 44px; padding: 0 16px; border: 0; border-radius: 999px; background: #FFD23F; color: #22102F; font-weight: 700; font-size: 14.5px; display: flex; align-items: center; gap: 10px"><span>{{ c.label }}</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg></button></sc-for>
</div>
</sc-if>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(330px, 100%), 1fr)); gap: 20px; margin-top: 24px">
<sc-for list="{{ results }}" as="r">
<article class="abc-card" style="position: relative; background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 20px 22px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px">
<div style="width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px">
<span style="background: {{ r.badge }}; border-radius: 999px; padding: 4px 14px; font-size: 13.5px; font-weight: 700">{{ r.topic }}</span>
<button onClick="{{ r.save }}" aria-pressed="{{ r.saved }}" aria-label="{{ r.saveLabel }}" style="position: relative; z-index: 2; width: 44px; height: 44px; margin: -4px -8px -4px 0; border: 0; border-radius: 50%; background: {{ r.saveBg }}; color: #22102F; display: grid; place-items: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="{{ r.saveFill }}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.500h12V21l-6-4.500L6 21z"></path></svg></button>
</div>
<div style="font-size: 14px; font-weight: 600; color: #4A3858">{{ r.type }}</div>
<h3 style="margin: 0; font-weight: 700; font-size: 21px; line-height: 1.28">{{ r.title }}</h3>
<p style="margin: 0 0 6px; font-size: 15px; line-height: 1.55; color: #4A3858; text-wrap: pretty">{{ r.desc }}</p>
<button class="abc-hit" onClick="{{ r.open }}" aria-label="{{ r.openLabel }}" style="margin-top: auto; min-height: 36px; padding: 0; border: 0; background: transparent; color: #C42A79; font-weight: 700; font-size: 15px">{{ r.cta }} ↗</button>
</article>
</sc-for>
</div>
<sc-if value="{{ isEmpty }}">
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 34px 28px; display: flex; flex-direction: column; align-items: flex-start; gap: 16px"><div style="font-weight: 700; font-size: 20px; line-height: 1.35">{{ emptyText }}</div><button onClick="{{ clearAll }}" style="min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 15px">See all resources</button></div>
</sc-if>
</section>

<sc-if value="{{ isHome }}">
<section id="abc-about" style="scroll-margin-top: 90px; background: #FFFFFF; border-radius: 32px; box-shadow: 0 4px 0 #E6D6E0; padding: clamp(28px, 5vw, 64px) clamp(20px, 5vw, 64px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); gap: 36px 64px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 26px">
<h2 style="margin: 0; font-weight: 800; font-size: clamp(30px, 4.2vw, 52px); line-height: 1.12; display: flex; flex-direction: column; align-items: flex-start">
<span style="background: #EFEBFF; padding: 6px 18px 10px; transform: rotate(-1.5deg)">Hi, I'm</span>
<span style="background: #EC4096; color: #FFFFFF; padding: 6px 22px 10px; margin-left: 18px; transform: rotate(1.2deg); box-shadow: 0 4px 0 #C42A79">Salma Emara.</span>
</h2>
<p style="margin: 0; font-size: 21px; font-weight: 600; line-height: 1.45; text-wrap: pretty">I'm a Gen Z strategist and the creator of AI Beyond Chatting.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; font-size: 14.5px; font-weight: 700">
<span style="background: #D6CDFF; border-radius: 999px; padding: 6px 16px">Strategy</span>
<span style="background: #FFC0DA; border-radius: 999px; padding: 6px 16px">Marketing</span>
<span style="background: #FFE27A; border-radius: 999px; padding: 6px 16px">AI</span>
<span style="background: #BDE8D3; border-radius: 999px; padding: 6px 16px">Gen Z</span>
<span style="background: #FFCFA6; border-radius: 999px; padding: 6px 16px">Business Growth</span>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 20px; font-size: 16.5px; line-height: 1.7">
<p style="margin: 0; text-wrap: pretty">I started working while I was still studying. For more than seven years, I've worked across business strategy, operations, marketing, partnerships, and brand experiences. Today, I work at one of Egypt's largest tech companies, where part of my job is helping teams put AI to work.</p>
<p style="margin: 0; text-wrap: pretty">I built this hub around questions I ask on the job. Which campaign is worth testing? Does anyone still need that weekly report? Each resource gives you something you can try, adapt, and judge for yourself.</p>
<p dir="rtl" lang="ar" style="margin: 0; font-family: 'IBM Plex Sans Arabic', sans-serif; font-weight: 700; font-size: 20px; line-height: 1.7; color: #C42A79">مؤمنة إن زكاة العلم نشره، وده سبب إني بدأت <bdi dir="ltr" style="white-space: nowrap; font-family: Poppins, sans-serif">AI Beyond Chatting</bdi>.</p>
<sc-if value="{{ contact.any }}">
<div id="abc-contact">
<h3 style="margin: 6px 0 12px; font-weight: 800; font-size: 20px; line-height: 1.3">Get in touch</h3>
<div style="display: flex; flex-wrap: wrap; gap: 10px">
<sc-if value="{{ contact.email }}"><a href="{{ contact.mailto }}" style="display: inline-flex; align-items: center; min-height: 48px; box-sizing: border-box; padding: 6px 20px; border: 0; border-radius: 999px; font-weight: 700; font-size: 15px; line-height: 1.3; text-decoration: none; overflow-wrap: anywhere; background: #C42A79; color: #FFFFFF">{{ contact.email }}</a></sc-if>
<sc-if value="{{ contact.whatsappLink }}"><a href="{{ contact.whatsappLink }}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 48px; box-sizing: border-box; padding: 6px 20px; border: 0; border-radius: 999px; font-weight: 700; font-size: 15px; line-height: 1.3; text-decoration: none; overflow-wrap: anywhere; background: #0E7F54; color: #FFFFFF">WhatsApp {{ contact.whatsapp }}</a></sc-if>
<sc-if value="{{ contact.copyWhatsapp }}"><button type="button" onClick="{{ contact.copyWhatsapp }}" aria-label="{{ contact.copyLabel }}" style="display: inline-flex; align-items: center; min-height: 48px; box-sizing: border-box; padding: 6px 20px; border: 0; border-radius: 999px; font-weight: 700; font-size: 15px; line-height: 1.3; text-decoration: none; overflow-wrap: anywhere; background: #0E7F54; color: #FFFFFF">WhatsApp {{ contact.whatsapp }}</button></sc-if>
<sc-if value="{{ contact.linkedin }}"><a href="{{ contact.linkedin }}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; min-height: 48px; box-sizing: border-box; padding: 6px 20px; border: 0; border-radius: 999px; font-weight: 700; font-size: 15px; line-height: 1.3; text-decoration: none; overflow-wrap: anywhere; background: #4E2EE2; color: #FFFFFF">LinkedIn</a></sc-if>
</div>
</div>
</sc-if>
</div>
</section>
</sc-if>
</main>

<footer inert="{{ hasModal }}" style="background: #22102F; color: #FFFFFF">
<div style="max-width: 1200px; margin: 0 auto; padding: 32px 20px; display: flex; flex-wrap: wrap; align-items: center; gap: 14px; font-weight: 700; font-size: 16px">
<img src="assets/logo.png" alt="" style="width: 60px; height: 59px; object-fit: contain">
<span>AI Beyond Chatting</span><span aria-hidden="true">·</span><span lang="ar" dir="rtl" style="font-family: 'IBM Plex Sans Arabic', sans-serif">زكاة العلم نشره</span>
</div>
</footer>

<sc-if value="{{ hasOpen }}">
<div class="abc-overlay" onClick="{{ backdrop }}" onKeyDown="{{ onKey }}" style="position: fixed; inset: 0; z-index: 40; overflow-y: auto; background: rgba(34,16,47,.72); padding: 0 clamp(10px, 3vw, 40px); box-sizing: border-box">
<div role="dialog" aria-modal="true" aria-label="{{ cur.title }}" style="position: relative; max-width: 960px; margin: clamp(10px, 3vw, 40px) auto; background: #FFF3E9; border-radius: 28px; overflow: clip">
<div class="abc-bar" style="position: sticky; top: 0; z-index: 5; background: #FFFFFF; border-radius: 28px 28px 0 0; box-shadow: 0 3px 0 #E6D6E0; padding: 10px 14px 10px clamp(18px, 3vw, 36px); display: flex; align-items: center; gap: 8px">
<span style="flex: 1; min-width: 0; font-weight: 700; font-size: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{ cur.title }}</span>
<button onClick="{{ pdfCur }}" style="min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #C42A79; color: #FFFFFF; font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 8px"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"></path></svg><span>PDF</span></button>
<button onClick="{{ cur.save }}" aria-pressed="{{ cur.saved }}" aria-label="{{ cur.saveLabel }}" style="width: 44px; height: 44px; border: 0; border-radius: 50%; background: {{ cur.saveBg }}; color: #22102F; display: grid; place-items: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="{{ cur.saveFill }}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.500h12V21l-6-4.500L6 21z"></path></svg></button>
<button ref="{{ closeRef }}" onClick="{{ close }}" aria-label="Close" style="width: 44px; height: 44px; border: 0; border-radius: 50%; background: #22102F; color: #FFFFFF; display: grid; place-items: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg></button>
</div>
<sc-if value="{{ is.paradox }}"><dc-import name="Productivity-Paradox" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.beyond }}"><dc-import name="Beyond-Chatting-Guide" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.flow }}"><dc-import name="Flow-Launch-Brief" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.time }}"><dc-import name="Time-Audit" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.career }}"><dc-import name="Career-Assessment" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.context }}"><dc-import name="Project-Context" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.formats }}"><dc-import name="Three-Formats" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.weekly }}"><dc-import name="Weekly-Report" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.skills }}"><dc-import name="Five-Skills" notify="{{ toast }}"></dc-import></sc-if>
<sc-if value="{{ is.mk }}"><dc-import name="Kit-Viewer" kit="mk"></dc-import></sc-if>
<sc-if value="{{ is.cs }}"><dc-import name="Kit-Viewer" kit="cs"></dc-import></sc-if>
</div>
</div>
</sc-if>

<sc-if value="{{ hasGate }}">
<div class="abc-gate" onClick="{{ gateBackdrop }}" onKeyDown="{{ onKey }}" style="position: fixed; inset: 0; z-index: 60; overflow-y: auto; background: rgba(34,16,47,.72); padding: 32px 14px; box-sizing: border-box">
<form novalidate="" onSubmit="{{ submitGate }}" role="dialog" aria-modal="true" aria-label="Get your free download" style="position: relative; max-width: 480px; box-sizing: border-box; margin: 4vh auto 0; background: #FFFFFF; border-radius: 28px; padding: 32px clamp(20px, 6vw, 36px) 34px; display: flex; flex-direction: column; gap: 18px">
<button type="button" onClick="{{ closeGate }}" aria-label="Close" style="position: absolute; top: 14px; right: 14px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: #EFEBFF; color: #22102F; display: grid; place-items: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg></button>
<h2 style="margin: 0; padding-right: 44px; font-weight: 800; font-size: 28px; line-height: 1.2">Get your free download</h2>
<div style="align-self: flex-start; background: #EC4096; color: #FFFFFF; font-weight: 800; font-size: 19px; line-height: 1.3; padding: 6px 16px 8px; transform: rotate(-1.2deg); box-shadow: 0 3px 0 #C42A79">{{ gateTitle }}</div>
<p style="margin: 0; font-size: 15.5px">Add your email to download the PDF. You'll only be asked once.</p>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 15px"><span>Email</span><input ref="{{ emailRef }}" type="email" autocomplete="email" value="{{ email }}" onChange="{{ onEmail }}" aria-invalid="{{ emailBad }}" style="min-height: 48px; box-sizing: border-box; width: 100%; padding: 0 16px; border: 2px solid #22102F; border-radius: 14px; font-size: 16px; color: #22102F; background: #FFFFFF"></label>
<sc-if value="{{ emailBad }}"><div role="alert" style="margin-top: -10px; color: #B3172A; font-weight: 600; font-size: 14.5px">Enter a valid email address.</div></sc-if>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 15px"><span>Name (optional)</span><input type="text" autocomplete="name" value="{{ name }}" onChange="{{ onName }}" style="min-height: 48px; box-sizing: border-box; width: 100%; padding: 0 16px; border: 2px solid #22102F; border-radius: 14px; font-size: 16px; color: #22102F; background: #FFFFFF"></label>
<label style="display: flex; gap: 14px; background: #FFF1C2; border-radius: 16px; padding: 14px 16px; font-size: 14.5px; line-height: 1.5; cursor: pointer"><input type="checkbox" checked="{{ consent }}" onChange="{{ onConsent }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Share my email with Salma Emara, who runs AI Beyond Chatting, so she can send me new kits. Other visitors can't see it.</span></label>
<sc-if value="{{ consentBad }}"><div role="alert" style="margin-top: -10px; color: #B3172A; font-weight: 600; font-size: 14.5px">Tick the box to share your email.</div></sc-if>
<input type="checkbox" name="botcheck" tabindex="-1" aria-hidden="true" autocomplete="off" style="display: none">
<sc-if value="{{ sendFailed }}"><div role="alert" style="color: #B3172A; font-weight: 600; font-size: 14.5px">We couldn't save your email, so the download hasn't started. Please try again.</div></sc-if>
<button type="submit" disabled="{{ sending }}" style="min-height: 52px; border: 0; border-radius: 999px; background: #C42A79; color: #FFFFFF; font-weight: 700; font-size: 17px">{{ sendLabel }}</button>
</form>
</div>
</sc-if>

<div class="abc-toast" role="status" aria-live="polite" style="position: fixed; left: 0; right: 0; bottom: 26px; z-index: 80; display: flex; justify-content: center; pointer-events: none"><sc-if value="{{ hasToast }}"><span style="background: #22102F; color: #FFFFFF; border: 2px solid #FFFFFF; border-radius: 999px; padding: 10px 24px; font-weight: 700; font-size: 15px">{{ toastText }}</span></sc-if></div>
</div>
`, (DCLogic) => {
const SITE_TITLE = 'AI Beyond Chatting · Learning Hub';
const BADGE = { 'AI Essentials': '#D6CDFF', 'Marketing': '#FFC0DA', 'Productivity': '#FFE27A', 'Career Growth': '#BDE8D3' };
const RES = [
  { id: 'mk', date: '2026-12-30', title: 'AI-Powered Marketing Kit', topic: 'Marketing', type: 'Kit', desc: 'From strategy to creative production and execution: 8 Skills, 6 context templates, 8 documents, 6 workflows, 24 prompts and the FLOW case study.', pdf: 'assets/AI-Powered-Marketing-Kit.pdf', file: 'AI-Powered-Marketing-Kit.pdf' },
  { id: 'paradox', date: '2026-12-30', title: 'The AI Productivity Paradox', topic: 'Productivity', type: 'Prompt', desc: 'Are you saving time with AI or creating more work? Audit your workload and reclaim your time.' },
  { id: 'cs', date: '2026-12-29', title: 'Your AI Career Strategist', topic: 'Career Growth', type: 'Kit', desc: 'One prompt, seven outputs: map how AI changes your job, score your five core skills and build a 30-day roadmap.', pdf: 'assets/AI-Career-Strategist.pdf', file: 'AI-Career-Strategist.pdf' },
  { id: 'beyond', date: '2026-12-28', title: 'AI Beyond Chatting', topic: 'AI Essentials', type: 'Guide', desc: 'Turn a one-off chat into a repeatable workflow for your weekly updates.' },
  { id: 'flow', date: '2026-12-26', title: 'The FLOW Launch Brief', topic: 'Marketing', type: 'Template', desc: 'Plan a launch from audience and positioning to budget and KPIs.' },
  { id: 'time', date: '2026-12-24', title: 'Where Did My Time Go?', topic: 'Productivity', type: 'Prompt', desc: 'Audit your week and find tasks you can drop, delegate, or automate.' },
  { id: 'career', date: '2026-12-23', title: 'AI Career Assessment', topic: 'Career Growth', type: 'Prompt', desc: 'See which skills matter in your role and build a 30-day learning plan.' },
  { id: 'context', date: '2026-12-20', title: 'A Project Context That Sticks', topic: 'AI Essentials', type: 'Template', desc: 'Give Claude or ChatGPT a short brief you can reuse across projects.' },
  { id: 'formats', date: '2026-12-18', title: 'One Concept, Three Formats', topic: 'Marketing', type: 'Guide', desc: 'Adapt one creative idea for a Reel, a carousel, and a Story.' },
  { id: 'weekly', date: '2026-12-15', title: 'The Weekly Report', topic: 'Productivity', type: 'Template', desc: 'Clean a spreadsheet and turn the numbers into decisions for your team.' },
  { id: 'skills', date: '2026-12-12', title: 'Five Skills Beyond the Prompt', topic: 'Career Growth', type: 'Guide', desc: 'Practice judgment, problem framing, and execution with one business case.' }
];
const TOPICS = [
  { name: 'AI Essentials', bg: '#E4DEFF', shade: '#C9BFF5', tile: '#4E2EE2', ink: '#FFFFFF', icon: 'M12 3l2.300 6.200L20.500 11.500l-6.200 2.300L12 20l-2.300-6.200L3.500 11.500l6.200-2.300z' },
  { name: 'Marketing', bg: '#FFD3E5', shade: '#F3AECB', tile: '#EC4096', ink: '#FFFFFF', icon: 'M4 10v4h3l9 5V5L7 10zM19.500 9.500a4 4 0 0 1 0 5M8 14.500l1.500 5' },
  { name: 'Productivity', bg: '#FFEDA8', shade: '#EBD27A', tile: '#FF8A2B', ink: '#22102F', icon: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 8v4.500l3 2' },
  { name: 'Career Growth', bg: '#D2F0E2', shade: '#A9DBC4', tile: '#12A06A', ink: '#FFFFFF', icon: 'M4 17l5.500-5.500 4 4L20 8.500M14.500 8H20v5.500' }
];
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

// Sends to the Google Sheet set in config.js, or to serve.py when none is set.
// text/plain on purpose: Apps Script can't answer the extra check browsers make before sending JSON.
async function sendSignup(signup) {
  const url = window.HUB_CONFIG.signupSheetUrl.trim() || '/api/signup';
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(signup) });
  const reply = await r.json();
  if (!r.ok || !reply.success) throw new Error(reply.message || 'HTTP ' + r.status);
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { view: null, open: null, sending: false, sendFailed: false, query: '', topic: null, type: 'All', sort: 'new', saved: load('abc.saved', []), opened: load('abc.opened', []), quizTopic: null, quizTime: null, gate: null, email: '', name: '', consent: false, tried: false, toast: '' };
    this.closeRef = (el) => { this.closeEl = el; };
    this.emailRef = (el) => { this.emailEl = el; };
  }
  componentDidMount() {
    this.onHash = () => this.route();
    addEventListener('hashchange', this.onHash);
    this.route();
  }
  componentWillUnmount() { clearTimeout(this.tt); removeEventListener('hashchange', this.onHash); }
  // Addresses: #/ (home), #/library, #/saved, #/resource/<id>. Links and the Back button both work.
  route() {
    const [page, id] = location.hash.replace(/^#\/?/, '').split('/');
    if (page === 'resource' && RES.some((r) => r.id === id)) { if (this.state.open !== id) this.showRes(id); return; }
    this.setState({ view: page === 'library' || page === 'saved' ? page : 'home', gate: null });
    if (this.state.open) this.hideRes();
    document.title = SITE_TITLE;
  }
  viewHash(view) { return view === 'home' ? '#/' : '#/' + view; }
  setView(view, rest) {
    this.setState({ view, ...rest });
    if (location.hash !== this.viewHash(view) && !(view === 'home' && !location.hash)) location.hash = this.viewHash(view);
  }
  toast(text) { clearTimeout(this.tt); this.setState({ toast: text }); this.tt = setTimeout(() => this.setState({ toast: '' }), 2200); }
  scrollTo(id) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }, 60);
  }
  top() { setTimeout(() => { try { window.scrollTo(0, 0); } catch (e) {} }, 30); }
  openRes(id) { this.from = document.activeElement; this.openedHere = true; location.hash = '#/resource/' + id; }
  showRes(id) {
    document.title = RES.find((r) => r.id === id).title + ' · AI Beyond Chatting';
    const opened = this.state.opened.includes(id) ? this.state.opened : [...this.state.opened, id];
    store('abc.opened', opened);
    this.setState({ open: id, opened });
    setTimeout(() => { if (this.closeEl) this.closeEl.focus({ preventScroll: true }); }, 60);
  }
  closeRes() {
    if (this.openedHere) return history.back();
    history.replaceState(null, '', this.viewHash(this.state.view || 'home'));
    this.route();
  }
  hideRes() { this.openedHere = false; this.setState({ open: null }); const f = this.from; setTimeout(() => { if (f && f.isConnected) f.focus({ preventScroll: true }); }, 30); }
  toggleSave(id) {
    const has = this.state.saved.includes(id);
    const saved = has ? this.state.saved.filter((x) => x !== id) : [...this.state.saved, id];
    store('abc.saved', saved); this.setState({ saved }); this.toast(has ? 'Removed from saved' : 'Saved');
  }
  pdf(id) {
    if (load('abc.signup', null)) return this.download(id);
    this.setState({ gate: id, tried: false, sendFailed: false });
    setTimeout(() => { if (this.emailEl) this.emailEl.focus({ preventScroll: true }); }, 60);
  }
  download(id) {
    const r = RES.find((x) => x.id === id);
    const s = load('abc.signup', null);
    if (s && !s.items.includes(r.title)) store('abc.signup', { ...s, items: [...s.items, r.title] });
    if (r.pdf) { const a = document.createElement('a'); a.href = r.pdf; a.download = r.file; a.target = '_blank'; a.rel = 'noopener'; a.click(); return this.toast('Download started'); }
    // No ready-made PDF: print the open resource, with the visitor's own answers in it.
    this.toast('Choose “Save as PDF”');
    setTimeout(() => window.print(), 350);
  }
  card(r) {
    const saved = this.state.saved.includes(r.id);
    return { ...r, badge: BADGE[r.topic], saved, cta: 'Open ' + r.type.toLowerCase(), openLabel: 'Open ' + r.type.toLowerCase() + ': ' + r.title, saveLabel: (saved ? 'Remove from saved: ' : 'Save: ') + r.title, saveBg: saved ? '#FFD23F' : '#FFF3E9', saveFill: saved ? '#22102F' : 'none', open: () => this.openRes(r.id), save: () => this.toggleSave(r.id) };
  }
  renderVals() {
    const s = this.state;
    const view = s.view || 'home';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email.trim());
    const go = (v) => () => { this.setView(v, { topic: null, query: '', type: 'All' }); this.top(); };
    const jump = (id) => () => { this.setView('home'); this.scrollTo(id); };
    const nav = [['Home', go('home'), view === 'home'], ['Library', go('library'), view === 'library'], ['Saved (' + s.saved.length + ')', go('saved'), view === 'saved'], ['Kits', jump('abc-kits'), false], ['About', jump('abc-about'), false]]
      .map(([label, fn, on]) => ({ label, go: fn, current: on ? 'page' : undefined, bg: on ? '#22102F' : 'transparent', color: on ? '#FFFFFF' : '#22102F' }));
    const q = s.query.trim().toLowerCase();
    let list = RES.filter((r) => (view !== 'saved' || s.saved.includes(r.id)) && (s.type === 'All' || r.type + 's' === s.type) && (!s.topic || r.topic === s.topic) && (!q || (r.title + ' ' + r.desc + ' ' + r.topic + ' ' + r.type).toLowerCase().includes(q)));
    if (s.sort === 'old') list = [...list].reverse();
    if (s.sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    const chips = [];
    if (s.topic) chips.push({ label: s.topic, aria: 'Remove filter: ' + s.topic, clear: () => this.setState({ topic: null }) });
    if (q) chips.push({ label: '“' + s.query.trim() + '”', aria: 'Clear search', clear: () => this.setState({ query: '' }) });
    const pill = (on) => ({ on, bg: on ? '#EC4096' : 'transparent', border: on ? '#EC4096' : '#FFFFFF', color: on ? '#22102F' : '#FFFFFF' });
    const q1 = [['Using AI well', 'AI Essentials'], ['Marketing', 'Marketing'], ['Saving time', 'Productivity'], ['My career', 'Career Growth']].map(([label, t]) => ({ label, ...pill(s.quizTopic === t), pick: () => this.setState({ quizTopic: t }) }));
    const times = { '5 minutes': ['Prompt', 'Template'], '15 minutes': ['Template', 'Guide'], 'A whole evening': ['Kit', 'Guide'] };
    const q2 = Object.keys(times).map((label) => ({ label, ...pill(s.quizTime === label), pick: () => this.setState({ quizTime: label }) }));
    let quiz = [];
    if (s.quizTopic && s.quizTime) {
      const inTopic = RES.filter((r) => r.topic === s.quizTopic);
      const rank = times[s.quizTime];
      quiz = inTopic.filter((r) => rank.includes(r.type)).sort((a, b) => rank.indexOf(a.type) - rank.indexOf(b.type));
      if (s.quizTime === 'A whole evening' && !quiz.some((r) => r.type === 'Kit')) quiz = [...quiz.slice(0, 1), RES[0]];
      if (!quiz.length) quiz = inTopic;
      quiz = quiz.slice(0, 2);
    }
    const n = s.opened.length, total = RES.length;
    const cur = s.open ? this.card(RES.find((r) => r.id === s.open)) : {};
    const gate = s.gate && RES.find((r) => r.id === s.gate);
    const c = window.HUB_CONFIG.contact;
    const contact = { ...c, any: !!(c.email || c.whatsapp || c.whatsappLink || c.linkedin), mailto: 'mailto:' + c.email, copyLabel: 'Copy WhatsApp username ' + c.whatsapp,
      copyWhatsapp: c.whatsapp && !c.whatsappLink ? () => navigator.clipboard.writeText(c.whatsapp).then(() => this.toast('WhatsApp username copied'), () => this.toast(c.whatsapp)) : null };
    return {
      contact, nav, goHome: go('home'), isHome: view === 'home', isLibrary: view === 'library',
      query: s.query, onQuery: (e) => this.setState({ query: e.target.value }),
      submitSearch: (e) => { e.preventDefault(); this.scrollTo('abc-library'); },
      progressText: n + ' of ' + total + ' opened', openedCount: n, progressPct: (n / total * 100) + '%', allOpened: n >= total,
      progressMsg: n === 0 ? 'Open a resource to start your streak.' : n < 3 ? 'Nice start. Keep exploring.' : n < total ? 'You\'re on a roll. A few more to go.' : 'You opened everything.',
      q1, q2, hasQuiz: quiz.length > 0, quizCards: quiz.map((r) => this.card(r)),
      topics: TOPICS.map((t) => ({ ...t, count: RES.filter((r) => r.topic === t.name).length + ' resources', go: () => { this.setView('library', { topic: t.name, type: 'All', query: '' }); this.top(); } })),
      openMk: () => this.openRes('mk'), openCs: () => this.openRes('cs'), pdfMk: () => this.pdf('mk'), pdfCs: () => this.pdf('cs'),
      libTitle: view === 'saved' ? 'Saved' : 'All resources',
      filters: ['All', 'Kits', 'Guides', 'Prompts', 'Templates'].map((label) => { const on = s.type === label; return { label, on, bg: on ? '#22102F' : '#FFFFFF', color: on ? '#FFFFFF' : '#22102F', pick: () => this.setState({ type: label }) }; }),
      sort: s.sort, onSort: (e) => this.setState({ sort: e.target.value }),
      chips, hasChips: chips.length > 0, results: list.map((r) => this.card(r)), isEmpty: !list.length,
      emptyText: view === 'saved' && !s.saved.length ? 'Nothing saved yet. Tap the bookmark on any resource to keep it here.' : 'No resources match. Try another word or filter.',
      clearAll: go('library'),
      hasModal: !!(s.open || s.gate), sending: s.sending, sendFailed: s.sendFailed, sendLabel: s.sending ? 'One moment…' : 'Get the PDF',
      hasOpen: !!s.open, cur, is: s.open ? { [s.open]: true } : {}, close: () => this.closeRes(), closeRef: this.closeRef,
      backdrop: (e) => { if (e.target === e.currentTarget) this.closeRes(); },
      onKey: (e) => { if (e.key !== 'Escape') return; e.stopPropagation(); if (s.gate) this.setState({ gate: null }); else this.closeRes(); },
      pdfCur: () => this.pdf(s.open), toast: (t) => this.toast(t), hasToast: !!s.toast, toastText: s.toast,
      hasGate: !!gate, gateTitle: gate ? gate.title : '', closeGate: () => this.setState({ gate: null }), emailRef: this.emailRef,
      gateBackdrop: (e) => { if (e.target === e.currentTarget) this.setState({ gate: null }); },
      email: s.email, onEmail: (e) => this.setState({ email: e.target.value }), name: s.name, onName: (e) => this.setState({ name: e.target.value }),
      consent: s.consent, onConsent: (e) => this.setState({ consent: e.target.checked }),
      emailBad: s.tried && !emailOk, consentBad: s.tried && !s.consent,
      submitGate: (e) => {
        e.preventDefault();
        if (s.sending) return;
        if (!emailOk || !s.consent) return this.setState({ tried: true });
        const id = s.gate;
        const signup = { email: s.email.trim(), name: s.name.trim(), time: new Date().toISOString() };
        this.setState({ sending: true, sendFailed: false });
        sendSignup({ ...signup, resource: gate.title, botcheck: e.currentTarget.elements.botcheck.checked })
          .then(() => {
            store('abc.signup', { ...signup, items: [] });
            this.setState({ sending: false, gate: null }); this.download(id);
          }, (err) => { console.error('Sign-up not sent:', err.message); this.setState({ sending: false, sendFailed: true }); });
      }
    };
  }
}
return Component;
});
