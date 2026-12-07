# trellis

_The centre of your music setup._

trellis turns achene into a hands-on controller and sequencer that you set up right on the device. You get eight banks of encoder-and-key pairs, each sending the CCs, notes or program changes you choose, with LFOs, recorded motions, a clock and presets. Any bank can also become a step sequencer: a melodic line, or eight lanes of drums. Set it up once, and play it with no computer at all.

![trellis on achene: the play screen and the slots' keys lit](images/trellis.svg)

## At a glance

|             |                                                                                                 |
| ----------- | ----------------------------------------------------------------------------------------------- |
| Banks       | 8 (A–H), with 8 slots each                                                                      |
| A slot      | an encoder of E5–E12 and the key matching it (K5–K12)                                           |
| Encoders    | CC, pitch bend (whole, up or down) or channel pressure; min, max, speed and glide               |
| Keys        | CC (momentary, toggle or steps), a note or chord, program changes, a tempo, the arp, or the mod |
| Modulation  | per encoder: an LFO (7 waves, free or synced to the clock) or a recorded motion                 |
| Sequencer   | a bank as a melodic track or 8 drum lanes, up to 128 steps: scales, chance, swing, randomise    |
| Arpeggiator | notes from an external keyboard or the note keys (chords too): 5 modes, 1–4 octaves, latch      |
| Clock       | internal, with play/stop and tap tempo, or following external MIDI clock and sync in            |
| Freeze      | turn several encoders silently, then send them all at once                                      |
| Presets     | 16 presets; the last one comes back at power-up                                                 |
| MIDI        | in or out on USB and TRS; control slots with incoming CCs                                       |

## Table of contents

- [trellis](#trellis)
  - [At a glance](#at-a-glance)
  - [Table of contents](#table-of-contents)
  - [Getting started](#getting-started)
  - [A first session](#a-first-session)
  - [The controls](#the-controls)
  - [The play screen](#the-play-screen)
    - [What the screen shows](#what-the-screen-shows)
    - [Shift](#shift)
  - [Banks](#banks)
  - [Playing](#playing)
    - [Freeze](#freeze)
  - [Editing a slot](#editing-a-slot)
    - [Naming](#naming)
    - [The encoder's settings](#the-encoders-settings)
    - [The key's settings](#the-keys-settings)
  - [Modulation](#modulation)
    - [LFO](#lfo)
      - [The LFO page](#the-lfo-page)
      - [Sync and run](#sync-and-run)
    - [Motion](#motion)
      - [Recording a motion](#recording-a-motion)
      - [The motion page](#the-motion-page)
  - [Sequencer banks](#sequencer-banks)
    - [The bank's settings](#the-banks-settings)
    - [A melodic track](#a-melodic-track)
    - [A drums track](#a-drums-track)
    - [Swing, chance and randomise](#swing-chance-and-randomise)
    - [Euclidean rhythms](#euclidean-rhythms)
    - [Recording from a keyboard](#recording-from-a-keyboard)
    - [Patterns](#patterns)
  - [The performance page](#the-performance-page)
    - [Scenes](#scenes)
    - [The song](#the-song)
    - [The assign layer](#the-assign-layer)
  - [The clock](#the-clock)
    - [Setup](#setup)
    - [The sync jacks](#the-sync-jacks)
    - [MIDI thru](#midi-thru)
  - [The arpeggiator](#the-arpeggiator)
  - [The keys](#the-keys)
  - [The screensaver](#the-screensaver)
  - [Presets](#presets)
    - [Presets](#presets-1)
    - [The demos](#the-demos)
  - [MIDI in](#midi-in)
  - [Map](#map)
  - [Quick reference](#quick-reference)

## Getting started

trellis comes with achene's firmware, so it's probably already on your achene. Run it from the launcher, or make it the script achene starts with: in greenhouse, pick **first** in its menu, or type `first("trellis.lua")` in the console. (If it's missing, upload `trellis.lua` with greenhouse.) A little trellis grows up the screen as it starts; touch anything to skip it.

The first time it runs, trellis loads preset 1, **groove**, one of three demos that come with it (see The demos): connect a drum machine on channel 10 and synths on channels 2, 3 and 4, press **K14**, and it plays a song.

From the defaults (K15, then shift + K2) it's a plain controller, ready to play. In bank A, the eight encoders E5–E12 send CCs 16–23 on channel 1 (left to right, top row first), and the key under each one sends a CC too (24–31), on while you hold it. Bank B does the same on channel 2, and so on up to bank H on channel 8. So you can map your gear, turn, press and listen, and make the slots your own later.

## A first session

Here's a quick tour that takes about five minutes. You'll point an encoder at a synth's filter, give it an LFO, save it, and then add a drum beat in another bank. Each step links to the chapter with the details.

1. **Connect a synth** to MIDI out (TRS) or over USB, and set it to listen on channel 1. Start from a clean slate: press **K15**, then shift + **K2**, then **K1**.
2. **Turn E5.** It sends CC 16. If your synth has MIDI learn, use it now and E5 controls whatever you pick. If not, set E5's CC to the one your synth's filter listens to: push E5, then turn **E3** until the top line shows that CC (`E cc74`, say). E5 now moves the filter. (See Playing.)
3. **Give it an LFO.** Press **K1** to open the edit pages and push **E5**. Press **K3** to go to page 2 and turn **E4** (`mod`) to `lfo`. Press **K3** again: you're on the LFO's page, with its wave drawn on the screen. Turn **E1** to pick a wave and **E3** for its depth. Press **K1** to go back to play. **K5** now starts and stops the LFO. (See Modulation.)
4. **Save it.** Press **K15**, turn **E1** to pick preset 4 (1 to 3 hold the demos), and press **K3** to save. Press **K1** to go back. Next time achene starts, this preset comes back. (See Presets.)
5. **Make a drum track.** Hold **K4** (shift) and press **K6** to go to bank B. Press **K1**, then shift + **K15** for the bank's settings, and turn **E1** to `drums`. Turn **E2** to set the channel your drum machine listens on (often 10). Press **K1** to go back.
6. **Program a beat.** Lane 1 is the kick: press **K5** to put it on step 1. Turn **E2** to lane 2, the snare, and press **K9** for a snare on step 5. Press **K14** to start the clock and hear it. Press **K3** for steps 9–16 and do the same there. (See Sequencer banks.)
7. **Perform.** Hold shift and press **K13** for the performance page: the eight slot keys stand for the eight banks. Press bank B's key (K6) to mute the drums and again to bring them back; the encoder above it sets their level. Press **K1** to go back. (See The performance page.)

That's the core of trellis. The rest of this manual goes through each part in detail.

## The controls

The left block (E1–E4, K1–K4) is for finding your way around; the right block plays the slots.

| control                      | does                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------- |
| E5–E12                       | the eight slots of the bank shown: E5–E8 is the top row, E9–E12 the bottom                        |
| E5–E12 with shift, or pushed | finer steps                                                                                       |
| K5–K12                       | the slots' keys, each under its encoder (E5 and K5, E6 and K6, …)                                 |
| K1 / K2 / K3                 | edit; K2 and K3 pick the slot E3 / E4 change (in a sequencer bank, they turn its pages)            |
| K4                           | shift, while held: shift + K1 is panic, shift + K15 setup, shift + a slot key a bank              |
| K15                          | presets (in edit, switches between a slot's encoder and its key)                                  |
| K16                          | freeze, while held (in a sequencer bank, it arms recording)                                       |
| K14 / K13                    | play-stop / tap tempo; shift + K14 goes back to step 1, shift + K13 opens the performance page    |
| E1–E4                        | the four settings shown on the screen (edit, setup, presets); on the play screen, E1 changes bank |
| E1 + E8, held a second       | back to the launcher                                                                              |

The key lights tell you what's going on:

- Each slot's key glows in its bank's colour, and lights up brightly while it's on.
- K13 blinks softly on every beat.
- K14 flashes green on the beat while the clock plays, brightest on the first beat of each bar.
- K4 (shift) is white and K15 (presets) amber.
- K16 is blue for freeze; in a sequencer bank it's dim red, and bright red while recording.

## The play screen

#### What the screen shows

![the play screen: eight slots side by side](images/screens/trellis-play.svg)

The play screen shows the eight slots of the bank you're on as columns: E5–E8 on the left of the dotted line, E9–E12 on the right. Each column has three parts:

- **A bar** showing where the encoder is.
- **A box** with its CC (`pb` for pitch bend, `prs` for pressure, or the slot's name if you gave it one). While the slot's key is on, the box fills and shows what the key sends instead: its CC, note or program.
- **The value** it's sending, at the bottom (pitch bend reads −64 to 63).

When what's sent isn't where the encoder is (while it glides, while you hold freeze, or while an LFO or motion moves it), the bar shows the value being sent, and a small mark beside it shows where the encoder itself is.

The top line shows the bank, the tempo (with a triangle while the clock plays, and an inverted **E** when it follows an external clock) and the preset, with a `*` once you've changed something and not saved it. For a second after you turn or press something, it shows what you just did instead.

The bottom line shows what K1–K4 do.

#### Shift

![shift held: the other jobs of K1–K4 as tabs](images/screens/trellis-play-shift.svg)

Hold **K4** and the bottom line turns into tabs showing the keys' second jobs: shift + K1 is panic (all notes off, and sustain off, on every channel). The top line reminds you that shift + K15 opens setup. While you hold shift, the slot keys light up in the eight banks' colours: press one to jump to that bank. Encoders turned with shift held move in finer steps.

## Banks

Each bank is a full set of eight slots, with its own settings and values. There are two ways to move between them:

- hold shift and press a slot key (K5–K12) to jump straight to bank A–H;
- turn **E1** on any play screen, from A to H.

All the banks keep running when you're not looking at them: their slots keep gliding and modulating, and incoming CCs reach every one of them. So you can set up one bank per synth, or per part of a track, and switch between them freely.

A bank can also be a melodic or drum step sequencer instead (see Sequencer banks). Its slots are kept while it's a track, and come back as they were when you switch it back to slots.

**Copying a bank.** Shift + K2 copies the bank you're on, with its name and all eight slots, and shift + K3 pastes it into another bank. Then change what you need there, such as the channel: a quick way to set up a second synth like the first.

**Naming a bank.** Open the bank's settings (K1, then shift + K15) and press shift + K1 to type its name (see Naming).

## Playing

**Encoders.** Each click of an encoder moves its slot by its `speed`. Hold shift, or push the encoder while turning it, for finer steps: handy for pitch bend. If the slot has a `time` set, it glides to the new value instead of jumping, so a quick turn becomes a slow filter sweep.

**Keys.** What a key does depends on its mode:

- **momentary** (`mom`): sends its `on` value while held, and its `off` value when you let go;
- **toggle** (`tog`): flips between on and off with each press;
- **stepped** (`step`): walks through 2 to 10 values between `off` and `on`, one per press; its light gets brighter with each step.

A **note** key plays its note (or a whole chord), held or toggled. A **program** key sends its program change, and up to two more on other channels, so one key can switch a whole rig (the top line says `p32 +2`). A **bpm** key sets the tempo, or nudges it up or down.

**Changing what a slot sends, on the fly.** You can retune a slot without leaving the play screen. Press **K2** or **K3** to walk the slots left and right, or push an encoder to pick its slot (either way, nothing is sent), then turn **E3** to change the encoder's CC, or **E4** to change its key's CC, note or program. Turning an encoder or pressing its key picks it too. The top line shows what it sends now (`E cc74` for the encoder, `K C4` for the key). Pitch bend, pressure and mod keys have no number to change, so the top line just says what they are.

#### Freeze

![freeze held: marks where the encoders have gone](images/screens/trellis-freeze.svg)

Freeze lets you set up a change in silence and drop it in all at once. Hold **K16** and turn as many encoders as you like: nothing is sent, and each bar marks where its encoder has gone. Let go of K16 and every change goes out together, gliding if the slots glide.

## Editing a slot

Press **K1** to open the edit pages, then:

- **press a slot's key** to edit the key, or
- **push a slot's encoder** to edit the encoder.

Nothing is sent while you pick, and turning a slot's encoder still plays, so you can hear what you change.

E1–E4 change the four settings shown above them (hold shift to change them in steps of 10). K2 and K3 page through the settings, K15 switches between the slot's encoder and its key, and K1 goes back to play.

With shift held:

- shift + K2 copies the whole slot, and shift + K3 pastes it over the one you're editing;
- shift + K1 names the slot;
- shift + K15 opens the bank's settings (see Sequencer banks); the top line says `K15 bank` while you hold shift.

#### Naming

![naming a slot: a box per letter, the cursor inverted](images/screens/trellis-name.svg)

Press shift + K1 on a slot's edit pages to name it. Turn **E1** to move the cursor and **E2** to change the letter (a space, a–z, 0–9 and `- + . / # & ! ?`). **E3** is quicker: it steps through a list of common names (`cutoff`, `reso`, `attack`, `decay`, `drive`, `lfo rate`, `mix`, `pan`, `delay`, `reverb` and more; for a bank, `drums`, `bass`, `lead`, `pad`, `keys`, `chords` and more), and you can change letters in it afterwards. K2 deletes the letter at the cursor, K3 inserts a space, shift + K2 clears the whole name, and K1 is done. The name changes as you type.

A slot's name can have up to eight letters, but only the first three fit in its column on the play screen; the line under the letters shows how it will look. Press **K15** to name the bank instead (up to ten letters, shown at the top of the play screen). A slot with no name shows its CC.

#### The encoder's settings

![the encoder's first page: type, channel, cc and min](images/screens/trellis-edit-enc.svg)

| setting | does                                                                       |
| ------- | -------------------------------------------------------------------------- |
| type    | `off`, `cc`, `pb` (whole bend), `pb+` (up from the middle), `pb-`, `press` |
| chan    | the MIDI channel, 1–16                                                     |
| cc      | the CC number, 0–127 (CC only)                                             |
| min     | what the encoder sends at the bottom of its range                          |
| max     | ... and at the top; set max under min to turn it round                     |
| speed   | how far each click moves it, 1–16                                          |
| time    | how long it glides to each new value, off to 20 s                          |
| mod     | `off`, `lfo` or `motion` (see Modulation)                                  |
| ext cc  | another controller's CC that moves it (see MIDI in)                        |

#### The key's settings

![the key's page: type, mode, channel and cc](images/screens/trellis-edit-key.svg)

| setting          | does                                                                                                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| type             | `off`, `cc`, `note`, `prog`, `mod` (runs the encoder's modulation), `bpm`, `arp`                             |
| mode             | `mom` (held), `tog` (flips), `step` (CC: walks through values); bpm: `set`, `up`, `down`; arp: `on`, `latch` |
| chan             | the MIDI channel, 1–16                                                                                       |
| cc / note / prog | the number or note it sends                                                                                  |
| chan 2, prog 2   | a program key's second program change, on its own channel                                                    |
| chan 3, prog 3   | ... and its third                                                                                            |
| tempo            | a `set` key's tempo, 40–300                                                                                  |
| by               | how much an `up` or `down` key nudges the tempo, 1–10 bpm                                                    |
| off, on          | the CC's two values (or the ends of its steps)                                                               |
| steps            | how many values a stepped key walks through, 2–10                                                            |
| glide            | a CC key slides between its values instead of jumping: the whole way from off to on in this time, off to 20 s |
| vel              | a note's velocity                                                                                            |
| chord            | a note key's chord over its note: `none`, `maj`, `min`, `7`, `maj7`, `m7`, `sus2`, `sus4`, `5`, `oct`        |
| to               | where a note key's notes go: `out`, or the `arp` (see The arpeggiator)                                       |
| invert           | swaps off and on                                                                                             |
| ext cc           | (last page) another controller's CC that presses the key, on any channel: 64 and up is down, under 64 is up  |

![a note key's second page: velocity, chord, and where it goes](images/screens/trellis-edit-key-chord.svg)

A few key types need a word more:

- A **note** key with a `chord` plays the whole chord, with its note at the bottom: one key, one chord.
- A **bpm** key either sets the tempo to its own (`set`) or nudges it (`up`, `down`).
- An **arp** key turns the arpeggiator on and off (`on`), or its latch (`latch`). It's lit while that's on.
- A **cc** key with a `glide` fades: a momentary key slides up while you hold it and back down when you let go, a toggle slides to its new value. Handy for a filter swell or a send that comes in gently.
- Any key can have an **ext cc**: a footswitch or another controller's button sending that CC presses it, whatever the key does (a note, a program change, the arp, an LFO on or off).

## Modulation

Modulation gives an encoder a life of its own. Set its `mod` to:

- **`lfo`**, and it moves up and down around where you put the encoder;
- **`motion`**, and it plays back a movement you record with your own hand.

Either way, the key under the encoder becomes its **mod key**. With an LFO, press it to start or stop the LFO. With a motion, hold it and turn the encoder to record; tap it to play or stop.

### LFO

#### The LFO page

![the LFO page: the wave drawn over wave, rate, depth and polar](images/screens/trellis-lfo.svg)

The LFO's pages draw two cycles of its wave around the encoder's place (the dotted line), with a dot showing where it is now. As you turn E1–E4, the drawing changes with you.

| setting | does                                                                                                |
| ------- | --------------------------------------------------------------------------------------------------- |
| wave    | `sine`, `tri`, `saw`, `ramp`, `square`, `s&h` (a random step each cycle), `drift` (a smooth random), `perlin` (a wandering noise) |
| rate    | 0.02–16 Hz; synced, 8 bars to 1/16, with dotted (`.`) and triplet (`t`) values                      |
| depth   | how far it moves, 0–100% of the range                                                               |
| polar   | `pos` above the encoder's place, `neg` below it, `both` around it                                   |

**Perlin** wanders like `drift`, but never in a straight line: a slow curve with smaller wobbles on it, a new turn each cycle, like a hand that won't keep still. Each slot wanders its own way.

#### Sync, run, lo and hi

![the LFO's second page: sync, run, lo and hi](images/screens/trellis-lfo-sync.svg)

`sync` sets whether the LFO runs free, at a rate in Hz, or follows the clock, at a rate in bars and beats. Synced, it starts again from the top whenever the clock starts. With the clock stopped it keeps going at the tempo (or, following another clock, at the last tempo it received), so it never just sits there. `run` turns the LFO on or off, as the mod key does; the key pulses with the wave while it runs.

`lo` and `hi` keep the LFO inside a window of the slot's range, 0–100% (from min to max). While it runs, everything it does is squeezed between them: with the encoder in the middle and `depth` at 100%, it sweeps from `lo` to `hi` and no further. Set `lo` 20% and `hi` 60% on a filter and it opens and closes without ever going dark or harsh. The drawing shows the window.

The LFO rides on top of wherever you put the encoder: turn the encoder and the whole wave moves with it. On the play screen, a small mark at the left of the bar shows the encoder's own place. The LFO never pushes the value past the slot's min and max.

### Motion

#### Recording a motion

![recording: the take drawn as it's played](images/screens/trellis-take.svg)

Set the encoder's `mod` to `motion`, then hold its key: the screen asks you to turn. Recording starts with your first turn, so take your time before it. The screen draws the take as you play it, up to ten seconds across, and the key blinks red. Let go of the key and it plays straight back.

#### The motion page

![the motion page: the take, playing, over play and auto](images/screens/trellis-motion.svg)

The motion's page draws your take, with a dot where it's playing. `play` sets whether it repeats (`loop`) or plays once, and `auto` whether it plays as soon as you've recorded it (`yes`) or waits for a tap. `lo` and `hi` squeeze the take into a window of the slot's range while it plays, as they do the LFO's: record a big gesture once, then narrow it without recording again. A tap on the key plays or stops it, and turning the encoder by hand takes over from it. Motions are saved with the preset.

## Sequencer banks

Any bank can be a step sequencer instead of eight slots. There are two kinds of track:

- A **melodic** track plays one note per step. Each step can be on or off, and has its own note, velocity, length and chance of playing.
- A **drums** track has eight lanes, one per drum sound, each with its own steps.

A track can be up to 128 steps long (eight bars of 1/16). The eight slot keys show eight steps at a time, a page, with each step under the encoder that sets it.

**Making a track.** Press K1, then shift + K15 for the bank's settings, and turn **E1** to `melodic` or `drums`. From then on, K1 in that bank opens straight on these settings. Turn it back to `slots` and you get the bank's slots back as they were; the track is kept too, for next time. While a bank is a track, its slots stay quiet: their LFOs and motions wait, and carry on when it's slots again.

**Playing.** Tracks play with the clock (see The clock): K14 starts them all from step 1, and stops them again. Following another clock, they start with its first beat. Shift + K14 goes back to step 1 while they play. With the clock stopped you still hear what you set: turning a step on plays it briefly, and so does changing a melodic step's note.

Each track keeps its own place. Change its length while it plays and it carries on from the step it's on; change its step length and the next step lands on the new grid, so it stays on the beat.

#### The bank's settings

![a track's settings: type, channel, steps and step](images/screens/trellis-bank.svg)

| page | setting | does                                                                           |
| ---- | ------- | ------------------------------------------------------------------------------ |
| 1    | type    | `slots`, `melodic` or `drums`                                                  |
| 1    | chan    | the track's MIDI channel, 1–16                                                 |
| 1    | length  | how long it is, in bars and beats (below; E4 in play does the same)            |
| 1    | step    | how long a step is: `1/4`, `1/8`, `1/8t`, `1/16`, `1/16t` or `1/32`            |
| 2    | swing   | 50% is straight; up to 75% plays every second step late                        |
| 2    | scale   | melodic: the notes it plays (`chrom` is any note), with its root               |
| 2    | follow  | melodic: `off`; `keys`, transposed by the notes coming in on setup's `follow` side (see The keys); or `bank A` to `bank H`, transposed by the notes that bank's track plays (below) |
| 2    | lane    | drums: the lane shown, with its note and channel (`trk`: the track's)          |
| 3    | what    | randomise's: what it changes, `chance` and `dens` (below)                      |
| 4    | range   | melodic: randomise's note `range` and `leap` (below)                           |
| 5    | hits    | a Euclidean rhythm: its `hits` and `rotate` (drums: the lane's, page 4; below) |
| last | rec     | recording while playing: `dub` adds, `repl` replaces (see Recording)           |
| last | to      | melodic: where its notes go, `out` on its channel or into the `arp` (The arpeggiator) |

**Length.** A track's length counts in bars and beats, so it's easy to line tracks up: `2 bars`, `3 beats`, or `1:3` for one bar and three beats. Each turn adds or takes away a beat. For odd lengths that drift against the others, hold shift (on the play screen, push E4) to change it one step at a time (`13 steps`). The line under the settings gives it in steps too (`1 bar: 16 x 1/16`). On the play screen, E4 sets the length, and shift + E4 adds a whole bar with the pattern repeated into it: a one-bar pattern becomes two the same, ready to vary the second (turning back takes a bar away). Whenever E4 changes the length, the steps give way for a second to an overview: the length in bars and in steps, what shift + E4 copied (`bar 2 copied`), and the whole track as a strip, with a tick at each bar line and the page the keys show underlined. Touch a step and the steps come back at once.

#### A melodic track

![a melodic track playing: its notes as a piano roll](images/screens/trellis-seq.svg)

The play screen shows the page's eight steps side by side. Press a slot key to turn its step on, and turn the encoder above it to set the step's note. Under each step are its number (filled when the step is on) and its value in the layer you're looking at. K2 and K3 turn the pages.

The top right shows the page and the layer. While the track plays, it shows where it is instead, as bar and beat (`2:3`), and the value of the step playing is highlighted.

**Layers.** A step has four values, and **E3** picks which one you see and set: its note, velocity, gate (how long it lasts) or chance. Each is drawn in its own way:

| layer | display                                                                                                                                                                                                                                                                                                                                                                           | encoder                                                                           |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| note  | A two-octave piano roll, with a dotted line at each C. A step that's on is a dash at its pitch, as long as its gate; a step that's off is a dot. The window stays put as you change notes, and moves by an octave only when a note goes past its edge.                                                                                                                            | Set the note in scale steps (shift: by an octave).                                |
| vel   | Each step is a bar whose height shows its velocity.                                                                                                                                                                                                                                                                                                                               | Set velocity from 1–127 (shift: by 10).                                           |
| gate  | Each step has a cell, filled from the left for as long as its note sounds. Long gates tie across the next cells, but stop at the next step that's on, because a track plays one note at a time. Steps that are off show a dotted line for their gate. Values count eighths of a step (`4` is half a step, `8` a whole one); the top line shows the value as you turn, e.g. `4/8`. | Set note length in eighths of a step; values over 8 tie (shift: by a whole step). |
| prob  | Each step is a bar hatched with lines as dense as its odds (solid at 100%, every other line at 50%); the values below have no `%` sign. A condition is a stack of boxes with its pass filled.                                                                                                                                                                                                                                           | Set the chance from 0–100% (shift: by 10); past 100%, a condition (Conditions, below). |

![the gate layer: each note as long as it lasts](images/screens/trellis-seq-gate.svg)

![the prob layer: bars lined as densely as their odds](images/screens/trellis-seq-prob.svg)

On the play screen, **E2** transposes the whole track by semitones, **E3** picks the layer and **E4** sets its length; **E1** still changes bank.

![the settings' second page: swing, scale and root](images/screens/trellis-bank-scale.svg)

**Scale.** Page 2 of the bank's settings sets a scale and its root. Each step keeps the note you gave it, and what plays is the scale's nearest note, so you can't play a wrong note. Change the scale and the whole line follows; change it back and it's as it was. The screen shows the notes as they'll play.

**Following another track.** Set `follow` (page 2) to another bank, and the track is transposed by the last note that bank's melodic track played, counted from the `root` on setup's page 6 (C4 to start), as it would be by notes from a keyboard. With a bass line on bank A playing C4, F4 and G4, a track on bank C that follows A plays its pattern as written, then up five semitones, then up seven: one line steers the other. On a step they share, the follower takes the note the leader plays on it. A track can't follow itself, and following a bank with no melodic track does nothing.

#### A drums track

![a drums track: eight lanes of hits, the lane picked inverted](images/screens/trellis-drums.svg)

A drums track has eight lanes, one per drum sound. To start with they're kick, snare, closed and open hat, clap, low and high tom, and crash (General MIDI's notes), all on the track's channel.

The screen shows every lane at once, sixteen steps across (32 on a longer track), with a block for each hit, taller the louder it is. The lane you've picked is inverted, the step playing flips down the grid, and a line underneath marks the eight steps the keys are showing.

**Programming a beat.** Turn **E2** to pick a lane; then the slot keys turn its steps on and off, and the encoders set each hit's velocity (layer `vel`) or chance (`prob`), picked with **E3**. A step you turn off keeps its velocity for when it comes back. K2 and K3 turn the pages. Each hit lasts half a step.

![a drums track's lane: its note and channel](images/screens/trellis-bank-lanes.svg)

**Changing the kit.** Page 2 of the bank's settings sets each lane's note and channel, as well as the track's swing. Pick the lane with E2; its note shows as a number and a name (`36 C2`), and its channel as `trk` while it uses the track's. On the play screen, the top line shows the lane picked and its note (`L1 36`).

#### Swing, chance and randomise

**Swing** gives a track a shuffle by delaying every second step (2, 4, 6…). At 50% the steps are straight; at 67% each even step arrives a third of a step late, the classic triplet shuffle; 75% is the most it goes. The delay moves in whole clock pulses (24 a beat), so on 1/16 steps it changes in jumps of about 8%: small changes to the setting may sound the same.

**Chance** is set per step on the `prob` layer (see A melodic track), so a track can play a little differently each time round.

**Conditions.** Turn a step's chance past 100% and it becomes a condition instead: the step plays on certain passes of the track. `1:2` plays on the first pass of every two, `2:2` on the second, and so on up to `8:8`: `1:4`, say, plays once every four times round. After them come `1st`, the first pass only (an intro), and `!1st`, every pass but the first. On the `prob` layer a condition draws as a stack of boxes with its pass filled: `1:4` is four boxes, the bottom one filled. Passes count from the start (K14), so `1:2` always plays the first time round; a pattern switched in starts counting again. On a drums track each hit has its own, set on the lane picked like its chance.

![randomise's settings over the track's steps](images/screens/trellis-bank-random.svg)

**Randomise** lets trellis write a pattern for you, or vary the one you have. Open the bank's settings and hold shift: K3 randomises the track and K2 clears it. On a drums track both work on the lane picked only.

Page 3 of the settings chooses what randomise changes. It also shows the track's steps as a strip along the bottom, with the playing step underlined, so you see the result each time you press; the top line says how many steps came out on (`9 on`).

| what     | randomise changes                                                      |
| -------- | ---------------------------------------------------------------------- |
| `steps`  | which steps are on, and on a melodic track gives them new notes        |
| `notes`  | melodic: only the notes, so a rhythm you like stays                    |
| `vel`    | the velocities (40–127); on a drums lane, the hits stay where they are |
| `gate`   | melodic: how long the notes last                                       |
| `chance` | each step's odds of playing (25, 50, 75 or 100%)                       |

`chance` sets how many steps each press touches: at 100% every step is rewritten, at 20% about one in five. `dens` sets how busy the result is: the odds that a rewritten step comes out on.

New notes come from the track's scale, starting at its root in octave 3 and going up to `range` semitones above it (page 4). `leap` limits how far each new note can jump from the one before, counted in notes of the scale: 1 or 2 give lines that walk up and down, `any` lets them jump anywhere.

Clear turns every step off but keeps its note and velocity, so a step you turn back on comes back as it was.

> **Tip:** set `chance` low, 20% or so, and randomise again and again: the line changes a few steps at a time instead of starting over.

#### Euclidean rhythms

![a drums lane as a Euclidean rhythm: 5 hits over 16 steps](images/screens/trellis-bank-euclid.svg)

A Euclidean rhythm spreads a number of hits as evenly as possible over the track's steps. Many traditional rhythms come out this way: 3 hits over 8 steps is the tresillo (x..x..x.), 5 over 16 a bossa nova feel, 4 over 16 four on the floor.

You'll find it on page 5 of a melodic track's settings, or page 4 of a drums track's. `hits` sets how many hits there are, and `rotate` shifts the whole pattern later by that many steps, so the hits land elsewhere in the bar. The steps are rewritten as you turn either one, and the strip below shows the result. Steps you change by hand afterwards stay as you set them, until you turn `hits` or `rotate` again.

On a drums track each lane has a rhythm of its own. Pick the lane with E3 on the same page (or E2 on the play screen) and build the beat lane by lane: say a kick of 4, a snare of 2 rotated by 4, and hats of 7. On a melodic track the rhythm only turns steps on and off; their notes stay. The rhythms are saved with the preset.

#### Recording from a keyboard

You can play a melody or a beat into a track from a MIDI keyboard or pads connected to USB or TRS MIDI in, on any channel.

Press **K16** on a track's play screen to arm it; it lights red. Press it again to disarm. (In a slots bank, K16 is still freeze.) While armed, you hear what you play on the track's channel, already on its scale and transposed, just as the track will play it.

How the notes go in depends on whether the clock is running:

- **Clock stopped: step by step.** Each note goes into the step marked by a line above the columns (the top line shows `rec 3`), with the velocity you played, and the mark moves on when you let go. Shift + K16 leaves a rest; a slot key moves the mark to its step. The pages follow the mark. If you play a chord, the last note held is kept, since a track plays one note at a time.
- **Clock playing: live.** Each note lands on the nearest step (the next one if you play after half a step), and how long you hold the key sets its gate.

![the settings' last page: rec on replace, and where the notes go](images/screens/trellis-bank-rec.svg)

When recording live, the `rec` setting (the last page of the bank's settings) decides what happens to the notes already there:

- `dub` (overdub) keeps them and adds what you play.
- `repl` (replace) clears each step as the track reaches it during the first pass after you arm, unless you play into it. After that pass it carries on as `dub`, so you can keep adding. The top line shows `repl` during the pass, then `dub`. To replace again, disarm and arm again. On a drums track only the lane you're playing is cleared.

On a drums track, each note goes to the lane with the same note number (the kit's notes are on settings page 2), and that lane becomes the one shown. A note that no lane uses is only echoed.

#### Patterns

Each track holds eight patterns, P1 to P8: a verse and a chorus, a beat and its fill, or eight variations to move between as you play. A pattern is the track's steps and its length; everything else (channel, scale, swing, the kit, mute and level) belongs to the track and stays the same whichever pattern plays.

The top left of a track's play screen shows the pattern you're on (`P1 seq C`). Hold shift and turn **E3** to change it:

- **Clock stopped:** it changes straight away. A pattern you haven't used yet starts with every step off and the length of the one you left, and the top right says `P3 new`.
- **Clock playing:** the next pattern waits for the next bar line, then starts from its step 1, so the change always lands on the beat. While it waits, the top left shows both (`P1>3`). Turn back to the one playing to call it off. If you stop the clock first, the pattern you queued is the one you'll find.

Whatever you do on the play screen, in the settings or with randomise, record and clear, works on the pattern you're on.

**Copying a pattern.** To start a new pattern from one you have, go to it and press shift + K2 (the top right says `copy P1`). Turn to another pattern with shift + E3, then press shift + K3 to paste (`paste P2`). Pasting on another bank still copies the whole bank as before: the track with its settings and all eight patterns.

All of a track's patterns are saved with the preset, along with the one that's playing.

## The performance page

![the performance page: a cell per bank, B's beat at 80%, D muted](images/screens/trellis-perf.svg)

The performance page lets you play the whole preset from one screen. Shift + K13 opens it, and the same again (or K1) goes back. The eight slot keys become the eight banks, A to H, in the same order as the cells on the screen.

- **A track's key** mutes it and brings it back. A muted track keeps running silently, so it comes back in time. Its cell is filled while it plays and reads `muted` when it doesn't; its key glows in the bank's colour, dim when muted.
- **A track's encoder** (the one above its key) sets its level, 0–100%, which scales its velocities; the bar in its cell shows it.
- **A slots bank's key** stops all the LFOs and motions in that bank at once, or starts them all again. Its cell shows `mod on` or `mod off` (nothing, if the bank has neither).

**Switching together.** Hold shift and press several keys: they blink, and nothing changes until you let go of shift, when they all switch at once. Drop the drums and bring in the bass on the same beat.

Mutes and levels are saved with the preset. The clock keys, freeze and the presets work as they do everywhere else.

K2 moves through the page's three layers: the mix you've just read about, scenes, and assign.

#### Scenes

![the scenes layer: S1 playing, with D muted; S2 with everything on](images/screens/trellis-perf-scenes.svg)

A scene is a snapshot of every track: which pattern each one plays (see Patterns) and whether it's muted. Store a verse in one scene, a chorus in another and a breakdown in a third, and you can move through a whole song from the slot keys. There are 16 scenes, eight at a time on the keys.

Press K2 once on the performance page for the scenes layer. The slot keys are now scenes S1 to S8; turn **E1** for S9 to S16 (the top left says `scene 1/2` or `scene 2/2`), and the keys and cells follow:

- **Storing a scene.** Set each track up as you want it (its pattern with shift + E3 on its play screen, its mute on the mix layer), then hold shift and press a scene's key. The top right says `S1 set`.
- **Playing a scene.** Press its key. With the clock stopped, every track changes at once. While it plays, the scene waits for the next bar line, its key and cell blinking, then every track changes together, each pattern from its step 1. Press it again before the bar to call it off.

Each cell shows the scene's number and, under it, one character per bank, A to H: the pattern that bank plays, `m` if it's muted, and a dot if the bank isn't a track. The scene you played or stored last is filled, and its key is bright; stored scenes glow dim, empty ones stay dark and show a dash.

A scene doesn't change levels, slots banks or anything else; banks that weren't tracks when you stored it are left as they are. Scenes are saved with the preset.

#### The song

![the song page: S1 for 4 bars, S2 for 2, S1 again, the third playing](images/screens/trellis-perf-song.svg)

The song plays your scenes in order, each for as many bars as you give it, and starts over at the end. Build a song, turn it on, press K14 and your arrangement plays by itself.

On the scenes layer, press **K3** to open the song page; K1 takes you back to the scenes.

- **Adding a scene.** Press a scene's key: it goes into the song after the line the cursor is on, and the cursor moves to it. The keys are the scenes of the page last shown on the scenes layer (S9 to S16 if you turned E1 there); E2 reaches any of the 16. A new entry lasts as long as the one before it (4 bars for the first).
- **Changing an entry.** **E1** moves the cursor, **E2** changes the entry's scene and **E3** its length in bars (1–99). An entry whose scene is empty shows a `?` and changes nothing when its turn comes.
- **Deleting.** **K2** removes the entry under the cursor.
- **On and off.** **K3** turns the song on or off. The top right says `off`, or `on`; while it plays, it shows the entry and its bar (`3: 2/4`, entry 3, bar 2 of 4), and a `>` marks the entry playing.

While the song is on, it follows the clock: K14 starts it from the top, shift + K14 goes back to the top, and following a DAW it picks up from the song position the DAW sends. Turn it on while the clock runs and it joins in at the next bar line, at the entry that bar falls in. You can still press a scene's key to jump to it; the song carries on counting and moves to its next entry when that one's turn comes.

The song is saved with the preset, along with whether it's on.

#### The assign layer

![the assign layer: four slots picked from bank A](images/screens/trellis-perf-assign.svg)

K2 again, from scenes, opens the assign layer (and once more goes back to the mix). Here you build a bank of favourites: eight slots picked from any banks, played with the slot encoders and keys like any other bank.

To fill a position, push its encoder, then choose the bank with E1 (or none) and the slot with E2. The top line shows what the position holds (`B2 res`: bank B, slot 2, named res). Each column shows the slot's name, or where it comes from (`B2`) if it has none; an empty position shows a dash and does nothing.

These are the real slots, not copies: turning one here moves it in its own bank too, and its LFO or motion keeps running as usual. The picks are saved with the preset.

## The clock

#### Setup

![setup: bpm, clock and send](images/screens/trellis-setup.svg)

Shift + K15 opens setup, which holds the settings that belong to achene rather than to a preset: the clock, the sync jacks, MIDI thru, the arpeggiator, the keys (what notes coming in do) and the screensaver, on seven pages. K3 and K2 move between the pages, and K1 leaves. Setup's settings are kept on their own, apart from the presets, and saved two seconds after you stop changing them. greenhouse can edit them too: in its file list, `trellis.cfg`'s **···** menu has **edit settings**, and what you save there trellis uses at once.

The first page is the clock:

| setting | does                                                                                                            |
| ------- | --------------------------------------------------------------------------------------------------------------- |
| bpm     | the tempo, 40–300                                                                                               |
| clock   | `int`: trellis keeps time itself; `ext`: it follows a clock coming in                                           |
| send    | the internal clock sends MIDI start, clock and stop on USB and TRS                                              |
| beats   | beats in a bar, 2–12 (4 to start): K14's flash on the first beat, synced LFOs' bars and track lengths follow it |

**The internal clock.** K14 starts and stops it, and K13 taps the tempo (from your last four taps). Shift + K14, while it plays, starts again from the top: synced LFOs and tracks go back to their beginning, and a MIDI start goes out so anything trellis clocks starts over too. Sync out pulses along with the clock trellis sends (see achene's manual, _Clock sync_).

**Following an external clock.** With `clock` on `ext`, trellis follows the MIDI clock coming in on USB, TRS MIDI in or the sync jack, start and stop included. The tempo shows with an inverted **E** next to it; when no clock is arriving, the E is outlined and blinks.

trellis plays while the clock comes in (a clock with no start, as from the sync jack, plays as soon as it arrives) and stops at a MIDI stop or when the clock stops coming. It then keeps the last tempo it had, and synced LFOs run on at it until the next start puts them back on the beat.

K14 and K13 do nothing while following, except shift + K14, which makes the next clock that comes in step 1: handy with a sync in that never sends a start. And if you start your DAW in the middle of a song, trellis follows it there: the song position the DAW sends places the tracks and synced LFOs where they'd be had they played from the top.

#### The sync jacks

![setup's second page: the sync jacks](images/screens/trellis-setup-sync.svg)

| setting | does                                                                                                           |
| ------- | -------------------------------------------------------------------------------------------------------------- |
| out     | how many pulses sync out sends per quarter note: 1, 2, 3, 4, 6, 8, 12 or 24                                    |
| width   | how long each pulse lasts, 1–100 ms                                                                            |
| follow  | which clock sync out pulses with: `auto` (a clock coming in, else trellis's own), `received`, `sent`, or `off` |
| in      | how many pulses per quarter note sync in expects                                                               |

#### MIDI thru

![setup's third page: MIDI thru](images/screens/trellis-setup-thru.svg)

Setup's third page passes the MIDI arriving on one port straight on to an output, alongside what trellis sends itself. Use it to let a DAW play a hardware synth through achene, or to get a keyboard on TRS into your DAW.

| setting | does                                                                       |
| ------- | -------------------------------------------------------------------------- |
| u>trs   | what comes in on USB goes out on TRS MIDI                                  |
| t>usb   | what comes in on TRS MIDI goes out on USB                                  |
| t>trs   | what comes in on TRS MIDI goes out on TRS too (achene between two devices) |
| clock   | MIDI clock, start, stop and song position pass through as well             |

The line under the boxes lists the routes that are on. A few things to watch for:

- Leave `clock` off when trellis sends its own clock, or the two clocks double up.
- The sync jack's clock is never passed on, and SysEx only passes from USB to TRS.
- With both `u>trs` and `t>usb` on, a device that echoes back what it gets makes a loop.
- Recording from a keyboard (see Sequencer banks) also echoes notes on the track's channel, so with thru on you may hear a note twice.

## The arpeggiator

![setup's fourth page: the arpeggiator, holding a chord](images/screens/trellis-setup-arp.svg)

The arpeggiator takes the notes you hold and plays them one after another, in time with the clock. The notes can come from a keyboard on USB or TRS MIDI in (any channel), from note keys whose `to` setting is `arp`, or from melodic tracks whose `to` setting (the last page of their settings) is `arp`. A note key with a chord adds all of the chord's notes, so a single key can give a full arpeggio.

It's set up on setup's pages 4 and 5, and the line under the settings shows the notes it's holding.

| setting | does                                                                                      |
| ------- | ----------------------------------------------------------------------------------------- |
| arp     | turns it on or off (an `arp` key does the same)                                           |
| mode    | the order: `up`, `down`, `up-dn` (up and back down), `rand` (random), `order` (as played) |
| rate    | how often it plays a note: `1/4`, `1/8`, `1/8t`, `1/16`, `1/16t` or `1/32`                |
| oct     | how many octaves it climbs, 1–4                                                           |
| gate    | how long each note lasts, 5–100% of the rate                                              |
| latch   | keeps the notes playing after you let go (below)                                          |
| chan    | the MIDI channel it plays on, 1–16                                                        |

![setup's fifth page: gate, latch and channel](images/screens/trellis-setup-arp-2.svg)

Notes coming in play it when setup's page 6 sends them to `arp`, as it does to start (see The keys); set them to `off` there and only the note keys play it.

It always plays on the clock's grid. With the clock playing it starts on the beat; with the clock stopped it keeps running at the tempo, so you can hold a chord and hear it straight away, without pressing play. Each note keeps the velocity it was played with.

**Latch.** With `latch` on, the notes keep playing after you let go. The next time you play with nothing held, they're replaced by the new ones.

**From a track.** A melodic track sent to the arp plays nothing on its own channel: each step's note goes into the arpeggiator for as long as its gate, and the arpeggiator plays it at its rate, octaves and channel. A slow track (steps of `1/4`, long gates) with `oct` at 2 or 3 turns a line of root notes into runs; two or three tracks sent to it at once build its chords. While the arpeggiator is off, the track plays out on its channel as usual. When the clock stops, the notes the tracks put in go, even with latch on.

**Toggled note keys** (mode `tog`) work like a latch of their own: each press adds the key's notes or takes them out. Toggle a few keys to build a pattern, then take them out one by one.

Turning the arpeggiator off lets go of everything it holds, and the note keys go back to playing their notes (or chords) directly. A track armed for recording gets the notes coming in first; the arpeggiator only gets them when no track is armed.

## The keys

![setup page 6: split at C4, follow below, channel 2 above](images/screens/trellis-setup-keys.svg)

Setup's page 6 says what the notes coming in from a keyboard (USB or TRS, any channel) do. You can split the keyboard in two and send each side its own way:

| setting | does |
| ------- | ---- |
| split   | `off`, or the note where the high side starts (C4, say) |
| low     | where the notes below the split go; with the split off, where every note goes |
| high    | where the notes from the split up go |
| root    | for following tracks, the note that leaves them as they are (C4 to start) |

Each side goes to one of:

- `arp`: the arpeggiator, while it's on (see The arpeggiator).
- `follow`: tracks whose `follow` is `keys` (a melodic track's setting, page 2) are transposed by the last note you played, counted from `root`: with `root` at C4, playing E4 moves them up four semitones, A3 down three. The tracks change on their next note, and stay transposed until you play another one. The line under the settings shows by how much.
- `off`: nowhere.
- `ch 1` to `ch 16`: straight out on that channel, so you can play a synth from the keyboard while the other side runs the arp or transposes.

A track armed for recording still takes every note first, whatever this page says. A common setup: split at C3, low on `follow` to steer the bass and lead with your left hand, high on the lead synth's channel to play over them.

## The screensaver

![the screensaver: plants climbing the lattice](images/screens/trellis-saver.svg)

When achene sits untouched for a while, trellis lets its screen rest with a little garden: a lattice grows up the screen as it does when trellis starts, a few plants climb it, then the lattice goes and the plants sway on their own. Some plants put out a side branch or two, some flower along the stem, and each ends in a flower, a bud or a sprig. After about half a minute a new garden starts, somewhere else on the screen and never quite the same. Moving the picture around keeps any part of the screen from staying lit for long, which is what wears an OLED out.

![setup page 7: the screensaver's time](images/screens/trellis-setup-saver.svg)

Setup's page 7 sets how long achene waits: `off`, or 1, 2, 5 (to start), 10 or 30 minutes without an encoder or key being touched. Notes coming in don't count, so a track you're playing from a keyboard still lets it start.

Everything else carries on underneath: tracks play, LFOs move, the keys stay lit and the clock keeps time. The first touch only wakes the screen and does nothing else, so a key you press to wake it doesn't send its note or CC, and an encoder doesn't jump its value. Once the screen is back, play as usual.

## Presets

#### Presets

![presets: sixteen, the saved ones outlined](images/screens/trellis-presets.svg)

K15 opens the presets, and K15 again (or K1) goes back. E1 picks one of sixteen (the saved ones are outlined), K2 loads it and K3 saves everything into it. Shift + K2 starts afresh from the defaults, and shift + K3 deletes the preset picked. The preset you loaded or saved last comes back at power-up.

Each preset is a file on achene, `pset_trellis_1.lua` and so on. **greenhouse can edit them** with the whole preset on screen: every slot's encoder and key, the tracks and their steps, the scenes and the song, and all the names. In greenhouse's file list, show the data files, open a preset's **···** menu and pick **edit preset** (greenhouse's manual, "trellis presets", has the rest). Save it as the preset trellis has loaded and achene plays it at once, in time (the screen says `loaded 3`, say); changes made on achene and not saved give way to greenhouse's. Saved as another number, it joins achene's preset list.

> **Tip:** save a preset before trying something new; K15, K2 brings it back.

#### The demos

achene comes with three presets to start from, in presets 1 to 3. They go only where a preset number is free, so presets of your own always stay, and a new firmware puts back one you deleted.

| preset | what it is |
| ------ | ---------- |
| 1 groove | A song in A minor: drums on channel 10 (bank B), a bass on 2 (C), a lead on 3 (D) and a pad on 4 (E). The song is on, so **K14** plays it through five scenes: intro, groove, full, a break and the peak. Bank A turns the bass synth's filter, envelope and drive; bank F the lead's and pad's effects, with an LFO on the lead's filter and a motion on the pad's. The drums' fills and the bass's turnarounds use trig conditions. |
| 2 drift | Generative, in D dorian: bells (channel 1, seven steps), a low line (2, eleven steps on quarter notes) and glass (3, triplets), with soft percussion on 10 (twelve steps), so it never quite repeats. Chances and conditions thin it out; bank A's slow LFOs move the filters, the pans and a reverb. Its scenes bring the voices in one by one. |
| 3 controller | No sequencer: a set of layouts for playing other gear. A: a synth's sound on the encoders, and chords on the keys (C, Am, F, G, Em, Dm, G7, Cmaj7). B: volume on channels 1–8, a key to mute each. C: pan, the keys stepping left, centre, right. D: reverb and chorus sends. E: drum pads on channel 10. F: bend, pressure, the mod wheel with an LFO, expression with a motion; keys for the tempo (90, 120, down, up) and the arp. G: program changes 0–7. |

Change them to suit your gear and save over them; greenhouse's editor shows each one whole.

## MIDI in

- **CCs follow.** An incoming CC moves every slot that sends that CC on that channel, in every bank. The encoder jumps to the new value without sending it back, and toggle and stepped keys follow too, so a DAW or a synth can show its state on trellis.
- **Ext CC.** An encoder's `ext cc` (its last edit page) lets another controller play it: that CC, on any channel, moves the slot as if you turned it, and the slot sends its own CC, gliding if it has a `time`. A fader box can drive any slot this way, whatever the slot sends.
- **Notes** go to a track armed for recording, or else where setup's page 6 sends them: the arpeggiator, the tracks that follow, nowhere, or out on a channel, each side of a split its own way (see The keys).
- **Clock.** With `clock` on `ext`, MIDI clock, start, stop and song position drive trellis's clock.

## Map

Every page of trellis and the key that takes you there, with the play screen in the middle. K1 always takes you back. Each page is shown full size in its chapter, and [the cheat sheet](trellis-cheatsheet.pdf) prints this map with the quick reference, to keep beside achene.

<!-- wide -->

![trellis's map: every page, and the keys between them](images/trellis-map.svg)

## Quick reference

| page                | E1–E4                                               | K1   | K2         | K3      | K15              | with shift (K4)                                                                 |
| ------------------- | --------------------------------------------------- | ---- | ---------- | ------- | ---------------- | ------------------------------------------------------------------------------- |
| play                | E1 bank; E3 / E4 the slot touched's CC / key number | edit | slot left  | slot right | presets          | K1 panic, K2/K3 copy/paste the bank, K13 performance, K15 setup, slot key: bank |
| play, a track       | bank, transpose (drums: lane), layer, length        | edit | page back  | page on | presets          | as play; E3 pattern, E4 a bar more (repeated), K2/K3 copy/paste the pattern; encoders by an octave or 10 |
| edit                | the settings over them                              | back | page back  | page on | key / encoder    | K1 name, K2/K3 copy/paste the slot, E1–E4 by 10, K15 the bank's settings        |
| the bank's settings | its settings                                        | back | page back  | page on | back to the slot | K1 name the bank, K2 clear, K3 randomise                                        |
| performance         | assign: E1 bank, E2 slot                            | back | next layer | song    |                  | mix: slot keys queue, switching on release; scenes: slot key stores             |
| name                | E1 cursor, E2 letter                                | done | delete     | space   | slot / bank      | K2 clear                                                                        |
| presets             | E1 picks                                            | back | load       | save    | back             | K2 init, K3 delete                                                              |
| setup               | its settings                                        | back | page back  | page on | back             |                                                                                 |

| anywhere               | does                                    |
| ---------------------- | --------------------------------------- |
| K14                    | play / stop (internal clock)            |
| shift + K14            | back to step 1                          |
| shift + K13            | the performance page (and back)         |
| K13                    | tap tempo                               |
| K16, held              | freeze                                  |
| K16, in a track        | record from a keyboard                  |
| an arp key             | the arpeggiator (or its latch) on / off |
| a mod key              | LFO on / off; hold and turn: record     |
| a slot key, in a track | its step on / off                       |
| E1 + E8, held a second | back to the launcher                    |
