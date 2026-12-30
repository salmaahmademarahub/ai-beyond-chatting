Hub.define('Kit-Viewer', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: {{ badge }}; border-radius: 999px; padding: 4px 14px">{{ topic }}</span><span>{{ meta }}</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">{{ a }}</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">{{ b }}</span></h2>
</div>
<section aria-label="Pages" style="display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px"><button onClick="{{ prev }}" disabled="{{ atStart }}" style="min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 15px; opacity: {{ prevOp }}">Previous</button><div aria-live="polite" style="flex: 1 1 200px; text-align: center; font-weight: 600; font-size: 15px"><span style="font-weight: 800; font-size: 18px">{{ counter }}</span> <span style="color: #4A3858">{{ pageName }}</span></div><button onClick="{{ next }}" disabled="{{ atEnd }}" style="min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 15px; opacity: {{ nextOp }}">Next</button></div>
<div ref="{{ stripRef }}" tabindex="0" onScroll="{{ onScroll }}" onKeyDown="{{ onKey }}" role="group" aria-label="Kit pages. Use the left and right arrow keys to flip." class="abc-strip" style="display: flex; overflow-x: auto; scroll-snap-type: x mandatory; border-radius: 18px; background: #22102F; padding: 20px 0">
<sc-for list="{{ pages }}" as="g"><div style="flex: 0 0 100%; scroll-snap-align: start; display: grid; place-items: center; padding: 0 14px; box-sizing: border-box"><img src="{{ g.src }}" alt="{{ g.alt }}" loading="lazy" style="display: block; width: 100%; max-width: max(420px, min(600px, calc((100vh - 220px) * .7))); aspect-ratio: 900 / 1273; border-radius: 10px; background: #FFFFFF"></div></sc-for>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px"><sc-for list="{{ pages }}" as="g"><button onClick="{{ g.go }}" aria-label="{{ g.jump }}" aria-current="{{ g.current }}" style="padding: 0; width: 60px; height: 85px; border: 3px solid {{ g.ring }}; border-radius: 10px; overflow: hidden; background: #FFFFFF"><img src="{{ g.src }}" alt="" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover"></button></sc-for></div>
</section>
</div>
`, (DCLogic) => {
const KITS = {"mk": {"a": "AI-Powered", "b": "Marketing Kit", "topic": "Marketing", "badge": "#FFC0DA", "meta": "24 pages · EP. 03 · A4 PDF", "pages": [["mk-01", "Cover"], ["mk-02", "Welcome"], ["mk-03", "Quick start"], ["mk-04", "Context templates C01–C03"], ["mk-05", "Context templates C04–C06"], ["mk-06", "What a Skill is"], ["mk-07", "Skills S01–S02"], ["mk-08", "Skills S03–S04"], ["mk-09", "Skills S05–S06"], ["mk-10", "Skills S07–S08"], ["mk-11", "Documents D01–D02"], ["mk-12", "Documents D03–D05"], ["mk-13", "Documents D06–D08"], ["mk-14", "Workflows W01–W03"], ["mk-15", "Workflows W04–W06"], ["mk-16", "Prompts P01–P08"], ["mk-17", "Prompts P09–P16"], ["mk-18", "Prompts P17–P24"], ["mk-19", "Bonus: Claude Code setup for video editing"], ["mk-20", "FLOW: brand and budget"], ["mk-21", "FLOW: plan and production"], ["mk-22", "FLOW: video and measurement"], ["mk-23", "Governance and seven-day challenge"], ["mk-24", "Resources and final note"]]}, "cs": {"a": "Your AI", "b": "Career Strategist", "topic": "Career Growth", "badge": "#BDE8D3", "meta": "6 pages · Prompt guide · A4 PDF", "pages": [["cs-01", "Cover"], ["cs-02", "How to use it"], ["cs-03", "The prompt, part 1"], ["cs-04", "The prompt, part 2"], ["cs-05", "The prompt, part 3"], ["cs-06", "The prompt, part 4"]]}};
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { i: 0 }; this.stripRef = (el) => { this.strip = el; }; }
  go(i) {
    const n = KITS[this.props.kit || 'mk'].pages.length, t = Math.max(0, Math.min(n - 1, i));
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.want = t; clearTimeout(this.wt); this.wt = setTimeout(() => { this.want = null; }, calm ? 80 : 900);
    this.setState({ i: t });
    if (this.strip) this.strip.scrollTo({ left: t * this.strip.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  }
  componentWillUnmount() { clearTimeout(this.wt); }
  renderVals() {
    const k = KITS[this.props.kit || 'mk'], i = this.state.i, n = k.pages.length;
    return { a: k.a, b: k.b, topic: k.topic, badge: k.badge, meta: k.meta, stripRef: this.stripRef,
      pages: k.pages.map((g, j) => ({ src: 'assets/kits/' + g[0] + '.jpg', alt: 'Page ' + (j + 1) + ': ' + g[1], jump: 'Go to page ' + (j + 1) + ': ' + g[1], ring: j === i ? '#EC4096' : '#E6D6E0', current: j === i ? 'page' : undefined, go: () => this.go(j) })),
      counter: (i + 1) + ' / ' + n, pageName: k.pages[i][1], prev: () => this.go(i - 1), next: () => this.go(i + 1), atStart: i === 0, atEnd: i === n - 1, prevOp: i === 0 ? '.4' : '1', nextOp: i === n - 1 ? '.4' : '1',
      onScroll: (e) => { if (this.want != null) return; const j = Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)); if (j !== i && k.pages[j]) this.setState({ i: j }); },
      onKey: (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); this.go(i + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); this.go(i - 1); } } };
  }
}
return Component;
});
