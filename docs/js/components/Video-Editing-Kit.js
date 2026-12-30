Hub.define('Video-Editing-Kit', `
<div class="abc-r" style="box-sizing: border-box; padding: clamp(28px, 4.4vw, 48px) clamp(16px, 4.4vw, 48px) 56px; font-family: Poppins, 'Trebuchet MS', sans-serif; font-size: 16px; line-height: 1.6; color: #22102F; background: #FFF3E9 radial-gradient(circle,#F6D7C2 1.7px,transparent 2px) 0 0/22px 22px; display: flex; flex-direction: column; gap: 44px">
<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 20px">
<div style="display: flex; align-items: center; gap: 12px; font-weight: 700; font-size: 14px"><span style="background: #FFC0DA; border-radius: 999px; padding: 4px 14px">Marketing</span><span>Kit</span></div>
<h2 style="margin: 0; font-weight: 800; font-size: clamp(27px, 4.4vw, 44px); line-height: 1.15; display: flex; flex-direction: column; align-items: flex-start"><span style="background: #FFFFFF; padding: 6px 18px 9px; transform: rotate(-1.5deg); box-shadow: 0 3px 0 #E6D6E0">AI-Powered</span><span style="background: #EC4096; color: #FFFFFF; padding: 6px 20px 9px; margin-left: 20px; transform: rotate(1.2deg); box-shadow: 0 3px 0 #C42A79">Video Editing Kit</span></h2>
<div style="font-weight: 700; font-size: 21px; line-height: 1.35">From Raw Footage to Ready-to-Publish Reels</div>
<p style="margin: 0; font-size: 17px; font-weight: 600; max-width: 720px; text-wrap: pretty">The complete setup, prompts, skills, and workflows you need to start editing your videos using AI.</p>
<p style="margin: 0; max-width: 720px; text-wrap: pretty">From analyzing your footage and understanding your editing style to generating animations, captions, transitions, and exporting your final video.</p>
<div style="display: flex; flex-wrap: wrap; gap: 8px; font-weight: 600; font-size: 14.5px"><span style="background: #FFFFFF; border: 2px solid #22102F; border-radius: 999px; padding: 4px 15px">AI agents: Claude Code, Codex or Gemini CLI</span><span style="background: #FFFFFF; border: 2px solid #22102F; border-radius: 999px; padding: 4px 15px">Beginner to Advanced</span><span style="background: #FFFFFF; border: 2px solid #22102F; border-radius: 999px; padding: 4px 15px">By Salma Emara</span></div>
<p style="margin: 0; background: #FFF1C2; border-radius: 16px; padding: 14px 20px; font-size: 15.5px; text-wrap: pretty"><strong>Technical background:</strong> Not required, though some installations may require troubleshooting.</p>
</div>
<section id="ve-s01" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">01. What’s Inside</h3>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 14px"><button data-to="ve-s02" onClick="{{ jump }}" style="text-align: left; border: 0; background: #EC4096; color: #22102F; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">1</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Essential Tools &amp; Libraries</span></button>
<button data-to="ve-s03" onClick="{{ jump }}" style="text-align: left; border: 0; background: #4E2EE2; color: #FFFFFF; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">2</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Step-by-Step Setup Guide</span></button>
<button data-to="ve-s08" onClick="{{ jump }}" style="text-align: left; border: 0; background: #FF8A2B; color: #22102F; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">3</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">AI Editing Master Prompts</span></button>
<button data-to="ve-s05" onClick="{{ jump }}" style="text-align: left; border: 0; background: #0E7F54; color: #FFFFFF; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">4</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Personal Editing Style Guide</span></button>
<button data-to="ve-s04" onClick="{{ jump }}" style="text-align: left; border: 0; background: #EC4096; color: #22102F; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">5</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Reusable AI Skills</span></button>
<button data-to="ve-s11" onClick="{{ jump }}" style="text-align: left; border: 0; background: #4E2EE2; color: #FFFFFF; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">6</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Video Production Workflow</span></button>
<button data-to="ve-s12" onClick="{{ jump }}" style="text-align: left; border: 0; background: #FF8A2B; color: #22102F; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">7</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Quality Control Checklist</span></button>
<button data-to="ve-s10" onClick="{{ jump }}" style="text-align: left; border: 0; background: #0E7F54; color: #FFFFFF; border-radius: 22px; padding: 16px 18px 20px; display: block"><span style="display: block; font-weight: 800; font-size: 30px; line-height: 1.3">8</span><span style="display: block; font-weight: 600; font-size: 15.5px; line-height: 1.4">Advanced Editing Hacks</span></button></div></section>
<section id="ve-s02" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">02. Essential Tools &amp; Libraries</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">These are the tools that give your AI agent the capabilities it needs to execute your video editing workflow.</p>
<ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 14px">
<li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 20px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px"><span style="background: #EC4096; color: #22102F; border-radius: 10px; padding: 3px 13px; font-weight: 800; font-size: 17px; transform: rotate(-1.5deg)">Remotion</span><span style="font-size: 15.5px">Builds programmatic videos, animated typography, motion graphics, and reusable video templates.</span><a href="https://github.com/remotion-dev/remotion" target="_blank" rel="noopener" style="margin-top: auto; padding: 6px 0; font-weight: 700; font-size: 14.5px; overflow-wrap: anywhere">remotion-dev/remotion ↗</a></li>
<li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 20px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px"><span style="background: #4E2EE2; color: #FFFFFF; border-radius: 10px; padding: 3px 13px; font-weight: 800; font-size: 17px; transform: rotate(-1.5deg)">HyperFrames</span><span style="font-size: 15.5px">Creates HTML-based video compositions, animations, and visual sequences.</span><a href="https://github.com/heygen-com/hyperframes" target="_blank" rel="noopener" style="margin-top: auto; padding: 6px 0; font-weight: 700; font-size: 14.5px; overflow-wrap: anywhere">heygen-com/hyperframes ↗</a></li>
<li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 20px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px"><span style="background: #FF8A2B; color: #22102F; border-radius: 10px; padding: 3px 13px; font-weight: 800; font-size: 17px; transform: rotate(-1.5deg)">FFmpeg</span><span style="font-size: 15.5px">Handles video cutting, audio processing, compression, conversion, and final exports.</span><a href="https://github.com/FFmpeg/FFmpeg" target="_blank" rel="noopener" style="margin-top: auto; padding: 6px 0; font-weight: 700; font-size: 14.5px; overflow-wrap: anywhere">FFmpeg/FFmpeg ↗</a></li>
<li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 20px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px"><span style="background: #0E7F54; color: #FFFFFF; border-radius: 10px; padding: 3px 13px; font-weight: 800; font-size: 17px; transform: rotate(-1.5deg)">Whisper.cpp</span><span style="font-size: 15.5px">Transcribes speech and generates timestamps for captions and editing.</span><a href="https://github.com/ggml-org/whisper.cpp" target="_blank" rel="noopener" style="margin-top: auto; padding: 6px 0; font-weight: 700; font-size: 14.5px; overflow-wrap: anywhere">ggml-org/whisper.cpp ↗</a></li>
<li style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 16px 20px 18px; display: flex; flex-direction: column; align-items: flex-start; gap: 8px"><span style="background: #22102F; color: #FFFFFF; border-radius: 10px; padding: 3px 13px; font-weight: 800; font-size: 17px; transform: rotate(-1.5deg)">yt-dlp</span><span style="font-size: 15.5px">Retrieves permitted online video references and media from supported platforms.</span><a href="https://github.com/yt-dlp/yt-dlp" target="_blank" rel="noopener" style="margin-top: auto; padding: 6px 0; font-weight: 700; font-size: 14.5px; overflow-wrap: anywhere">yt-dlp/yt-dlp ↗</a></li>
</ul></section>
<section id="ve-s03" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">03. Setup &amp; Installation</h3>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Step 1 — Create Your Workspace</h4>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Create a new folder on your computer called <code style="font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; background: #EFEBFF; border-radius: 6px; padding: 1px 7px; font-size: .94em">AI Video Editing</code>.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Open it using Claude Code, Codex, or your preferred coding agent with local file and terminal access.</p>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Step 2 — Install Your Editing Stack</h4>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Copy and paste the following prompt.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 01 — Installation &amp; Environment Setup</span>
<button data-key="k0" onClick="{{ copy }}" aria-label="{{ lab.k0 }}: Prompt 01 — Installation &amp; Environment Setup" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k0 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 01 — Installation &amp; Environment Setup" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Act as my AI video production engineer.

I want you to set up a complete local AI-powered
video editing environment on my computer.

First, detect my operating system, hardware,
available storage, dependencies, and existing
installed tools.

Install and configure the following tools using
their official documentation and trusted sources.

1. Remotion
https://github.com/remotion-dev/remotion

2. HyperFrames
https://github.com/heygen-com/hyperframes

3. FFmpeg
https://github.com/FFmpeg/FFmpeg

4. Whisper.cpp
https://github.com/ggml-org/whisper.cpp

5. yt-dlp
https://github.com/yt-dlp/yt-dlp

Install any required dependencies, including
compatible versions of Node.js, npm, Python,
CMake, and browser rendering dependencies,
where necessary.

SETUP REQUIREMENTS

- Check existing installations before installing.
- Use stable and compatible versions.
- Prefer project-local dependencies.
- Preserve existing projects and configurations.
- Never delete or overwrite my original footage.
- Ask before making privileged system changes.
- Use a multilingual Whisper model that supports
  Arabic and English.
- Optimize the setup for my available hardware.
- Identify any additional costs or API requirements.

CREATE THE FOLLOWING WORKSPACE

AI-Video-Editing/
  01-Raw-Footage/
  02-References/
  03-Brand-Assets/
  04-Audio/
  05-Transcripts/
  06-Style-Guide/
  07-Templates/
  08-Projects/
  09-Previews/
  10-Final-Exports/
  11-Skills/
  12-Documentation/

TEST EVERY TOOL

Remotion:
Create and render a 5-second animated video.

HyperFrames:
Create and render a 5-second HTML-based animation.

FFmpeg:
Generate a sample video, trim it, extract its
audio, and export a compressed MP4.

Whisper.cpp:
Transcribe a sample speech recording and
generate timestamped subtitles.

yt-dlp:
Verify the installation and test metadata
extraction using an authorized sample URL.
Do not download copyrighted third-party media.

FINAL DELIVERABLE

Create a setup report containing:

- Installed tools.
- Installed versions.
- Installation locations.
- Dependencies.
- Test results.
- Errors and solutions.
- Remaining requirements.
- Commands I can reuse.
- Recommended next steps.

Mark every tool as PASS, FAIL, or NOT TESTED.

Do not claim that a tool is working unless
you have successfully tested it.

Save the report as SETUP.md.

Once everything has been tested, tell me
whether my editing environment is ready.</pre>
</div></section>
<section id="ve-s04" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">04. Install Your AI Editing Skills</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">AI Skills allow your agent to reuse editing instructions, workflows, and production standards across multiple videos.</p>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Official Skills</h4>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty"><strong>Remotion Skills</strong></p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Terminal command</span>
<button data-key="k1" onClick="{{ copy }}" aria-label="{{ lab.k1 }}: Terminal command" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k1 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Terminal command" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">npx skills add remotion-dev/skills</pre>
</div>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty"><strong>HyperFrames Skills</strong></p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Terminal command</span>
<button data-key="k2" onClick="{{ copy }}" aria-label="{{ lab.k2 }}: Terminal command" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k2 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Terminal command" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">npx hyperframes skills update</pre>
</div>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">These complement the rendering tools with specialized instructions for AI-assisted video creation. See the <a href="https://www.remotion.dev/docs/cli" target="_blank" rel="noopener" style="font-weight: 600">Remotion CLI docs</a>.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 02 — Build My Reusable Editing Skills</span>
<button data-key="k3" onClick="{{ copy }}" aria-label="{{ lab.k3 }}: Prompt 02 — Build My Reusable Editing Skills" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k3 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 02 — Build My Reusable Editing Skills" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Create a reusable AI video editing skill library
inside my current workspace.

Create the following specialized skills:

1. Footage Analyzer
2. Video Style Analyzer
3. Talking Head Editor
4. Arabic &amp; English Caption Generator
5. Motion Graphics Designer
6. Sound Designer
7. B-Roll Director
8. Creative Video Director
9. Video Quality Controller
10. Social Media Export Manager

For each skill, create a dedicated folder
containing a SKILL.md file.

Each skill must include:

- Skill name and description.
- Trigger conditions.
- Required inputs.
- Step-by-step workflow.
- Tools and dependencies.
- Creative guidelines.
- Technical requirements.
- Expected outputs.
- Quality control checklist.
- Common mistakes to avoid.
- Example usage.

Follow the native skill format supported
by my current AI agent.

Make the skills modular, reusable, and
independent of any specific video.

Create a master orchestration skill called
AI Video Editor that coordinates all skills
based on the requirements of each project.

Save everything in my Skills directory.

Create a README explaining how to activate
and use each skill.</pre>
</div></section>
<section id="ve-s05" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">05. Build Your Personal Editing Style</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">This is one of the most important steps in the entire workflow.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Your editing style is part of your personal brand. Your AI agent needs to understand your creative preferences before it starts editing.</p>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">What to Prepare</h4>
<ul style="margin: 0; background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 24px 18px 42px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 6px 36px; font-size: 15.5px"><li>5–10 reference videos.</li><li>Previous videos you have edited.</li><li>Brand colors.</li><li>Preferred fonts.</li><li>Logos and visual assets.</li><li>Licensed sound effects.</li><li>Examples of animations you like.</li><li>Examples of editing styles you dislike.</li></ul>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Place everything inside your References and Brand Assets folders.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 03 — Analyze My Editing Style</span>
<button data-key="k4" onClick="{{ copy }}" aria-label="{{ lab.k4 }}: Prompt 03 — Analyze My Editing Style" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k4 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 03 — Analyze My Editing Style" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Act as a senior video editor, creative director,
and motion graphics designer.

Analyze all the reference videos inside
my References folder.

Use available video analysis tools, FFmpeg,
frame extraction, scene detection, audio
analysis, and transcription.

Inspect the videos throughout their duration,
including key moments and transitions.

Do not rely solely on transcripts or thumbnails.

Analyze the following:

01. EDITING RHYTHM

- Average shot duration.
- Cut frequency.
- Jump cuts.
- Pacing.
- Hook structure.
- Pattern interrupts.
- Use of pauses.

02. TYPOGRAPHY

- Font characteristics.
- Estimated font families.
- Font sizes.
- Text hierarchy.
- Caption placement.
- Keyword highlighting.
- Arabic and English text treatment.

03. VISUAL IDENTITY

- Color palette and estimated HEX codes.
- Backgrounds.
- Gradients.
- Shadows.
- Borders.
- Stickers.
- Visual motifs.
- Graphic elements.

04. MOTION GRAPHICS

- Animation patterns.
- Transition styles.
- Entry and exit animations.
- Easing.
- Timing.
- Camera movements.
- Zoom behavior.

05. SOUND DESIGN

- Sound effect categories.
- Audio transitions.
- Sound synchronization.
- Voice clarity.
- Silence and emphasis.

06. STORYTELLING

- Hook execution.
- Visual storytelling.
- Information hierarchy.
- Emotional progression.
- Audience retention techniques.
- Call-to-action execution.

07. PRODUCTION SYSTEM

Identify which elements can be converted
into reusable editing templates.

Distinguish observed details from estimates.

Use references for creative inspiration,
without copying proprietary assets.

FINAL DELIVERABLES

Create:

- EDITING_STYLE_GUIDE.md
- DESIGN_TOKENS.json
- ANIMATION_RULES.md
- CAPTION_SYSTEM.md
- SOUND_DESIGN_GUIDE.md
- VIDEO_TEMPLATES.md
- EDITING_CHECKLIST.md

Build an original, consistent editing identity
based on my preferences.

Show me the proposed style guide before
applying it to future videos.</pre>
</div></section>
<section id="ve-s06" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">06. Build Your Personal Editing System</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Once your style guide is ready, convert it into reusable components.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 04 — Create My Video Design System</span>
<button data-key="k5" onClick="{{ copy }}" aria-label="{{ lab.k5 }}: Prompt 04 — Create My Video Design System" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k5 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 04 — Create My Video Design System" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Using my approved editing style guide,
build a reusable video design system.

Use Remotion and/or HyperFrames based on
the technical requirements of each component.

Create reusable components for:

- Hook animations.
- Animated captions.
- Keyword highlights.
- Lower thirds.
- Name and title introductions.
- Chapter transitions.
- Animated statistics.
- Comparison screens.
- Before-and-after layouts.
- Screen recording frames.
- Social media notifications.
- Chat bubbles.
- Progress bars.
- Animated lists.
- Call-to-action screens.
- End screens.
- Personal character reactions.

Make every component customizable through
a central configuration file.

Include editable properties for:

- Text
- Colors
- Fonts
- Timing
- Position
- Scale
- Animation speed
- Assets
- Aspect ratio

Support Arabic RTL, English LTR, and mixed
Arabic-English content.

Preserve correct Arabic letter shaping.

Create a visual preview showcasing every
component before using it in production.

Save all components inside my Templates folder.

Document how to reuse them in future videos.</pre>
</div></section>
<section id="ve-s07" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">07. Analyze Your Raw Footage</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Upload your footage into the Raw Footage folder.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">You can include:</p>
<ul style="margin: 0; background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 24px 18px 42px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 6px 36px; font-size: 15.5px"><li>Talking-head videos.</li><li>Voice-over recordings.</li><li>Screen recordings.</li><li>Lifestyle footage.</li><li>Event footage.</li><li>Product shots.</li><li>B-roll.</li><li>Previously edited rough cuts.</li></ul>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 05 — Footage Analysis &amp; Creative Direction</span>
<button data-key="k6" onClick="{{ copy }}" aria-label="{{ lab.k6 }}: Prompt 05 — Footage Analysis &amp; Creative Direction" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k6 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 05 — Footage Analysis &amp; Creative Direction" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Analyze all footage inside my Raw Footage folder.

Use FFmpeg, FFprobe, Whisper, and any available
visual analysis capabilities.

Create an inventory of all available footage.

For every clip, identify:

- File name.
- Duration.
- Resolution.
- Frame rate.
- Audio quality.
- Visual quality.
- Main subject.
- Key actions.
- Useful timestamps.
- Potential B-roll moments.
- Technical issues.

Transcribe all spoken content using a
multilingual model.

The footage may contain Egyptian Arabic,
English, and code-switching between both.

Preserve the original spoken language.

Identify:

- Repeated sentences.
- Multiple takes.
- Filler words.
- Long pauses.
- Mistakes.
- Strong delivery moments.
- Natural reactions.
- Potential hooks.

Recommend the strongest takes based on
clarity, confidence, pacing, and storytelling.

Create the following files:

- FOOTAGE_INVENTORY.md
- TRANSCRIPT.json
- TRANSCRIPT.srt
- BEST_TAKES.md
- BROLL_LIBRARY.md
- EDIT_DECISION_LIST.json
- CREATIVE_DIRECTION.md

Do not modify any original footage.

Present your recommendations before editing.</pre>
</div></section>
<section id="ve-s08" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">08. Edit Your First Reel</h3>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 06 — The Master AI Video Editor</span>
<button data-key="k7" onClick="{{ copy }}" aria-label="{{ lab.k7 }}: Prompt 06 — The Master AI Video Editor" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k7 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 06 — The Master AI Video Editor" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Act as my senior video editor, creative director,
motion graphics designer, and post-production
specialist.

Use my approved editing style guide, reusable
skills, design system, and brand assets.

Edit the selected footage into a polished,
engaging, vertical short-form video.

PROJECT DETAILS

Platform: Instagram Reels / TikTok
Aspect Ratio: 9:16
Resolution: 1080 × 1920
Target Duration: [Insert duration]
Target Audience: [Insert audience]
Video Objective: [Insert objective]
Content Topic: [Insert topic]
Preferred Language: [Insert language]

PHASE 1 — STORYTELLING

- Identify the strongest opening.
- Establish a clear narrative.
- Preserve my personality and natural delivery.
- Remove unnecessary repetition.
- Maintain logical continuity.
- Preserve important context and meaning.

PHASE 2 — VIDEO EDITING

- Select the strongest takes.
- Remove mistakes and unnecessary pauses.
- Preserve natural breathing.
- Apply intentional jump cuts.
- Add subtle zooms where appropriate.
- Maintain visual continuity.
- Avoid unnecessary transitions.

PHASE 3 — CAPTIONS

- Generate accurate synchronized captions.
- Support Egyptian Arabic and English.
- Preserve English technical terminology.
- Highlight important keywords.
- Keep captions readable on mobile.
- Respect platform safe areas.
- Flag uncertain transcriptions for review.

PHASE 4 — MOTION GRAPHICS

Use Remotion or HyperFrames to create:

- Animated typography.
- Relevant visual explanations.
- Keyword animations.
- Supporting graphics.
- Animated numbers.
- Screen recording highlights.
- Branded transitions.

Every graphic should support the message.

PHASE 5 — B-ROLL

Select relevant footage from my B-roll library.

Match each visual with the spoken context.

Avoid repetitive or unrelated footage.

If footage is missing, identify what is needed
and recommend a suitable alternative.

PHASE 6 — SOUND DESIGN

- Improve voice clarity.
- Reduce distracting background noise.
- Balance audio levels.
- Add subtle, relevant sound effects using
  authorized assets.
- Synchronize sound effects with motion.
- Avoid excessive sound effects.

PHASE 7 — QUALITY CONTROL

Review the entire video for:

- Caption accuracy.
- Audio synchronization.
- Visual glitches.
- Incorrect Arabic text.
- Branding consistency.
- Pacing.
- Readability.
- Missing assets.
- Black frames.
- Abrupt cuts.

PHASE 8 — EXPORT

First, generate a low-resolution preview.

Wait for my feedback before producing
the final high-quality export.

Deliver:

- Final MP4.
- Clean version without captions.
- SRT subtitles.
- Editable source files.
- Thumbnail options.
- Editing report.
- Project configuration file.

Keep all original footage untouched.
Save every revision as a separate version.</pre>
</div></section>
<section id="ve-s09" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">09. My Personal Workflow</h3>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">The Hybrid Editing Method</h4>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Personally, I prefer to make the initial cuts myself, select my favorite takes, and control the storytelling before handing the video over to AI for post-production.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">This gives me more creative control over the final output while saving time on repetitive editing tasks.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Prompt 07 — Edit My Existing Rough Cut</span>
<button data-key="k8" onClick="{{ copy }}" aria-label="{{ lab.k8 }}: Prompt 07 — Edit My Existing Rough Cut" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k8 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Prompt 07 — Edit My Existing Rough Cut" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">I have already completed the rough cut of
this video.

Treat the provided video as a locked timeline.

Do not:

- Remove any spoken sentences.
- Rearrange the storyline.
- Change the duration.
- Replace my voice.
- Change the original meaning.
- Add unnecessary cuts.

Your responsibility is post-production.

Apply my approved editing style guide and add:

- Synchronized captions.
- Animated typography.
- Motion graphics.
- Relevant B-roll overlays.
- Visual explanations.
- Subtle zooms.
- Sound effects.
- Audio enhancements.
- Branded elements.
- Call-to-action animations.

Preserve the timing of my original footage.

Generate a preview for review before
exporting the final version.</pre>
</div></section>
<section id="ve-s10" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">10. Advanced Editing Hacks</h3>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 01 — Edit Through Text</h4>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Make changes to your video through the transcript.</p>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 01 · Prompt</span>
<button data-key="k9" onClick="{{ copy }}" aria-label="{{ lab.k9 }}: Hack 01 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k9 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 01 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Generate a timestamped transcript of my video.

Allow me to identify sentences or words
I want to remove.

Translate my approved transcript edits into
precise video cuts while preserving natural
speech, breathing, and continuity.

Generate a preview of the revised timeline.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 02 — Create Multiple Hooks</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 02 · Prompt</span>
<button data-key="k10" onClick="{{ copy }}" aria-label="{{ lab.k10 }}: Hack 02 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k10 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 02 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Analyze my existing footage and create
three alternative opening sequences.

Version A: Curiosity-driven.
Version B: Contrarian.
Version C: Problem-driven.

Use only my existing recorded statements.

Keep the remaining video identical across
all three versions.

Export each version separately for testing.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 03 — Build Your Own B-Roll Library</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 03 · Prompt</span>
<button data-key="k11" onClick="{{ copy }}" aria-label="{{ lab.k11 }}: Hack 03 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k11 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 03 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Analyze my existing footage and build a
searchable B-roll library.

Categorize clips by:

- Location
- Activity
- Emotion
- Camera angle
- Subject
- Lighting
- Visual quality
- Relevant keywords

Include exact timestamps and suggested
content use cases.

Create a searchable CSV and JSON index
for future editing projects.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 04 — Add Your Personal Character</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 04 · Prompt</span>
<button data-key="k12" onClick="{{ copy }}" aria-label="{{ lab.k12 }}: Hack 04 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k12 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 04 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Use the personal character assets inside
my Brand Assets folder.

Select appropriate character reactions based
on the context of my script.

Examples:

- Surprise when introducing unexpected facts.
- Thinking when asking questions.
- Pointing when explaining concepts.
- Confusion when presenting common mistakes.
- Celebration when revealing results.

Animate the character using subtle movements.

Keep the character consistent, avoid covering
important content, and preserve its original
facial identity.

Use reactions selectively.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 05 — Repurpose One Video</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 05 · Prompt</span>
<button data-key="k13" onClick="{{ copy }}" aria-label="{{ lab.k13 }}: Hack 05 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k13 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 05 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Transform my existing video into:

- One Instagram Reel.
- One TikTok version.
- One YouTube Short.
- Three short highlight clips.
- Three Instagram Story segments.
- One LinkedIn video.
- One teaser.

Adapt the framing, pacing, captions, and
opening for each platform.

Preserve the original message and only use
segments supported by the source footage.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 06 — AI Video Critic</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 06 · Prompt</span>
<button data-key="k14" onClick="{{ copy }}" aria-label="{{ lab.k14 }}: Hack 06 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k14 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 06 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">Act as a critical short-form content strategist.

Review my edited video from the perspective
of someone scrolling through social media.

Evaluate:

- First three seconds.
- Hook strength.
- Clarity.
- Pacing.
- Visual hierarchy.
- Information density.
- Caption readability.
- Storytelling.
- Emotional engagement.
- Call to action.

Score each category out of 10.

Identify specific timestamps where viewers
might lose interest.

Explain your reasoning and recommend
practical improvements.

Distinguish creative predictions from actual
audience retention data.</pre>
</div>
<h4 style="margin: 8px 0 -4px; font-weight: 800; font-size: 19px; line-height: 1.35">Hack 07 — Batch Editing</h4>
<div data-window style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; overflow: hidden">
<div class="abc-win" style="display: flex; align-items: center; gap: 7px; padding: 8px 10px 8px 20px; background: #EFEBFF"><span style="width: 12px; height: 12px; border-radius: 50%; background: #EC4096"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #FF8A2B"></span><span style="width: 12px; height: 12px; border-radius: 50%; background: #4E2EE2"></span>
<span style="flex: 1; min-width: 0; padding-left: 8px; font-weight: 700; font-size: 14.5px; line-height: 1.3; overflow-wrap: anywhere">Hack 07 · Prompt</span>
<button data-key="k15" onClick="{{ copy }}" aria-label="{{ lab.k15 }}: Hack 07 · Prompt" style="flex: none; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; background: #22102F; color: #FFFFFF; font-weight: 700; font-size: 14.5px">{{ lab.k15 }}</button>
</div>
<pre tabindex="0" role="region" aria-label="Hack 07 · Prompt" style="margin: 0; padding: 20px 22px 24px; font-family: 'IBM Plex Mono', ui-monospace, Menlo, monospace; font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; max-height: 460px; overflow-y: auto">I have multiple videos inside my project folder.

For each video:

- Create a separate project.
- Analyze its footage.
- Apply my approved editing style.
- Generate captions.
- Add relevant motion graphics.
- Process audio.
- Create a preview.
- Generate a quality control report.

Reuse my existing templates and components.

Process one representative video first.

Wait for my approval before applying the
workflow to the remaining videos.

Create a production tracker showing the
status of every video.</pre>
</div></section>
<section id="ve-s11" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">11. Your Reusable Editing Workflow</h3>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px">
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #EC4096; color: #22102F; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">1</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Creative Direction</strong><span style="flex: 1 1 170px">Claude Code / Codex</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Creative brief</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #4E2EE2; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">2</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Media Inspection</strong><span style="flex: 1 1 170px">FFprobe</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Footage inventory</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #FF8A2B; color: #22102F; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">3</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Transcription</strong><span style="flex: 1 1 170px">Whisper.cpp</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Timestamped transcript</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #0E7F54; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">4</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Rough Cutting</strong><span style="flex: 1 1 170px">FFmpeg</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Clean timeline</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #22102F; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">5</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Motion Graphics</strong><span style="flex: 1 1 170px">Remotion</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Animated components</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #EC4096; color: #22102F; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">6</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">HTML Animations</strong><span style="flex: 1 1 170px">HyperFrames</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Visual sequences</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #4E2EE2; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">7</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Captions</strong><span style="flex: 1 1 170px">Whisper + Remotion</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Animated subtitles</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #FF8A2B; color: #22102F; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">8</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Sound Processing</strong><span style="flex: 1 1 170px">FFmpeg</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Enhanced audio</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #0E7F54; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">9</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Quality Control</strong><span style="flex: 1 1 170px">AI Agent + Human Review</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Reviewed preview</span></span></li>
<li style="background: #FFFFFF; border-radius: 18px; box-shadow: 0 4px 0 #E6D6E0; padding: 12px 18px 12px 14px; display: flex; gap: 14px; align-items: center"><span style="flex: none; width: 34px; height: 34px; border-radius: 11px; background: #22102F; color: #FFFFFF; font-weight: 800; font-size: 16px; display: grid; place-items: center; transform: rotate(-4deg)">10</span><span style="flex: 1; display: flex; flex-wrap: wrap; gap: 0 18px; font-size: 15.5px"><strong style="flex: 1 1 170px">Final Export</strong><span style="flex: 1 1 170px">FFmpeg / Remotion</span><span style="flex: 1 1 170px; color: #0E6B47; font-weight: 600">→ Publish-ready video</span></span></li>
</ol></section>
<section id="ve-s12" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #4E2EE2; color: #FFFFFF; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">12. Final Quality Checklist</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Before publishing your video, check the following.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 14px"><div data-check style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 16px"><h4 style="margin: 0 0 6px; font-weight: 800; font-size: 19px">Content</h4><label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c0" checked="{{ ticks.c0 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Strong opening.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c1" checked="{{ ticks.c1 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Clear message.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c2" checked="{{ ticks.c2 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Natural storytelling.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c3" checked="{{ ticks.c3 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>No unnecessary repetition.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c4" checked="{{ ticks.c4 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Relevant call to action.</span></label></div>
<div data-check style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 16px"><h4 style="margin: 0 0 6px; font-weight: 800; font-size: 19px">Visuals</h4><label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c5" checked="{{ ticks.c5 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Consistent brand identity.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c6" checked="{{ ticks.c6 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Accurate typography.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c7" checked="{{ ticks.c7 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Correct Arabic and English alignment.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c8" checked="{{ ticks.c8 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>No overlapping elements.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c9" checked="{{ ticks.c9 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Appropriate B-roll.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c10" checked="{{ ticks.c10 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Mobile-friendly captions.</span></label></div>
<div data-check style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 16px"><h4 style="margin: 0 0 6px; font-weight: 800; font-size: 19px">Audio</h4><label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c11" checked="{{ ticks.c11 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Clear voice.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c12" checked="{{ ticks.c12 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Balanced sound effects.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c13" checked="{{ ticks.c13 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>No audio clipping.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c14" checked="{{ ticks.c14 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Accurate synchronization.</span></label></div>
<div data-check style="background: #FFFFFF; border-radius: 22px; box-shadow: 0 4px 0 #E6D6E0; padding: 18px 22px 16px"><h4 style="margin: 0 0 6px; font-weight: 800; font-size: 19px">Technical</h4><label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c15" checked="{{ ticks.c15 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Correct aspect ratio.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c16" checked="{{ ticks.c16 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Appropriate resolution.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c17" checked="{{ ticks.c17 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>No missing assets.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c18" checked="{{ ticks.c18 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>No accidental black frames.</span></label>
<label style="display: flex; gap: 12px; align-items: center; min-height: 44px; font-size: 15.5px; cursor: pointer"><input type="checkbox" data-t="c19" checked="{{ ticks.c19 }}" onChange="{{ tick }}" style="flex: none; width: 24px; height: 24px; margin: 0; accent-color: #C42A79"><span>Final video reviewed from beginning to end.</span></label></div></div></section>
<section id="ve-s13" style="scroll-margin-top: 90px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0 0 4px; width: fit-content; background: #FFFFFF; color: #22102F; padding: 4px 16px 7px; font-weight: 800; font-size: 23px; line-height: 1.25; transform: rotate(-1.2deg)">A Note from Salma</h3>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">The biggest difference in AI-powered video editing comes from building your own creative system.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">The more context you give your AI agent about your brand, personality, editing preferences, and audience, the more consistent your output can become.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">Build your style guide once. Develop your reusable skills. Create your own templates. Keep refining them with every video.</p>
<p style="margin: 0; font-size: 16px; max-width: 720px; text-wrap: pretty">And always keep your creative judgment in the process.</p>
<div style="width: fit-content; background: #EC4096; color: #FFFFFF; font-weight: 800; font-size: 20px; line-height: 1.35; padding: 8px 20px 11px; transform: rotate(-1deg); box-shadow: 0 3px 0 #C42A79">Your creativity. Your identity. AI-powered execution.</div></section>
</div>
`, (DCLogic) => {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    let ticks = {};
    try { ticks = JSON.parse(localStorage.getItem('abc.draft.video')) || {}; } catch (e) {}
    this.state = { copied: '', ticks };
  }
  componentWillUnmount() { clearTimeout(this.ct); }
  copyText(text, key) {
    const done = () => { this.setState({ copied: key }); clearTimeout(this.ct); this.ct = setTimeout(() => this.setState({ copied: '' }), 1800); if (typeof this.props.notify === 'function') this.props.notify('Copied'); };
    const old = () => { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); if (ok) done(); };
    try { navigator.clipboard.writeText(text).then(done, old); } catch (e) { old(); }
  }
  renderVals() {
    const lab = {};
    for (let i = 0; i < 16; i++) lab['k' + i] = this.state.copied === 'k' + i ? 'Copied' : 'Copy';
    return {
      lab, ticks: this.state.ticks,
      copy: (e) => { const b = e.currentTarget; this.copyText(b.closest('[data-window]').querySelector('pre').textContent, b.dataset.key); },
      tick: (e) => {
        const ticks = { ...this.state.ticks, [e.currentTarget.dataset.t]: e.currentTarget.checked };
        this.setState({ ticks });
        try { localStorage.setItem('abc.draft.video', JSON.stringify(ticks)); } catch (err) {}
      },
      jump: (e) => {
        const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.getElementById(e.currentTarget.dataset.to).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      }
    };
  }
}
return Component;
});
