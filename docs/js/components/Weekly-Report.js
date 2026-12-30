Hub.define('Weekly-Report', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #FFE27A; border-radius: 999px; padding: 4px 14px">Productivity</span><span>Template</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">The Weekly</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">Report</span></h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; line-height: 1.6; max-width: 720px; text-wrap: pretty">Drop in this week's raw numbers. The KPIs calculate themselves, so AI can spend its time on what they mean.</p>
</div>
<section style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 24px clamp(16px, 2.6vw, 26px) 26px"><p style="margin: 0 0 16px; font-size: 15px; font-style: italic; color: #4A3858">Sample numbers, for illustration.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 16px; align-items: end">
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Impressions</span><input type="number" min="0" value="{{ v.imp }}" onChange="{{ set.imp }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Clicks</span><input type="number" min="0" value="{{ v.clk }}" onChange="{{ set.clk }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Spend (EGP)</span><input type="number" min="0" value="{{ v.spend }}" onChange="{{ set.spend }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Attributed installs</span><input type="number" min="0" value="{{ v.inst }}" onChange="{{ set.inst }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Registered users</span><input type="number" min="0" value="{{ v.reg }}" onChange="{{ set.reg }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Activated users</span><input type="number" min="0" value="{{ v.act }}" onChange="{{ set.act }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-weight: 700; font-size: 14.5px; line-height: 1.35"><span>Attributed revenue (EGP)</span><input type="number" min="0" value="{{ v.rev }}" onChange="{{ set.rev }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
</div></section>
<section aria-live="polite" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px">
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">CTR</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #C42A79">{{ ctr }}</div><div style="font-size: 14.5px; color: #4A3858">Clicks / impressions</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">CPC</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #4E2EE2">{{ cpc }}</div><div style="font-size: 14.5px; color: #4A3858">Spend / clicks</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">CPI</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #C9560A">{{ cpi }}</div><div style="font-size: 14.5px; color: #4A3858">Spend / attributed installs</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">Activation rate</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #0E7F54">{{ activation_rate }}</div><div style="font-size: 14.5px; color: #4A3858">Activated / registered</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">Activation cost</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #C42A79">{{ activation_cost }}</div><div style="font-size: 14.5px; color: #4A3858">Spend / activated users</div></div>
<div style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 22px 20px"><div style="font-weight: 700; font-size: 16px">ROAS</div><div style="font-weight: 800; font-size: 34px; line-height: 1.3; color: #4E2EE2">{{ roas }}</div><div style="font-size: 14.5px; color: #4A3858">Revenue / ad spend</div></div>
</section>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">weekly-report-prompt.txt</span>
<button data-key="k0" onClick="{{ copy }}" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k0 }}</button>
</div>
<pre style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere">Act as my marketing performance analyst. This week's KPIs:
- CTR: {{ctr}}
- CPC: {{cpc}}
- CPI: {{cpi}}
- Activation rate: {{activation_rate}}
- Activation cost: {{activation_cost}}
- ROAS: {{roas}}

Compare them with last week: [paste last week's numbers]. Separate correlation from causation, flag anomalies, give the top three insights and propose three experiments with owners and stop rules. Use N/A where a denominator is zero.</pre>
</div>
</div>
`, (DCLogic) => {
const DEF = {"imp": "48000", "clk": "960", "spend": "9600", "inst": "240", "reg": "168", "act": "101", "rev": "14400"};
class Component extends DCLogic {
  constructor(props) { super(props); this.key = 'weekly'; this.state = { copied: '', v: this.draft({ v: DEF }).v }; }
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
    const v = this.state.v, n = {}, set = {};
    Object.keys(DEF).forEach((k) => { n[k] = Math.max(0, parseFloat(v[k]) || 0); set[k] = (e) => this.keep({ v: { ...v, [k]: e.target.value } }); });
    const div = (a, b, f) => (b > 0 ? f(a / b) : 'N/A'), pct = (x) => (x * 100).toFixed(1) + '%', egp = (x) => 'EGP ' + x.toFixed(2);
    return { ...this.common(['k0']), v, set, ctr: div(n.clk, n.imp, pct), cpc: div(n.spend, n.clk, egp), cpi: div(n.spend, n.inst, egp), activation_rate: div(n.act, n.reg, pct), activation_cost: div(n.spend, n.act, egp), roas: div(n.rev, n.spend, (x) => x.toFixed(2) + '×') };
  }
}
return Component;
});
