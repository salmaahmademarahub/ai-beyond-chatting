Hub.define('Time-Audit', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #FFE27A; border-radius: 999px; padding: 4px 14px">Productivity</span><span>Prompt</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">Where Did</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">My Time Go?</span></h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; line-height: 1.6; max-width: 720px; text-wrap: pretty">Log your recurring tasks, estimate the time with and without AI, and see where the hours go back to you.</p>
</div>
<section style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 22px clamp(14px, 2.4vw, 22px)">
<div style="display: flex; flex-direction: column; gap: 14px"><sc-for list="{{ rows }}" as="r"><div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px 10px; padding-bottom: 16px; border-bottom: 2px dotted #E6D6E0"><label style="flex: 1 1 260px; min-width: 0; display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 13.5px; line-height: 1.3"><span>Task</span><input type="text" value="{{ r.task }}" onChange="{{ r.set_task }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 400"></label><label style="flex: 1 1 66px; min-width: 0; display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 13.5px; line-height: 1.3"><span>Hours now</span><input type="number" min="0" step="0.5" value="{{ r.now }}" onChange="{{ r.set_now }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 400"></label><label style="flex: 1 1 66px; min-width: 0; display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 13.5px; line-height: 1.3"><span>With AI</span><input type="number" min="0" step="0.5" value="{{ r.ai }}" onChange="{{ r.set_ai }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 400"></label><label style="flex: 1 1 66px; min-width: 0; display: flex; flex-direction: column; gap: 4px; font-weight: 600; font-size: 13.5px; line-height: 1.3"><span>Times / month</span><input type="number" min="0" step="0.5" value="{{ r.times }}" onChange="{{ r.set_times }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 400"></label><button onClick="{{ r.remove }}" aria-label="{{ r.removeLabel }}" style="flex: none; width: 44px; height: 46px; border: 0; border-radius: 14px; background: #EFEBFF; color: #22102F; display: grid; place-items: center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"></path></svg></button></div></sc-for></div>
<button onClick="{{ add }}" style="margin-top: 14px; min-height: 46px; padding: 0 22px; border: 2px solid #22102F; border-radius: 999px; background: transparent; color: #22102F; font-weight: 700; font-size: 15px">Add a task</button>
</section>
<section aria-live="polite" style="display: flex; flex-direction: column; gap: 16px"><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 16px"><div style="background: #FFFFFF; color: #22102F; border-radius: 22px; padding: 16px 22px 20px; box-shadow: 0 4px 0 #E6D6E0"><div style="font-weight: 600; font-size: 15px">Monthly hours now</div><div style="font-weight: 800; font-size: 42px; line-height: 1.2">{{ sumNow }}</div></div><div style="background: #FFFFFF; color: #22102F; border-radius: 22px; padding: 16px 22px 20px; box-shadow: 0 4px 0 #E6D6E0"><div style="font-weight: 600; font-size: 15px">With AI</div><div style="font-weight: 800; font-size: 42px; line-height: 1.2">{{ sumAi }}</div></div><div style="background: #EC4096; color: #22102F; border-radius: 22px; padding: 16px 22px 20px; box-shadow: 0 4px 0 #C42A79"><div style="font-weight: 600; font-size: 15px">Hours saved a month</div><div style="font-weight: 800; font-size: 42px; line-height: 1.2">{{ saved }}</div></div></div>
<p style="margin: 0; font-size: 15px; color: #4A3858; text-wrap: pretty">Monthly hours saved = (hours now − hours with AI) × times a month. Subtract review time; time saved is not guaranteed cash saved.</p></section>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">time-audit-prompt.txt</span>
<button data-key="k0" onClick="{{ copy }}" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k0 }}</button>
</div>
<pre style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere">Act as my productivity coach. Here is my task log for the past week: [paste tasks, time spent and how often they repeat].

Sort each task into Drop, Delegate, Automate with AI, or Keep doing myself. For each one, explain why, estimate the hours saved per month, and name the risk. Ask me questions where you lack evidence. End with the three changes I should make this week.</pre>
</div>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
  constructor(props) { super(props); this.key = 'time'; this.state = { copied: '', rows: this.draft({ rows: [
    { task: 'Weekly status report', now: '3', ai: '1', times: '4' },
    { task: 'Meeting notes and follow-ups', now: '2', ai: '0.5', times: '8' },
    { task: 'Competitor screenshots', now: '1.5', ai: '0.5', times: '4' }] }).rows }; }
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

  toSave() { return { rows: this.state.rows }; }
  renderVals() {
    const rows = this.state.rows, num = (x) => Math.max(0, parseFloat(x) || 0), f = (x) => String(Math.round(x * 10) / 10);
    const now = rows.reduce((a, r) => a + num(r.now) * num(r.times), 0), ai = rows.reduce((a, r) => a + num(r.ai) * num(r.times), 0);
    const set = (i, k) => (e) => this.keep({ rows: rows.map((r, j) => (j === i ? { ...r, [k]: e.target.value } : r)) });
    return { ...this.common(['k0']),
      rows: rows.map((r, i) => ({ ...r, set_task: set(i, 'task'), set_now: set(i, 'now'), set_ai: set(i, 'ai'), set_times: set(i, 'times'), removeLabel: 'Remove ' + (r.task || 'task'), remove: () => this.keep({ rows: rows.filter((_, j) => j !== i) }) })),
      add: () => this.keep({ rows: [...rows, { task: '', now: '', ai: '', times: '' }] }), sumNow: f(now), sumAi: f(ai), saved: f(now - ai) };
  }
}
return Component;
});
