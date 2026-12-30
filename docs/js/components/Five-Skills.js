Hub.define('Five-Skills', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #BDE8D3; border-radius: 999px; padding: 4px 14px">Career Growth</span><span>Guide</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">Five Skills</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">Beyond the Prompt</span></h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; line-height: 1.6; max-width: 720px; text-wrap: pretty">Everyone has the same AI tools. These five skills are what make your results different. Rate yourself honestly, then practise on one business case.</p>
</div>
<section style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 10px clamp(16px, 3vw, 28px)">
<sc-for list="{{ skills }}" as="s"><label style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 6px 32px; align-items: center; padding: 16px 0; border-top: {{ s.line }}"><span><span style="display: block; font-weight: 700; font-size: 17.5px; line-height: 1.35">{{ s.name }}</span><span style="display: block; font-size: 15px; line-height: 1.5; color: #4A3858">{{ s.meaning }}</span></span><span style="display: flex; align-items: center; gap: 16px"><input type="range" min="1" max="10" step="1" value="{{ s.value }}" onChange="{{ s.set }}" aria-label="{{ s.name }}" style="flex: 1; min-width: 0; height: 44px; margin: 0; accent-color: #EC4096"><span style="flex: none; width: 44px; height: 44px; border-radius: 14px; background: #FFC9DE; display: grid; place-items: center; font-weight: 800; font-size: 19px">{{ s.value }}</span></span></label></sc-for>
</section>
<section aria-live="polite" style="background: #4E2EE2; color: #FFFFFF; border-radius: 22px; padding: 22px 26px 26px"><h3 style="margin: 0 0 6px; font-weight: 800; font-size: 23px; line-height: 1.3">Practise next: {{ lowest }}</h3><div style="font-size: 17px; font-weight: 500; text-wrap: pretty">{{ task }}</div></section>
<section style="background: #22102F radial-gradient(circle,#3A2450 1.7px,transparent 2px) 0 0/22px 22px; color: #FFFFFF; border-radius: 22px; padding: 28px 28px 32px"><h3 style="margin: 0 0 18px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">The business case</h3><p style="margin: 0; font-size: 17px; line-height: 1.65; text-wrap: pretty">Your manager says: "Sign-ups are flat. Fix it." Before opening any AI tool, write the real question, the data you'd need, two hypotheses and what you would ship by Friday. Then ask AI to challenge each one.</p></section>
<p style="margin: 0; font-size: 15px; font-style: italic; color: #4A3858">A self-rating to guide practice, not a verdict. Score it again in 30 days.</p>
</div>
`, (DCLogic) => {
const S = [["Domain Expertise", "Knowing your field well enough to spot when AI is wrong.", "Rewrite one AI answer in your area and list every correction you made."], ["Critical Thinking", "Questioning sources, numbers and assumptions.", "Ask AI for its three weakest assumptions, then check each against real data."], ["Problem Framing", "Turning a vague ask into a clear question.", "Write the problem in one sentence with the decision it informs and its success metric."], ["Systems Thinking", "Seeing how one change moves the rest of the business.", "Map what a 20% budget cut touches: channels, team, timeline and KPIs."], ["Execution", "Shipping something real and measuring it.", "Take one recommendation live this week with an owner, a date and a stop rule."]];
class Component extends DCLogic {
  constructor(props) { super(props); this.key = 'skills'; this.state = { v: this.draft({ v: [5, 5, 5, 5, 5] }).v }; }
  copyText(text, key) {
    const done = () => { this.setState({ copied: key }); clearTimeout(this.ct); this.ct = setTimeout(() => this.setState({ copied: '' }), 1800); if (typeof this.props.notify === 'function') this.props.notify('Copied'); };
    const old = () => { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); if (ok) done(); };
    try { navigator.clipboard.writeText(text).then(done, old); } catch (e) { old(); }
  }
  componentWillUnmount() { clearTimeout(this.ct); }
  draft(d) { try { return { ...d, ...(JSON.parse(localStorage.getItem('abc.draft.' + this.key)) || {}) }; } catch (e) { return d; } }
  keep(patch) { this.setState(patch, () => { try { localStorage.setItem('abc.draft.' + this.key, JSON.stringify(this.toSave())); } catch (e) {} }); }
  common(keys) {
    const lab = {}; keys.forEach((k) => { lab[k] = this.state.copied === k ? 'Copied' : 'Copy'; });
    return { lab, copy: (e) => { const b = e.currentTarget; this.copyText(b.closest('[data-window]').querySelector('pre').textContent, b.dataset.key); } };
  }

  toSave() { return { v: this.state.v }; }
  renderVals() {
    const v = this.state.v, low = v.indexOf(Math.min(...v));
    return { lowest: S[low][0], task: S[low][2], skills: S.map((s, i) => ({ name: s[0], meaning: s[1], value: v[i], line: i ? '2px dotted #E6D6E0' : '0', set: (e) => { const n = [...v]; n[i] = Number(e.target.value); this.keep({ v: n }); } })) };
  }
}
return Component;
});
