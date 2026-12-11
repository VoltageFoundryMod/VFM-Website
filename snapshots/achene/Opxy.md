# opxy

_The OP-XY, hands on._

opxy turns achene into a control surface for the teenage engineering OP-XY. You have eight channel strips under your right hand and the selected track's four knobs under your left. The screen shows values as you change them, so you can mix, shape sounds, change scenes and control playback without paging through the OP-XY's menus.

![opxy on achene: the mix page, the tracks' keys lit in their colours](images/opxy.svg)

## At a glance

|            |                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------- |
| Mix        | volume, pan, FX I or FX II across eight tracks at once; mutes and solo on the keys       |
| Tracks     | instrument tracks 1–8 and aux tracks 9–16, a key to switch                                |
| Sound      | three pages of eight for the selected track: filter, amp and mod                         |
| Knobs      | the OP-XY's four coloured knobs on E1–E4, always there                                   |
| Global     | tempo with tap, groove, the three-band EQ, scenes, the selected track and the clock      |
| Scenes     | 1–16 on the keys, any of 99 from an encoder, at the next bar or at once                  |
| Transport  | play and stop, with the bar and beat on the screen and a key flashing on the beat        |
| Clock      | the OP-XY's, or achene's at 40–220 BPM to a tenth of a BPM, sync out following along    |
| Feedback   | whatever the OP-XY sends back (its knobs, track, scene, transport) shows on achene        |
| Connection | USB-C to the OP-XY, which powers achene; nothing to map                                  |

## Table of contents

- [opxy](#opxy)
  - [At a glance](#at-a-glance)
  - [Table of contents](#table-of-contents)
  - [Getting started](#getting-started)
    - [Setting up the OP-XY](#setting-up-the-op-xy)
  - [A first session](#a-first-session)
  - [The controls](#the-controls)
  - [The screen](#the-screen)
  - [Mix](#mix)
    - [Mutes and solo](#mutes-and-solo)
  - [Sound](#sound)
    - [The aux tracks](#the-aux-tracks)
  - [Global](#global)
    - [Scenes](#scenes)
  - [Transport and clock](#transport-and-clock)
    - [achene as the clock](#achene-as-the-clock)
  - [What achene knows](#what-achene-knows)
  - [Settings](#settings)
  - [Reference](#reference)
  - [Troubleshooting](#troubleshooting)

## Getting started

opxy comes with achene's firmware, so it's probably already on your device. Run it from the launcher, or make it your start-up script: highlight it in the launcher and turn **E2** clockwise, or type `first("opxy.lua")` in the greenhouse console. If it's missing, upload `opxy.lua` with greenhouse.

As opxy starts, eight faders rise on the screen, the keys under the encoders light up in the tracks' colours, and the name appears. Touch any control to skip the animation.

![the splash: the faders up, then the name](images/screens/opxy-splash.svg)

Connect achene to the OP-XY's **USB-C** port with a USB-C cable. The OP-XY acts as the host and powers achene, so you don't need a separate power supply.

### Setting up the OP-XY

On the OP-XY, press **com**, then **M2** (midi), and open **devices**. Select achene and set:

| setting         | why                                                                       |
| --------------- | ------------------------------------------------------------------------- |
| receive: other  | the OP-XY takes achene's CCs: needed                                      |
| receive: clock  | achene can lead the clock                                                 |
| send: clock     | achene shows the bar and beat, and follows play and stop                  |

opxy expects the OP-XY's default MIDI channels: track 1 on channel 1, track 2 on channel 2, and so on through track 16. If you've changed them, see [Settings](#settings).

## A first session

Here's a quick tour of opxy. Start by loading a project with a few tracks on the OP-XY.

1. **Start playing.** Press **K14**. The OP-XY plays, K14 flashes green on the beat, and the screen shows the bar and beat at the top right.
2. **Mix.** On the **mix** page, turn **E5** to change track 1's volume, **E6** for track 2, and so on. The top row of encoders controls tracks 1–4; the bottom row controls tracks 5–8. The value appears large as you turn.
3. **Mute.** Press **K7**, the key under E7. Track 3 goes quiet and its key goes dark. Press it again to bring it back.
4. **Shape a sound.** Push **E5** to select track 1, then press **K2** to open the **filter** page. Turn **E5** for cutoff and **E6** for resonance. **E1–E4** control track 1's four knobs, just like the coloured knobs on the OP-XY.
5. **Change scene.** Press **K3** for the **global** page, then **K6**. The OP-XY moves to scene 2 at the next bar.
6. **Stop.** Press **K14** again.

## The controls

Use the left block to choose a page and the right block to play it.

| control       | does                                                                                    |
| ------------- | --------------------------------------------------------------------------------------- |
| E1–E4         | the selected track's four knobs, in the OP-XY's order (dark grey, mid grey, light grey, white) |
| E5–E12        | the page's eight: E5–E8 the top row, E9–E12 the bottom                                  |
| E5–E12 pushed | mix: select the track; sound and global: centre pan, groove or an EQ band; more on global |
| K1            | **mix**; again: the next parameter (volume, pan, FX I, FX II)                           |
| K2            | **sound**; again: the next page (filter, amp, mod)                                      |
| K3            | **global**                                                                              |
| K4            | shift, while held: encoders move 8 steps a detent; shift + K1 or K2 goes back a parameter or page |
| K5–K12        | mix: mute (shift: solo); sound: select a track; global: scenes 1–8 (shift: 9–16)        |
| K13           | tracks 1–8 or 9–16; shift + K13: follow on or off                                       |
| K14           | play / stop; shift + K14: stop                                                          |
| K15 / K16     | previous / next scene; shift + K15: scenes change at the next bar or at once            |
| shift + K16   | after loading a preset on the OP-XY: match the selected track's values as you turn them |
| E1 + E8, held a second | back to the launcher                                                           |

The key lights help you see what's happening:

- **K1–K3** show the current page: green for mix, orange for sound, blue for global.
- **K4** (shift) is dim white, bright while held.
- **K5–K12** on the mix page glow in each track's colour, brighter for louder tracks; a muted track's key goes dark. On a sound page, the selected track's key is bright and the others are dim. On the global page, the keys show scenes in blue, with the current one bright.
- **K13** turns amber when tracks 9–16 are shown.
- **K14** is green while playing, flashing on each beat when the clock comes in, and dim while stopped.
- **K15 and K16** are violet, bright while held.

## The screen

![the mix page: knobs at the top, a cell for each track](images/screens/opxy-mix.svg)

From top to bottom:

- **The four knobs** of the selected track, under E1–E4, along with their values.
- **The title line:** the selected track (`T1`), the page, the OP-XY's scene (`s2`) and the transport. A triangle appears with the bar and beat while it's playing; a square appears while it's stopped.
- **Eight cells**, laid out like E5–E12 in two rows of four. Each has a label, a value and a bar. On the mix page, the label is the track number, inverted for the selected track.
- **K1–K4's labels** on the bottom line, with the current page inverted. On the mix and sound pages, the label names the parameter or page shown.

Bars for pan, groove and EQ grow from the middle. A thin tick marks the centre; it becomes a solid block when the value is exactly centred.

![turning a parameter: its name and value, big](images/screens/opxy-popup.svg)

When a value changes on achene or the OP-XY, a box appears for about a second with its name, a large value and a bar. It's easy to read from a little further away.

## Mix

![the pan page: centred tracks marked by a block](images/screens/opxy-pan.svg)

The mix page lets you adjust one parameter across eight tracks at once, like the faders and knobs on a mixing desk. Press **K1** to step through the parameters, or shift + **K1** to step back:

| parameter | what it sets            |
| --------- | ----------------------- |
| volume    | the track's volume      |
| pan       | left (`L`) to right (`R`), `C` centred |
| fx1       | the send to FX I        |
| fx2       | the send to FX II       |

**E5–E8** control tracks 1–4 and **E9–E12** control tracks 5–8. Press **K13** to use the same encoders for aux tracks 9–16. Turning an encoder also selects its track, and with follow on the OP-XY selects it too, so its screen shows the pan or send you're changing. Push an encoder to select its track without changing anything. The knobs on E1–E4 and the sound pages follow your selection.

### Mutes and solo

The keys under the encoders mute and unmute their tracks. A muted track's cell reads `off` and its key goes dark.

To solo a track, hold **shift** and press its key. The other seven tracks on the page are muted. Do the same again on that track to restore the previous mutes. If you press a mute key while a track is soloed, that track is muted or unmuted and the solo is forgotten; the next shift + key starts a new solo.

## Sound

The sound pages let you adjust eight parameters of the selected track. Press **K2** to step through the pages, or shift + **K2** to step back. Choose a track with **K5–K12** (use **K13** for tracks 9–16), by pushing its encoder on the mix page, or with E8 on the global page.

When **follow** is on (the default), selecting a track on achene also selects it on the OP-XY, so its screen shows the track you're changing. Use shift + **K13** to turn follow off or on. When the OP-XY sends track changes, choosing a track there selects it on achene too.

#### Filter

![the filter page: cutoff, resonance, envelope amount, key tracking, the filter envelope](images/screens/opxy-filter.svg)

Top row: cutoff, resonance, filter envelope amount and key tracking. Bottom row: the filter envelope's attack, decay, sustain and release.

#### Amp

![the amp page: the amp envelope, engine volume, portamento, pan, volume](images/screens/opxy-amp.svg)

Top row: the amp envelope's attack, decay, sustain and release. Bottom row: engine volume, portamento, pan and the track's volume. Push E11 to centre the pan.

#### Mod

![the mod page: the LFO's speed, amount, destination and envelope, the four sends](images/screens/opxy-mod.svg)

Top row: the LFO's speed (`spd`), amount (`amt`), destination (`dest`) and envelope (`env`). They're the OP-XY's four LFO controls in order, so another LFO type may give them other jobs. Bottom row: sends to FX I, FX II, tape and the external output.

### The aux tracks

![an aux track's filter page: hp and lp](images/screens/opxy-aux.svg)

Tracks 9–16 are the OP-XY's aux tracks, including its CV, audio in, tape and FX tracks. On these, cutoff becomes the high-pass filter (`hp`) and key tracking becomes the low-pass filter (`lp`). E1–E4 take the aux track's own names where they differ: MIDI out (track 11) channel, bank and program; audio in (13) input, drive and mix; tape (14) x speed, tape speed, key scale and mix; brain (9) link channel on E4. Some other parameters have no effect, depending on the aux track. The aux tracks' keys are dimmer than the instrument tracks'.

## Global

![the global page: tempo, groove, scene, track; the EQ; the clock](images/screens/opxy-global.svg)

| encoder | sets                         | pushed                    |
| ------- | ---------------------------- | ------------------------- |
| E5      | tempo                        | tap tempo                 |
| E6      | groove, centred for none     | no groove                 |
| E7      | a scene to go to, 1–99       | goes there                |
| E8      | the selected track, 1–16     |                           |
| E9–E11  | the EQ's low, mid and high   | centres the band          |
| E12     | whose clock leads: `xy` or `ach` |                       |

**Tempo.** The OP-XY receives tempo over MIDI in 128 steps from 40 to 220 BPM, about 1.4 BPM each. E5 moves through those steps, so the value shows a decimal, such as 119.5, 120.9 or 122.4. For exact tempos, let achene lead the clock (see [achene as the clock](#achene-as-the-clock)).

**Tap tempo.** Push E5 in time at least twice. The tempo follows up to the last four intervals between taps; a pause of more than two seconds starts a new count.

### Scenes

There are four ways to change scene:

- **K5–K12** on the global page go to scenes 1–8. Hold shift for 9–16; the keys show those while shift is held.
- **E7** on the global page selects any scene from 1 to 99; push it to go there.
- **K15 and K16** step to the previous and next scene from any page.
- Change scene on the OP-XY, and achene shows it when the OP-XY sends the change.

By default, scenes selected on the global page change at the next bar so the music keeps its place. Shift + **K15** switches between changing at the bar and changing immediately. The global page's title shows the setting: `scn: bar` or `scn: now`.

## Transport and clock

**K14** starts and stops the OP-XY. Shift + **K14** always sends stop, regardless of what achene thinks is happening.

While the OP-XY sends clock, achene counts bars and beats and shows them at the top right; **K14** flashes on each beat. Starting or stopping on the OP-XY shows on achene too.

### achene as the clock

![achene's clock: E12 at ach, the tempo to a tenth](images/screens/opxy-global-ach.svg)

achene can lead the clock instead, at 40–220 BPM to a tenth of a BPM. Turn **E12** on the global page clockwise to `ach`. Then:

- **E5** sets the tempo in steps of 1 BPM per detent, or 0.1 BPM with shift held. This is the opposite of the other encoders, where shift moves in bigger steps: for tempo, fine steps are more useful.
- **Tap tempo** sets the tempo to the nearest tenth.
- **K14** sends MIDI start and stop, and the bar and beat come from achene's own clock.
- **The sync out jack** follows the same clock, so modular gear plays in time with the OP-XY.

![setting the tempo: 121.5 BPM](images/screens/opxy-tempo.svg)

On the OP-XY, open **com → M2 → devices** for achene. Turn **receive: clock** on and **send: clock** off. While the OP-XY follows achene, its own tempo is set aside.

Turn E12 anticlockwise to `xy` to give the clock back to the OP-XY. If you switch while the OP-XY is playing, it stops first. achene remembers your clock choice and its tempo for next time.

<!-- to check on an OP-XY: that it follows clock over USB, and starts and stops on MIDI start and stop -->

## What achene knows

The OP-XY doesn't send its values over MIDI, and MIDI has no way to ask for them, so opxy doesn't know them when it starts. A value shows `--` and a dotted bar until you set it from achene.

The first time you turn a value achene doesn't know, it starts from the middle, so the OP-XY's value can jump on that turn. From then on it moves from there. achene remembers every value it knows, also after you turn it off, so this happens once per value.

### After loading a preset

A new preset on the OP-XY changes values achene thinks it knows. After loading one on a track, select that track on achene, hold shift and press **K16**. achene forgets the track's values (mutes stay), and the next time you turn one of them it's matched instead of jumping: its first turns send nothing. The popup says `match` after the name and shows the value you're turning to:

![matching the resonance: nothing is sent yet](images/screens/opxy-match.svg)

1. Turn until achene's value matches the one on the OP-XY's screen.
2. Stop. A second and a half later, achene takes that as the value.
3. From the next turn on, the OP-XY follows from there, with no jump.

Each value is matched once; the track's other values wait until you turn them. To match every value achene doesn't know, not only after shift + K16, set `cfg.match = true` (see [Settings](#settings)).

<!-- to check on an OP-XY: EQ's centre (64 assumed), whether CC 29 portamento is a switch -->

## Settings

achene remembers your page, mix parameter and sound page, tracks shown, selected track, follow setting, scene timing, clock and achene's tempo, and every value it knows. These are saved two seconds after a change and restored the next time opxy starts.

A few settings are in the `cfg` table at the top of `opxy.lua`. Change them in greenhouse's editor or from its console while opxy runs (for example, `cfg.port = "usb"`):

| setting      | as it comes                 | what                                                         |
| ------------ | --------------------------- | ------------------------------------------------------------ |
| `cfg.ch`     | `{1, 2, 3, …, 16}`          | each track's MIDI channel: track 1 first                     |
| `cfg.port`   | `nil` (USB and TRS)         | `"usb"` or `"trs"` sends to that port only                   |
| `cfg.coarse` | `8`                         | the step for one detent with shift held                      |
| `cfg.match`  | `false`                     | `true`: match every value achene doesn't know, not only after shift + K16 (see [After loading a preset](#after-loading-a-preset)) |
| `cfg.settle` | `1.5`                       | seconds after the last turn that a match is taken            |
| `cfg.scale`  | `99`                        | the top of the OP-XY's numbers; `127` shows the raw CC values |

If a firmware update brings a newer `opxy.lua`, it replaces the file and keeps your version as `opxy.lua.bak`. To keep using your changes across updates, save your copy under another name and run that one.

## Reference

These are the CCs opxy sends, as the OP-XY reads them. Track CCs go on the track's channel; global CCs go on channel 1.

| CC     | what                         | where                     |
| ------ | ---------------------------- | ------------------------- |
| 7      | volume                       | mix, amp                  |
| 9      | mute (0 on, 127 muted)       | mix                       |
| 10     | pan                          | mix, amp                  |
| 12–15  | the four knobs               | E1–E4                     |
| 20–23  | amp attack, decay, sustain, release | amp                |
| 24–27  | filter attack, decay, sustain, release | filter          |
| 29     | portamento                   | amp                       |
| 31     | engine volume                | amp                       |
| 32     | cutoff (aux: high-pass)      | filter                    |
| 33     | resonance                    | filter                    |
| 34     | filter envelope amount       | filter                    |
| 35     | key tracking (aux: low-pass) | filter                    |
| 36–39  | sends: external, tape, FX I, FX II | mix, mod            |
| 40–43  | LFO speed, amount, destination, envelope | mod           |
| 80     | tempo, 40–220 BPM            | global E5                 |
| 81     | groove (63: none)            | global E6                 |
| 82     | scene at the next bar        | scene keys, E7            |
| 83, 84 | previous, next scene         | K15, K16                  |
| 85     | scene at once                | scene keys, E7            |
| 90     | EQ: channel 1 low, 2 mid, 3 high | global E9–E11         |
| 102    | select a track (0–15), channel 1 | with follow on        |
| 104, 105 | play, stop                 | K14, with the OP-XY's clock |

With achene's clock, K14 sends MIDI start and stop instead of CC 104 and 105, and the tempo goes out as MIDI clock instead of CC 80.

The CC map comes from [midi.guide](https://midi.guide/d/teenage-engineering/op-xy/).

## Troubleshooting

| what happens                                  | try                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Nothing changes on the OP-XY                   | turn on **receive: other** for achene in com → M2 → devices                                |
| The wrong track changes                        | the OP-XY's channels differ from track *n* on channel *n*: set `cfg.ch`                    |
| Values stay at `--` when you turn the OP-XY    | the OP-XY doesn't send its values: set them from achene (see [What achene knows](#what-achene-knows)) |
| No bar and beat while playing                  | turn on **send: clock** for achene (or let achene lead the clock)                          |
| The tempo won't land on 120                    | the OP-XY's tempo CC moves in 1.4 BPM steps: let achene lead the clock                     |
| With achene's clock, the OP-XY ignores it      | turn on **receive: clock** for achene on the OP-XY                                         |
| A value jumped after loading a preset          | press shift + K16 after loading, so achene matches the track's values (see [After loading a preset](#after-loading-a-preset)) |
| A turn changes nothing on the OP-XY            | the popup says `match`: achene is matching the value (see [After loading a preset](#after-loading-a-preset)) |
| Other gear on the TRS jack reacts too          | set `cfg.port = "usb"`                                                                     |
