Hub.define('Project-Context', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #D6CDFF; border-radius: 999px; padding: 4px 14px">AI Essentials</span><span>Template</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">A Project Context</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">That Sticks</span></h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; line-height: 1.6; max-width: 720px; text-wrap: pretty">Fill this once, save it as a Markdown file in your Project, and every chat starts from the same brief. Mark anything you're unsure of as unknown.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 16px">
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Company and what you sell</span><textarea rows="2" value="{{ v.company }}" onChange="{{ set.company }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Audience and their main problem</span><textarea rows="2" value="{{ v.audience }}" onChange="{{ set.audience }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Objective and primary KPI</span><textarea rows="2" value="{{ v.objective }}" onChange="{{ set.objective }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Tone of voice and words to avoid</span><textarea rows="2" value="{{ v.voice }}" onChange="{{ set.voice }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Brand colours, type and rules</span><textarea rows="2" value="{{ v.brand }}" onChange="{{ set.brand }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
<label style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 8px"><span style="font-weight: 700; font-size: 16px">Budget, timeline and confidentiality rules</span><textarea rows="2" value="{{ v.limits }}" onChange="{{ set.limits }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; resize: vertical"></textarea></label>
</div>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">project-context.md</span>
<button data-key="k0" onClick="{{ copy }}" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k0 }}</button>
</div>
<pre style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere"># Project context
Company and offer: {{company}}
Audience and main problem: {{audience}}
Objective and primary KPI: {{objective}}
Tone of voice and words to avoid: {{voice}}
Brand rules: {{brand}}
Budget, timeline and confidentiality: {{limits}}

# Working instructions
Use this context as the source of truth.
Ask for missing critical inputs; label assumptions.
Separate facts, estimates and recommendations.
Do not publish, spend money or use external services without approval.</pre>
</div>
<p style="margin: 0; background: #FFF1C2; border-radius: 16px; padding: 14px 20px; font-size: 15.5px; text-wrap: pretty"><strong>Always add:</strong> Use approved context as the source of truth. Ask for missing critical inputs. Separate facts, estimates and recommendations. Do not publish or spend money without approval.</p>
</div>
`, (DCLogic) => {
const KEYS = ["company", "audience", "objective", "voice", "brand", "limits"];
class Component extends DCLogic {
  constructor(props) { super(props); this.key = 'context'; const d = {}; KEYS.forEach((k) => { d[k] = ''; }); this.state = { copied: '', v: this.draft({ v: d }).v }; }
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
    const v = this.state.v, out = {}, set = {};
    KEYS.forEach((k) => { out[k] = (v[k] || '').trim() || 'unknown'; set[k] = (e) => this.keep({ v: { ...v, [k]: e.target.value } }); });
    return { ...this.common(['k0']), ...out, v, set };
  }
}
return Component;
});
