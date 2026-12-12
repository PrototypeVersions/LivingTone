# LivingTone
An instrument for musical discovery. A standalone static guitar exploration studio with verified Fender TMP live MIDI, browser audio layers, and planned Chase Bliss hardware integration. See [HANDOFF.md](HANDOFF.md) for the current technical status and verified findings.

## Publish and open
In repository Settings → Pages, select Deploy from a branch, main, / (root), Save. Expected URL: https://prototypeversions.github.io/LivingTone/. Alternatively serve the folder on localhost. Chrome or Edge recommended. No backend, paid subscription or API key.

## Start now
Demo mode requires no equipment. Explore eight built-in sessions, virtual knobs, chords, a timeline, JSON import/export and related variations. Demo mode displays intended controls and timing, not simulated audio.

To test Blooper: guitar → Blooper → Yamaha, clean tone, low volume. Power the pedal normally; connect the USB-C to Micro-B data cable, close BLIP and other MIDI software, discover MIDI outputs. Select the correct output and channel, arm only Blooper, and use the CC14 low-volume test with a disposable active loop in playback. Factory TRS MIDI channel is 2. USB MIDI performance CC support on actual firmware is not yet verified; if it fails, disarm and use the forthcoming ring-active MIDIbox and CME interface. Seeing the USB device is not proof that performance commands work.

Apply starting settings before starting automation. Keep the tab visible and Mac awake. Stop automation leaves last controls and audio intact; use Blooper Stop to stop audio. No physical knob readback. Start with DIP switches off and save/load toggle centered.

## Creative direction
The owner explicitly permits replacing and erasing Blooper recordings to enable creative sessions. Support active-loop transport (record/play/overdub/stop/undo/redo/erase), saved-loop recall, evolving parameter timelines, hands-off and guided capture experiments. A visible permission switch enables active-loop replacement in imported or built-in sequences. Do not erase merely by importing. Saved-slot writing currently remains manual (hold right stomp and issue PC per manual); do not pretend it is implemented. Some commands and timing are untested and the UI cannot know actual pedal state. Repeating a capture session can erase the preceding performance, including if nobody is playing: for indefinitely unattended playback choose a non-capture session.

## Hardware notes
Use separate channels on shared MIDI output. MOOD UI channel 3 is a proposed assignment, not a factory default. Configure the actual pedal later. MOOD MkI has no MIDI clock sync. DIP switch guidance remains manual. The Fender is controlled over USB MIDI; Yamaha live control is not implemented. Plan separate instrument-level Fender FX loops for both mono pedals, stereo output to Yamaha AUX at low volume; alternatively use Fender headphones. MIDI and audio wiring are separate.

## Next steps / AI handoff
- Validate direct USB CC14, knob controls, transport and phase timing on disposable loops. Add browser automated tests and device-state calibration.
- Test MOOD MkI via CME/MIDIbox, validate the newly implemented channel bypass and captured-fragment control against actual hardware. Expand into two-pedal generative sequences, parameter modulation shapes, bounded randomization, and a session builder.
- Add flexible timeline editing, manual override, recording cues, variable phase lengths, persistent favorites, and richer neck illustrations. Distinguish playback-only sequences from intentional recapture.
- Inspect existing Claude Fender and Yamaha ZIP archives when available; validate file generation and import rather than guessing formats. Add Fender MIDI recall, external effect routing presets, Yamaha alternative amp presets, audio capture and reactive control.
- Refactor standalone index.html into modules and tests. No claims of hardware-tested sounds until auditioned. See FORMAT.md for interoperable AI presets.

## Sources
Blooper official MIDI chart: https://blooper.chasebliss.com/midi/docs/midi-manual.pdf
Blooper product/support: https://www.chasebliss.com/blooper
BLIP: https://blip.chasebliss.com/
MOOD original: https://www.chasebliss.com/mood
MOOD map cross-check: https://midi.guide/d/chase-bliss/mood/
Web MIDI: https://developer.mozilla.org/en-US/docs/Web/API/Web_MIDI_API

## Independent motion / v0.2
The Living Planet session contains four independently timed tracks. Each is evaluated using elapsed session time (not phase time); the phase timeline can repeat without resetting these tracks. Shapes: sine, triangle, smooth seeded wander and stepped seeded variation. Tracks override timeline values for the same parameter. Editing motion, adding a new track, or generating an ecosystem stops automation until explicitly restarted. Use playback-only sessions for unattended listening. Save favorite session definitions in local browser storage, and export JSON to back them up. No audio is saved by the website.
MOOD MkI channel commands use documented CC103 values 0, 45, 85 and 127. Both original Chase Bliss pedals default to MIDI channel 2: physically isolate the MOOD when assigning channel 3 via power-on footswitch procedure and a PC on channel 3; avoid inadvertently reconfiguring the Blooper. The original MOOD MIDI chart is https://www.chasebliss.com/s/MOOD_MIDI-Manual_Pedal_Chase-Bliss.pdf .
Tests: run node --test tests/motion.test.cjs (Node 18+). The inline app was also checked in a simulated DOM, not a real browser or physical hardware. Historical note: Fender preset import and editing have since been verified; see hardware milestones and HANDOFF.md.

## TMP Live Studio — USB test
Connect the Fender directly over USB-C with a data cable, enable USB Receive MIDI PC and CC, receive channel OMNI or 1. Save any unsaved edits and turn output down. Discover MIDI outputs, select the Fender port under Tone Master Pro, channel 1, then arm only that target. Choose an existing My Presets number and recall it; observe the hardware screen. Fender bank CC0 uses 0–3; wire program number is zero-based within each bank. Example preset 157 sends CC0=1 then PC=28. No file import or preset writing occurs. Expression CC1–4 require assignments in the current preset; effect footswitch CC21–24 and 26–29 control assigned switches. Independent TMP motion is separate from session JSON at present. The tests described here were initially mocked; the user subsequently confirmed recall, all eight switches, all four expressions, and automatic reverb motion. See Fender support firmware notes: https://support.fender.com/hc/en-us/articles/46768129660315-Fender-Tone-Master-Pro-Firmware-and-Pro-Control-App-Updates . Receive clock is not needed for these tests and may be disabled to retain local tap tempo.

## Hardware milestones — user-confirmed
- TMP Control USB MIDI output, channel 1: preset recall, all eight effect on/off switches, four expression controls, and continuous Breathing Hall reverb automation worked on the user's physical Fender.
- Exported FX: Pedal Board 2 was decoded. A derivative LT Celestial Drift with a newly authored second EXP 3 assignment (Large Hall decay alongside mix) imported successfully and both parameters responded to EXP 3 on hardware. This verifies template-derived multi-parameter expression editing, not arbitrary block generation, all parameter types, or DSP compatibility.
- Hardware preset inspector can associate decoded first-page effect labels with a user-selected My Presets slot. Known model labels are based on the photographed preset; other identifiers are displayed as identifiers. No device-state readback or automatic manufacturer preset upload. Private source archives and user exports remain outside the repository.
- Next: expand the tested template approach to additional presets and automate expression profile metadata, then verify diverse signal chains and MIDI coordination with Chase Bliss hardware when available.

## Loop Garden / Dream Mode
Browser-local audio capture and playback, synthesized chord beds, six independent layers, phrase extraction, level matching, reverse copies, manual playback speed and autonomous evolution. Initial recording and layering confirmed by user; newer features simulated only. See [HANDOFF.md](HANDOFF.md) for exact limitations, archive test results and priorities.
