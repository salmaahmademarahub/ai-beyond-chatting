Hub.define('Three-Formats', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #FFC0DA; border-radius: 999px; padding: 4px 14px">Marketing</span><span>Guide</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">One Concept,</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">Three Formats</span></h2>
<p style="margin: 0; font-size: 17px; font-weight: 500; line-height: 1.6; max-width: 720px; text-wrap: pretty">Keep the idea, change the frame. Pick a format to see how the same concept adapts.</p>
</div>
<section style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 32px 40px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 24px">
<label style="display: flex; flex-direction: column; gap: 8px; font-weight: 700; font-size: 16px"><span>Your headline</span><input type="text" maxlength="60" value="{{ headline }}" onChange="{{ setHeadline }}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 9px 14px; border: 2px solid #D9C6D4; border-radius: 12px; background: #FFFFFF; color: #22102F; font-size: 15px; line-height: 1.5; font-weight: 500; font-size: 16px"></label>
<div style="display: flex; flex-wrap: wrap; gap: 8px"><sc-for list="{{ formats }}" as="f"><button onClick="{{ f.pick }}" aria-pressed="{{ f.on }}" style="min-height: 46px; padding: 0 18px; border-radius: 999px; border: 2px solid #22102F; background: {{ f.bg }}; color: {{ f.color }}; font-weight: 700; font-size: 15px">{{ f.label }}</button></sc-for></div>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px"><sc-for list="{{ tips }}" as="t"><li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 13px 18px; font-weight: 500; font-size: 15.5px; line-height: 1.5">{{ t }}</li></sc-for></ul>
</div>
<div style="min-height: 500px; display: grid; place-items: center"><div style="box-sizing: border-box; width: {{ phoneW }}; height: {{ phoneH }}; background: #22102F; border-radius: 38px; padding: 12px; box-shadow: 0 6px 0 #E6D6E0"><div style="box-sizing: border-box; height: 100%; border-radius: 27px; overflow: hidden; background: #FFC9DE radial-gradient(circle,#F7A9C9 2.4px,transparent 2.8px) 0 0/30px 30px; padding: 26px 18px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 12px; text-align: center">
<div style="min-height: 34px"><sc-if value="{{ isReel }}"><span style="display: inline-block; background: #E2263A; color: #FFFFFF; font-weight: 800; line-height: 1.2; font-size: 16px; padding: 6px 12px; transform: rotate(-4deg)">0–3s HOOK</span></sc-if><sc-if value="{{ isCarousel }}"><span style="display: inline-block; background: #22102F; color: #FFFFFF; border-radius: 999px; font-weight: 700; font-size: 14px; padding: 4px 14px">1 / 5</span></sc-if></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 22px; max-width: 100%"><span style="background: #FFFFFF; font-weight: 800; line-height: 1.2; font-size: 26px; padding: 10px 14px 12px; transform: rotate(-2deg); box-shadow: 0 3px 0 #E39ABB; overflow-wrap: anywhere">{{ headline }}</span><sc-if value="{{ isStory }}"><span style="background: #4E2EE2; color: #FFFFFF; border-radius: 999px; font-weight: 700; font-size: 15px; padding: 8px 18px">Poll: You or AI?</span></sc-if></div>
<div style="font-weight: 700; font-size: 15px; background: #FFFFFF; border-radius: 999px; padding: 3px 14px">{{ foot }}</div>
</div></div></div>
</section>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">three-formats-prompt.txt</span>
<button data-key="k0" onClick="{{ copy }}" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k0 }}</button>
</div>
<pre style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere">Adapt this concept for a Reel, a carousel and a Story: [concept and headline].

Reel: 15 seconds; hook in 0–3s, value in 3–12s, CTA in 12–15s; durations must sum to 15.
Carousel: 5 slides at 1080×1350; one idea per slide; last slide is the CTA.
Story: 3 frames at 1080×1920; one interactive sticker; keep text inside safe zones.
Keep claims evidence-based and the brand voice consistent.</pre>
</div>
</div>
`, (DCLogic) => {
const F = {
  reel: { label: 'Reel · 9:16', w: '270px', h: '480px', foot: 'Captions on', tips: ['Hook in the first 3 seconds, before any logo.', 'Show the product doing the job by second 12.', 'Burn in captions; most people watch muted.'] },
  carousel: { label: 'Carousel · 4:5', w: '304px', h: '380px', foot: 'Swipe →', tips: ['Slide 1 is the promise; slides 2–4 deliver one point each.', 'Keep the same layout grid on every slide.', 'Last slide carries one CTA, nothing else.'] },
  story: { label: 'Story · 9:16', w: '270px', h: '480px', foot: 'Frame 1 of 3', tips: ['Three frames: tension, answer, action.', 'Add one sticker (a poll or quiz) to invite a reply.', 'Keep text away from the top and bottom safe zones.'] }
};
class Component extends DCLogic {
  constructor(props) { super(props); this.key = 'formats'; this.state = { copied: '', fmt: 'reel', ...this.draft({ headline: 'Less chaos. More flow.' }) }; }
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

  toSave() { return { headline: this.state.headline }; }
  renderVals() {
    const k = this.state.fmt, f = F[k];
    return { ...this.common(['k0']), headline: this.state.headline, setHeadline: (e) => this.keep({ headline: e.target.value }),
      formats: Object.keys(F).map((x) => ({ label: F[x].label, on: x === k, bg: x === k ? '#22102F' : '#FFFFFF', color: x === k ? '#FFFFFF' : '#22102F', pick: () => this.setState({ fmt: x }) })),
      tips: f.tips, phoneW: f.w, phoneH: f.h, foot: f.foot, isReel: k === 'reel', isCarousel: k === 'carousel', isStory: k === 'story' };
  }
}
return Component;
});
