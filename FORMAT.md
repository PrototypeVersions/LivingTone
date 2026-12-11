# AI session interchange v1
Create a JSON file, no code or raw MIDI. Import previews only. Example:

```json
{
 "version":1,
 "title":"Quiet Horizon",
 "description":"A two-chord soundscape.",
 "manual":"NORM, rear DIP switches off, playback only during automation. Clean amp, hall reverb.",
 "chords":[{"name":"Em","frets":[0,2,2,0,0,0]},{"name":"Cmaj7","frets":[-1,3,2,0,0,0]}],
 "steps":["Record both chords for eight seconds each.","Finish overdubbing before applying settings."],
 "devices":{"blooper":{"volume":42,"layers":127,"repeats":127,"stability":0,"mode":1,"enableA":0,"enableB":0}},
 "phases":[{"name":"Clear water","seconds":40,"devices":{"blooper":{"stability":3}}},{"name":"Distant shore","seconds":60,"devices":{"blooper":{"stability":25}}}]
}
```

Knobs use integers 0–127. Device keys and CCs:
- blooper: volume 14, layers 15, repeats 16, modA 17, stability 18, modB 19; selectA 21, mode 22, selectB 23 (1–3 left to right); enableA 30, enableB 31 (0 or 1). Mode 1 NORM, 2 ADD, 3 SAMP. selectB values 1–3 correspond to physical 4–6. Modifier banks may have been customized.
- mood: time 14, mix 15, length 16, modifyWet 17, clock 18, modifyLoop 19; wetMode 21 (1 reverb, 2 delay, 3 slip), routing 22 (1–3 left to right), loopMode 23 (1 ENV, 2 TAPE, 3 STRETCH).

Devices and parameters may be omitted. Omitted starting parameters are not sent. Each phase interpolates from last intended value to target over seconds. Automation parameter allowlist: layers, stability, modA, modB, mix, time, modifyWet, modifyLoop, length (only on correct device). Explicitly initialize each used parameter. No automatic volume, feedback, clock, mode or toggle changes yet.

Optional phase field "actions": array of at most three named Blooper transport commands: record, play, overdub, stop, undo, redo, erase (CC11 values 1–7). Commands execute once on phase entry in given order; no guaranteed hardware acknowledgement. Active-loop replacement requires user's permission switch. Use intentional cues and disposable loops; don't design unattended recapture sequences that erase the loop without fresh input. To sustain indefinitely, use playback-only phases. An empty parameter object such as {"blooper":{}} permits transport-only phases.

Limits: JSON <=256 KiB; title 1–100 chars, description <=2000, manual <=3000; steps 1–30 of <=1000 chars; chords 0–12, each name <=32 chars and six integer frets from -1 (mute) to 24 in low E to high E order; phases 0–50 with name <=100 chars and integer duration 2–600 seconds. Empty phases means no automation. Use text for manual controls, musical instructions and hardware assumptions. All sounds are proposals until auditioned.

Fender and Yamaha file integration is planned, not supported in v1. No arbitrary scripts or MIDI payloads.

## Optional independent modulation (compatible v1 extension)
Add a top-level tracks array to create autonomous modulation. Example:
```json
"tracks":[
 {"device":"blooper","parameter":"layers","min":30,"max":127,"period":87,"shape":"wander","seed":24},
 {"device":"blooper","parameter":"stability","min":0,"max":28,"period":131,"shape":"sine","offset":0.25},
 {"device":"mood","parameter":"mix","min":12,"max":55,"period":173,"shape":"sine"}
]
```
Up to 12 tracks, unique device/parameter pairs. Period is 5–1800 seconds. Shape is sine, triangle, wander (smooth seeded), or step (held seeded values). Offset is optional, -1 to 1 in cycles, seed is optional signed 32-bit integer except -2147483648. Bounds are inclusive integers. Blooper layers/modA/modB 0–127, stability 0–60; MOOD time/length/modifyLoop 0–127, mix/modifyWet 0–80. A track overrides a phase's target for the same parameter. At least one phase must exist to start; for entirely independent motion use a repeating 300-second phase with devices {"blooper":{}} and no actions. Tracks retain elapsed time across repeated phases. Prefer non-capture sessions. Actual audible results depend on recorded material, channel state and hardware.
