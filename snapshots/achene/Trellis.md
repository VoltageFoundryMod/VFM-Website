# trellis

_The centre of your music setup._

trellis turns achene into a hands-on controller and sequencer you can set up on the device itself. It gives you eight banks of encoder-and-key pairs, ready to send the CCs, notes or program changes you choose. Add LFOs, recorded motions, a clock and presets, or turn any bank into a step sequencer for a melody or eight lanes of drums. Once you're set up, you can play without a computer.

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

trellis comes with achene's firmware, so it's probably already on your device. Run it from the launcher, or make it your start-up script: in greenhouse, pick **first** from its menu, or type `first("trellis.lua")` in the console. If it's missing, upload `trellis.lua` with greenhouse. A little trellis grows up the screen as the script starts; touch any control to skip it.

The first time you run trellis, it loads preset 1, **groove**, one of its three demos (see The demos). Connect a drum machine on channel 10 and synths on channels 2, 3 and 4, then press **K14** to hear a song.

If you prefer a clean slate, load the defaults with K15, then shift + K2. trellis becomes a straightforward controller: in bank A, E5–E12 send CCs 16–23 on channel 1, from left to right, top row first. The key under each encoder sends a CC too (24–31), on while you hold it. Bank B does the same on channel 2, and so on through bank H on channel 8. Map your gear and start playing; you can customise the slots whenever you're ready.

## A first session

Here's a tour that takes about five minutes. You'll map an encoder to a synth's filter, add an LFO, save your work and make a drum beat in another bank. Each step points you to the chapter with more detail.

1. **Connect a synth** to MIDI out (TRS) or over USB, and set it to listen on channel 1. To start fresh, press **K15**, then shift + **K2**, then **K1**.
2. **Turn E5.** It sends CC 16. If your synth has MIDI learn, use it to map E5 to the filter. Otherwise, set E5 to the CC your filter listens to: push E5, then turn **E3** until that CC appears on the top line, for example `E cc74`. E5 now controls the filter. (See Playing.)
3. **Add an LFO.** Press **K1** to open the edit pages, then push **E5**. Press **K3** for page 2 and turn **E4** (`mod`) to `lfo`. Press **K3** again to see the LFO page and its wave. Turn **E1** to choose a wave and **E3** to set its depth. Press **K1** to return to play. **K5** now starts and stops the LFO. (See Modulation.)
4. **Save your work.** Press **K15**, turn **E1** to choose preset 4 (1 to 3 hold the demos), then press **K3** to save. Press **K1** to go back. This preset will return the next time achene starts. (See Presets.)
5. **Make a drum track.** Hold **K4** (shift) and press **K6** to go to bank B. Press **K1**, then shift + **K15** to open the bank's settings. Turn **E1** to `drums`, then turn **E2** to the channel your drum machine listens on (often 10). Press **K1** to go back.
6. **Program a beat.** Lane 1 is the kick: press **K5** to put it on step 1. Turn **E2** to lane 2, the snare, and press **K9** for a snare on step 5. Press **K14** to start the clock and hear it. Press **K3** for steps 9–16 and add hits there too. (See Sequencer banks.)
7. **Perform.** Hold shift and press **K13** to open the performance page. The eight slot keys now represent the eight banks. Press bank B's key (K6) to mute the drums, then press it again to bring them back; the encoder above it sets their level. Press **K1** to go back. (See The performance page.)

That's the basic idea. The rest of this manual takes you through each part in more detail.

## The controls

Use the left block (E1–E4, K1–K4) to find your way around. The right block plays the slots.

| control                      | does                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------- |
| E5–E12                       | the eight slots of the bank shown: E5–E8 is the top row, E9–E12 the bottom                        |
| E5–E12 with shift, or pushed | finer steps                                                                                       |
| K5–K12                       | the slots' keys, each under its encoder (E5 and K5, E6 and K6, …)                                 |
| K1 / K2 / K3                 | edit; K2 and K3 pick the slot E3 / E4 change (in a sequencer bank, they turn its pages)            |
| K4                           | shift, while held: shift + K1 is panic, shift + K15 setup, shift + a slot key a bank; shift + E1 pushed mutes the bank shown |
| K15                          | presets (in edit, switches between a slot's encoder and its key)                                  |
| K16                          | freeze, while held (in a sequencer bank, it arms recording)                                       |
| K14 / K13                    | play-stop / tap tempo; shift + K14 goes back to step 1, shift + K13 opens the performance page    |
| E1–E4                        | the four settings shown on the screen (edit, setup, presets); on the play screen, E1 changes bank |
| E1 + E8, held a second       | back to the launcher                                                                              |

The key lights help you see what's happening:

- Each slot's key glows in its bank's colour, and lights up brightly while it's on.
- K13 blinks softly on every beat.
- K14 flashes green on the beat while the clock plays, brightest on the first beat of each bar.
- K4 (shift) is white and K15 (presets) amber.
- K16 is blue for freeze; in a sequencer bank it's dim red, and bright red while recording.

## The play screen

#### What the screen shows

![the play screen: eight slots side by side](images/screens/trellis-play.svg)

The play screen shows the current bank's eight slots as columns: E5–E8 to the left of the dotted line and E9–E12 to the right. Each column has three parts:

- **A bar** showing the encoder's position.
- **A box** with its CC (`pb` for pitch bend, `prs` for pressure, or the slot's name if you've given it one). While the slot's key is on, the box fills and shows what the key sends instead: its CC, note or program.
- **The value** being sent, at the bottom (pitch bend reads −64 to 63).

When the value being sent differs from the encoder's position—during a glide, while you hold freeze, or when an LFO or motion moves it—the bar shows the value being sent. A small mark beside it shows the encoder's own position.

The top line shows the bank, tempo and preset. A triangle appears while the clock plays, and an inverted **E** appears when it follows an external clock. A `*` means you've made a change you haven't saved. For a second after you turn or press a control, the line shows what you just did instead.

The bottom line shows what K1–K4 do.

#### Shift

![shift held: the other jobs of K1–K4 as tabs](images/screens/trellis-play-shift.svg)

Hold **K4** to use shift. The bottom line changes to tabs showing the keys' other jobs: for example, shift + K1 is panic (all notes off and sustain off on every channel). The top line reminds you that shift + K15 opens setup. The slot keys light up in the eight banks' colours; press one to jump to that bank. Turning an encoder with shift held moves it in finer steps.

## Banks

Each bank holds eight slots, with their own settings and values. There are two ways to switch banks:

- hold shift and press a slot key (K5–K12) to jump straight to bank A–H;
- turn **E1** on any play screen, from A to H.

Banks keep running even when you're looking at another one: their slots keep gliding and modulating, and incoming CCs reach them all. You can set up a bank for each synth or each part of a track, then switch between them freely.

A bank can also be a melodic or drum step sequencer (see Sequencer banks). Its slots are kept while it's a track and return as they were when you switch back.

**Copying a bank.** Shift + K2 copies the current bank, including its name and all eight slots. Go to another bank and use shift + K3 to paste it. You can then change what you need, such as the channel—a quick way to set up a second synth like the first.

**Naming a bank.** Open the bank's settings (K1, then shift + K15) and press shift + K1 to type its name (see Naming).

## Playing

**Encoders.** Each click moves the slot by its `speed` setting. Hold shift, or push the encoder while turning it, for finer steps—handy for pitch bend. If the slot has a `time` set, it glides to the new value instead of jumping, turning a quick twist into a slow filter sweep.

**Keys.** What a key does depends on its mode:

- **momentary** (`mom`): sends its `on` value while held, and its `off` value when you let go;
- **toggle** (`tog`): flips between on and off with each press;
- **stepped** (`step`): walks through 2 to 10 values between `off` and `on`, one per press; its light gets brighter with each step.

A **note** key plays a note or a whole chord, either held or toggled. A **program** key sends a program change and up to two more on other channels, so one key can switch a whole rig (the top line says `p32 +2`). A **bpm** key sets the tempo or nudges it up or down.

**Changing what a slot sends.** You can retune a slot without leaving the play screen. Press **K2** or **K3** to move between slots, or push an encoder to select its slot; neither sends anything. Then turn **E3** to change the encoder's CC, or **E4** to change its key's CC, note or program. Turning an encoder or pressing its key also selects the slot.

The top line shows what it sends now, such as `E cc74` for the encoder or `K C4` for the key. Pitch bend, pressure and mod keys have no number to change, so the top line just names them. Press **K1** to open the selected slot's edit pages for the rest of its settings.

#### Freeze

![freeze held: marks where the encoders have gone](images/screens/trellis-freeze.svg)

Freeze lets you prepare a change silently and bring it in all at once. Hold **K16** and turn as many encoders as you like. Nothing is sent yet, and each bar marks where its encoder has gone. Release K16 and the changes go out together, gliding if the slots are set to glide.

## Editing a slot

Press **K1** to open the edit pages, then:

- **press a slot's key** to edit the key, or
- **push a slot's encoder** to edit the encoder.

Selecting a slot doesn't send anything. Turning its encoder still plays, so you can hear your changes.

E1–E4 change the four settings shown above them; hold shift to change them in steps of 10. K2 and K3 move through the pages, K15 switches between the slot's encoder and key, and K1 returns to play. The line under the boxes describes the part you're editing: the encoder's name and value, or what the key sends (such as `cc25 ch 1: 0 now`, `C4 maj on ch 2` or `starts, stops E5's LFO`).

With shift held:

- shift + K2 copies the whole slot, and shift + K3 pastes it over the one you're editing;
- shift + K1 names the slot;
- shift + K15 opens the bank's settings (see Sequencer banks); the top line says `K15 bank` while you hold shift.

#### Naming

![naming a slot: a box per letter, the cursor inverted](images/screens/trellis-name.svg)

Press shift + K1 on a slot's edit pages to name it. Turn **E1** to move the cursor and **E2** to change the character (a space, a–z, 0–9 or `- + . / # & ! ?`). For a head start, turn **E3** through common names such as `cutoff`, `reso`, `attack`, `decay`, `drive`, `lfo rate`, `mix`, `pan`, `delay` and `reverb`. Banks have their own suggestions, including `drums`, `bass`, `lead`, `pad`, `keys` and `chords`. You can edit the letters afterwards.

K2 deletes the character at the cursor, K3 inserts a space, and shift + K2 clears the whole name. The name changes as you type; press K1 when you're done.

A slot's name can have up to eight characters, but only the first three fit in its column on the play screen. The line below the name shows how it will look. Press **K15** to name the bank instead: its name can have up to ten characters and appears at the top of the play screen. An unnamed slot shows its CC.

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

A few key types are worth a closer look:

- A **note** key with a `chord` plays the whole chord, with its note at the bottom: one key, one chord.
- A **bpm** key either sets the tempo to its own (`set`) or nudges it (`up`, `down`). The new tempo shows big in the middle of the screen for a moment.
- An **arp** key turns the arpeggiator on and off (`on`), or its latch (`latch`). It's lit while that's on.
- A **cc** key with a `glide` fades: a momentary key slides up while you hold it and back down when you let go, a toggle slides to its new value. Handy for a filter swell or a send that comes in gently.
- Any key can have an **ext cc**: a footswitch or another controller's button sending that CC presses it, whatever the key does (a note, a program change, the arp, an LFO on or off).

## Modulation

Modulation gives an encoder a life of its own. Set its `mod` to:

- **`lfo`**, and it moves up and down around where you put the encoder;
- **`motion`**, and it plays back a movement you record with your own hand.

Either way, the key under the encoder becomes its **mod key**. Press it to start or stop an LFO. For a motion, hold it and turn the encoder to record, then tap it to play or stop.

On the LFO or motion edit pages, the mod key works the same way, so you can see the scope as you use it. On the encoder's other edit pages, it opens the key's settings like any other slot key.

Setting `mod` changes the key's type to `mod`, taking the place of its note, CC or program. trellis remembers the original key in the preset. Turn `mod` back to `off` and the key returns to its previous type, mode and note, CC or program.

If you'd rather use the key for something else while modulation runs, change its type on its edit page afterwards. It stays that way when `mod` goes off. The modulation carries on without a key: an LFO stays running or stopped, but a motion can't be recorded or started until the key is a mod key again.

### LFO

#### The LFO page

![the LFO page: the wave drawn over wave, rate, depth and polar](images/screens/trellis-lfo.svg)

The LFO pages show two cycles of its wave around the encoder's position (the dotted line). A dot shows where the wave is now, and the drawing changes as you turn E1–E4.

| setting | does                                                                                                |
| ------- | --------------------------------------------------------------------------------------------------- |
| wave    | `sine`, `tri`, `saw`, `ramp`, `square`, `s&h` (a random step each cycle), `drift` (a smooth random), `perlin` (a wandering noise) |
| rate    | 0.02–16 Hz; synced, 8 bars to 1/16, with dotted (`.`) and triplet (`t`) values                      |
| depth   | how far it moves, 0–100% of the range                                                               |
| polar   | `pos` above the encoder's place, `neg` below it, `both` around it                                   |

**Perlin** wanders like `drift`, but never in a straight line. It's a slow curve with smaller wobbles and a new turn each cycle, like a hand that won't keep still. Each slot wanders its own way.

#### Sync, run, lo and hi

![the LFO's second page: sync, run, lo and hi](images/screens/trellis-lfo-sync.svg)

`sync` chooses whether the LFO runs freely at a rate in Hz, or follows the clock at a rate in bars and beats. A synced LFO starts from the top whenever the clock starts. When the clock stops, it keeps going at that tempo—or at the last tempo received from an external clock—unless setup's `stop` is set to `wait` (see When the clock stops). `run` turns the LFO on or off, just like the mod key; the key pulses with the wave while it runs.

`lo` and `hi` keep the LFO within a window of the slot's range, from 0–100% (min to max). With the encoder in the middle and `depth` at 100%, it sweeps from `lo` to `hi` and no further. For example, set `lo` to 20% and `hi` to 60% on a filter to make it open and close without going dark or harsh. The drawing shows the window.

The LFO moves around wherever you put the encoder: turn it and the whole wave moves with it. On the play screen, a small mark to the left of the bar shows the encoder's own position. The LFO never pushes the value past the slot's min and max.

### Motion

#### Recording a motion

![recording: the take drawn as it's played](images/screens/trellis-take.svg)

Set the encoder's `mod` to `motion`, then hold its key. The screen asks you to turn the encoder; recording starts with your first turn, so there's no need to rush. The screen draws the take as you play, up to ten seconds across, and the key blinks red. Release the key and the motion plays straight back.

#### The motion page

![the motion page: the take, playing, over play and auto](images/screens/trellis-motion.svg)

The motion page shows your take, with a dot marking where it's playing. `play` chooses whether it repeats (`loop`) or plays once. `auto` chooses whether it plays as soon as you've recorded it (`yes`) or waits for a tap.

As with the LFO, `lo` and `hi` limit the take to a window of the slot's range. You can record a big gesture once, then narrow it without recording again. Tap the key to play or stop the motion; turn the encoder by hand to take over. Motions are saved with the preset.

## Sequencer banks

Any bank can be a step sequencer instead of eight slots. There are two kinds of track:

- A **melodic** track plays one note per step. Each step can be on or off, and has its own note, velocity, length and chance of playing.
- A **drums** track has eight lanes, one per drum sound, each with its own steps.

A track can be up to 128 steps long (eight bars of 1/16). The eight slot keys show one page of eight steps at a time, each under the encoder that sets it.

**Making a track.** Press K1, then shift + K15 to open the bank's settings. Turn **E1** to `melodic` or `drums`. From then on, K1 opens these settings directly in that bank. Change it back to `slots` and the bank's slots return as they were; the track is kept for next time too. While the bank is a track, its slots stay quiet and their LFOs and motions wait until you switch back.

**Playing.** Tracks play with the clock (see The clock). K14 starts them all from step 1 and stops them again. When following another clock, they start with its first beat. Shift + K14 returns them to step 1 while they play. You can still hear your edits with the clock stopped: turning a step on plays it briefly, as does changing a melodic step's note.

Each track keeps its own place. If you change its length while it plays, it carries on from its current step. If you change its step length, the next step lands on the new grid, keeping it on the beat.

#### The bank's settings

![a track's settings: type, channel, steps and step](images/screens/trellis-bank.svg)

| page | setting | does                                                                           |
| ---- | ------- | ------------------------------------------------------------------------------ |
| 1    | type    | `slots`, `melodic` or `drums`                                                  |
| 1    | port    | slots: where the bank's slots send, `all` (USB and TRS), `usb` or `trs`        |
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
| last | port    | where the track sends: `all` (USB and TRS), `usb` or `trs`                     |

**Ports.** By default, each bank sends to both USB and TRS MIDI out. Use `port` to send to just one—for example, drums to a drum machine on TRS while the other banks play your DAW. The setting is saved with the preset. When you change it, notes already sounding end on the port where they started.

**Length.** A track's length is shown in bars and beats, making it easy to line tracks up: `2 bars`, `3 beats`, or `1:3` for one bar and three beats. Each turn adds or removes a beat. For lengths that drift against other tracks, hold shift (or push E4 on the play screen) to change the length one step at a time, for example `13 steps`. The line under the settings also gives the length in steps, such as `1 bar: 16 x 1/16`.

On the play screen, E4 sets the length. Shift + E4 adds a whole bar and repeats the pattern into it, giving you a copy to vary; turn back to remove a bar. Whenever E4 changes the length, an overview briefly replaces the steps. It shows the length in bars and steps, what shift + E4 copied (such as `bar 2 copied`), and the whole track as a strip. Ticks mark the bar lines, and the page shown on the keys is underlined. Touch a step to bring the steps straight back.

#### A melodic track

![a melodic track playing: its notes as a piano roll](images/screens/trellis-seq.svg)

The play screen shows eight steps side by side. Press a slot key to turn its step on, and turn the encoder above it to set the note. Below each step are its number (filled when the step is on) and its value in the current layer. K2 and K3 turn the pages.

The top right shows the page and layer. While the track plays, it shows the current bar and beat instead (such as `2:3`), and highlights the playing step's value.

**Layers.** Each step has five values: note, velocity, gate (how long it lasts), chance and ratchet. Turn **E3** to choose which one to view and edit. Each layer has its own display:

| layer | display                                                                                                                                                                                                                                                                                                                                                                           | encoder                                                                           |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| note  | A two-octave piano roll, with a dotted line at each C. A step that's on is a dash at its pitch, as long as its gate; a step that's off is a dot. The window stays put as you change notes, and moves by an octave only when a note goes past its edge.                                                                                                                            | Set the note in scale steps (shift: by an octave).                                |
| vel   | Each step is a bar whose height shows its velocity.                                                                                                                                                                                                                                                                                                                               | Set velocity from 1–127 (shift: by 10).                                           |
| gate  | Each step has a cell, filled from the left for as long as its note sounds. Long gates tie across the next cells, but stop at the next step that's on, because a track plays one note at a time. Steps that are off show a dotted line for their gate. Values count eighths of a step (`4` is half a step, `8` a whole one); the top line shows the value as you turn, e.g. `4/8`. | Set note length in eighths of a step; values over 8 tie (shift: by a whole step). |
| prob  | Each step is a bar hatched with lines as dense as its odds (solid at 100%, every other line at 50%); the values below have no `%` sign. A condition is a stack of boxes with its pass filled.                                                                                                                                                                                                                                           | Set the chance from 0–100% (shift: by 10); past 100%, a condition (Conditions, below). |
| ratch | Each step's hits as a comb across its column, spread through the step as they play; a step that's off shows them as dots. | Set how many times the step plays, 1–8 (`x3`). |

![the gate layer: each note as long as it lasts](images/screens/trellis-seq-gate.svg)

![the prob layer: bars lined as densely as their odds](images/screens/trellis-seq-prob.svg)

![the ratch layer: each step's hits as a comb](images/screens/trellis-seq-ratch.svg)

**Ratchets.** Set a step to `x2` or more and it plays its note that many times, evenly spaced through the step—useful for rolls, stutters and hi-hat bursts. The gate is shared among the hits, so each lasts the same proportion of its slice as the original note would of the whole step.

Hits fall on clock pulses (24 per beat). If the count doesn't divide the step evenly, they can land up to half a pulse off, as with swing. For example, `x4` doesn't divide a 1/16 step's 6 pulses evenly, but `x2`, `x3` and `x6` do. A step can't play more hits than it has pulses. Notes sent from a track to the arp play once; the arp keeps its own rhythm.

**Copying a step.** Hold one step's key and press another to copy it, including its note, velocity, gate, chance and ratchet. On a drums track, this copies the selected lane's hit. The held step stays as it was, even though pressing it on its own would turn it on or off. Keep holding and press more keys to make several copies; use K3 to turn pages and copy further along. The top line shows, for example, `copy 1>4`.

On the play screen, **E2** transposes the whole track by semitones, **E3** picks the layer and **E4** sets its length; **E1** still changes bank.

**Rotating.** Shift + E2 moves the whole pattern a step later with each click, or earlier when turned back. Steps that fall off the end wrap around to the start, shifting the groove against other tracks while keeping the notes in their pattern. On a drums track, only the selected lane moves, so you can slide the hats against the kick.

**Copying a bar.** Hold E4 pushed and press K2 to copy the bar shown on the keys (the top line says `copy b1`). Release it and use K3 to reach another bar, then hold E4 pushed again and press K3 to paste (`paste b2`). Every step comes along: on/off, note, velocity, gate and chance on a melodic track, or every lane on a drums track. You can also paste into another track of the same kind.

**Doubling.** Shift + E4 with E4 pushed doubles the length and repeats the pattern into the new half, up to 128 steps; for example, 2 bars become 4. Turn back to halve it. Steps beyond the end are kept, so doubling again brings them back.

![the settings' second page: swing, scale and root](images/screens/trellis-bank-scale.svg)

**Scale.** Page 2 of the bank's settings lets you choose a scale and root. Each step keeps the note you gave it, but plays the nearest note in the scale. Change the scale and the whole line follows; change it back and the line returns as it was. The screen shows the notes as they'll play.

**Following another track.** Set `follow` on page 2 to another bank, and the track transposes according to the last note that bank's melodic track played. The transpose is measured from the `root` on setup's page 6 (C4 by default), just as it is for notes from a keyboard.

For example, if a bass line on bank A plays C4, F4 and G4, a track on bank C following A plays its pattern as written, then five semitones up, then seven. On a shared step, the follower takes the note the leader plays on that step. A track can't follow itself, and following a bank with no melodic track does nothing.

#### A drums track

![a drums track: eight lanes of hits, the lane picked inverted](images/screens/trellis-drums.svg)

A drums track has eight lanes, one for each sound. By default these are kick, snare, closed and open hat, clap, low and high tom, and crash (General MIDI notes), all on the track's channel.

The screen shows every lane at once, sixteen steps across (32 on a longer track). Each hit has a block; taller blocks are louder. The selected lane is inverted, the playing step moves down the grid, and a line underneath marks the eight steps shown on the keys.

**Programming a beat.** Turn **E2** to pick a lane. The slot keys turn its steps on and off, and the encoders set each hit's velocity (`vel` layer), chance (`prob`) or ratchet (`ratch`). Choose the layer with **E3**. The `ratch` layer draws a tick for each hit in a ratchet. A step you turn off keeps its velocity for when you turn it back on. K2 and K3 turn the pages. Each hit lasts half a step.

![a drums track's lane: its note and channel](images/screens/trellis-bank-lanes.svg)

**Changing the kit.** On page 2 of the bank's settings, you can change each lane's note and channel, as well as the track's swing. Pick a lane with E2. Its note appears as a number and name (`36 C2`), and its channel appears as `trk` while it uses the track's channel. On the play screen, the top line shows the selected lane and its note (`L1 36`).

#### Swing, chance and randomise

**Swing** gives a track a shuffle by delaying every second step (2, 4, 6…). At 50% the steps are straight; at 67% each even step arrives a third of a step late, giving a classic triplet shuffle. The maximum is 75%. The delay moves in whole clock pulses (24 per beat), so on 1/16 steps it changes in jumps of about 8%: small adjustments may sound the same.

**Chance** is set per step on the `prob` layer (see A melodic track), so a track can play a little differently each time round.

**Conditions.** Turn a step's chance past 100% to choose a condition instead. The step then plays on certain passes of the track: `1:2` on the first of every two passes, `2:2` on the second, and so on up to `8:8`. For example, `1:4` plays once every four passes. After those come `1st` (first pass only, useful for an intro) and `!1st` (every pass except the first).

On the `prob` layer, a condition appears as a stack of boxes with its pass filled: `1:4` has four boxes, with the bottom one filled. Passes count from the start (K14), so `1:2` always plays the first time round. A pattern switched in starts counting again. On a drums track, each hit has its own condition, set on the selected lane just like its chance.

![randomise's settings over the track's steps](images/screens/trellis-bank-random.svg)

**Randomise** lets trellis write a pattern for you or vary an existing one. Open the bank's settings and hold shift: K3 randomises the track and K2 clears it. On a drums track, both affect only the selected lane.

Page 3 of the settings chooses what randomise changes. It shows the track's steps as a strip along the bottom, with the playing step underlined, so you can see each result. The top line says how many steps are on, for example `9 on`.

| what     | randomise changes                                                      |
| -------- | ---------------------------------------------------------------------- |
| `steps`  | which steps are on, and on a melodic track gives them new notes        |
| `notes`  | melodic: only the notes, so a rhythm you like stays                    |
| `vel`    | the velocities (40–127); on a drums lane, the hits stay where they are |
| `gate`   | melodic: how long the notes last                                       |
| `chance` | each step's odds of playing (25, 50, 75 or 100%)                       |

`chance` sets how many steps each press affects: at 100% every step is rewritten; at 20%, about one in five. `dens` controls how busy the result is: the odds that a rewritten step comes out on.

New notes come from the track's scale, starting at its root in octave 3 and going up to `range` semitones above it (page 4). `leap` limits how far each new note can jump from the previous one, counted in notes of the scale. Use 1 or 2 for lines that walk up and down, or `any` to let them jump anywhere.

Clear turns every step off but keeps its note and velocity, so you can bring a step back as it was.

> **Tip:** set `chance` low, 20% or so, and randomise again and again: the line changes a few steps at a time instead of starting over.

#### Euclidean rhythms

![a drums lane as a Euclidean rhythm: 5 hits over 16 steps](images/screens/trellis-bank-euclid.svg)

A Euclidean rhythm spreads hits as evenly as possible over the track's steps. Many familiar rhythms emerge this way: 3 hits over 8 steps gives the tresillo (x..x..x.), 5 over 16 has a bossa nova feel, and 4 over 16 gives four on the floor.

Find it on page 5 of a melodic track's settings, or page 4 of a drums track's settings. `hits` sets the number of hits; `rotate` shifts the whole pattern later by that many steps. The steps are rewritten as you turn either setting, and the strip below shows the result. Any steps you change by hand afterwards stay as you set them until you turn `hits` or `rotate` again.

On a drums track, each lane has its own rhythm. Pick the lane with E3 on the same page (or E2 on the play screen) and build a beat lane by lane: try a kick of 4, a snare of 2 rotated by 4, and hats of 7. On a melodic track, the rhythm only turns steps on and off; their notes stay. The rhythms are saved with the preset.

#### Recording from a keyboard

You can play a melody or a beat into a track from a MIDI keyboard or pads connected to USB or TRS MIDI in, on any channel.

Press **K16** on a track's play screen to arm recording; it lights red. Press it again to disarm. In a slots bank, K16 still controls freeze. While the track is armed, you hear what you play on its channel, with its scale and transpose applied, just as the track will play it.

How the notes go in depends on whether the clock is running:

- **Clock stopped: step by step.** Each note goes into the step marked by a line above the columns (the top line shows, for example, `rec 3`), with the velocity you played. The mark moves on when you release the note, and the pages follow it. Shift + K16 leaves a rest; a slot key moves the mark to that step. If you play a chord, the last note held is kept, since a track plays one note at a time.
- **Clock playing: live.** Each note lands on the nearest step (the next one if you play after half a step). How long you hold the key sets its gate.

![the settings' last page: rec on replace, and where the notes go](images/screens/trellis-bank-rec.svg)

When recording live, the `rec` setting (the last page of the bank's settings) decides what happens to the notes already there:

- `dub` (overdub) keeps them and adds what you play.
- `repl` (replace) clears each step as the track reaches it during the first pass after you arm, unless you play into it. After that, it switches to `dub` so you can keep adding. The top line shows `repl` during the pass, then `dub`. To replace again, disarm and rearm. On a drums track, only the lane you're playing is cleared.
- `punch` (punch in) works like `repl`, but waits for you to start. The armed track plays untouched (the top line says `punch`) until your first note; the replacement pass starts there. You can arm it a bar early and come in when you're ready.

On a drums track, each note goes to the lane with the matching note number (the kit's notes are on settings page 2). That lane becomes the one shown. A note that no lane uses is only echoed.

#### Patterns

Each track holds eight patterns, P1 to P8. Use them for a verse and chorus, a beat and its fill, or variations to switch between as you play. A pattern contains the track's steps and length. Everything else—channel, scale, swing, kit, mute and level—belongs to the track and stays the same whichever pattern plays.

The top left of a track's play screen shows the pattern you're on (`P1 seq C`). Hold shift and turn **E3** to change it:

- **Clock stopped:** the pattern changes straight away. A pattern you haven't used starts with every step off and takes the length of the one you left. The top right says, for example, `P3 new`.
- **Clock playing:** the next pattern waits for the next bar line, then starts from step 1, so the change lands on the beat. While it waits, the top left shows both patterns (`P1>3`). Turn back to the playing pattern to cancel. If you stop the clock first, the queued pattern is the one you'll find.

Edits on the play screen and in the settings, as well as randomise, record and clear, all work on the current pattern.

**Copying a pattern.** To start a new pattern from an existing one, go to it and press shift + K2 (the top right says `copy P1`). Change patterns with shift + E3, then press shift + K3 to paste (`paste P2`). Pasting on another bank still copies the whole bank as before: the track, its settings and all eight patterns.

All of a track's patterns are saved with the preset, along with the one that's playing.

## The performance page

![the performance page: a cell per bank, B's beat at 80%, D muted](images/screens/trellis-perf.svg)

The performance page lets you play the whole preset from one screen. Open it with shift + K13; press the same combination again, or K1, to go back. The eight slot keys now represent banks A to H, in the same order as the cells on screen.

- **A track's key** mutes it or brings it back. A muted track keeps running silently, so it returns in time. Its cell is filled while it plays and reads `muted` when it doesn't; its key glows in the bank's colour and dims when muted.
- **A track's encoder** (above its key) sets its level from 0–100%, scaling its velocities. The bar in its cell shows the level.
- **A slots bank's key** mutes it too. Its LFOs and motions keep running silently, so they return in time, but their movements aren't sent until the bank is unmuted. You can still play it by hand: turning an encoder or pressing a key sends as usual. Its cell shows `moving` or `still` while it plays (nothing if the bank has neither), and `muted` when muted.

**Muting from the play screen.** Push E1 while holding shift to mute or unmute the current bank, whether it's a track or a slots bank, without leaving it. The top line says `muted` while it's muted.

**Switching together.** Hold shift and press several keys. They blink, but nothing changes until you release shift; then they all switch at once. You can drop the drums and bring in the bass on the same beat.

Mutes and levels are saved with the preset. The clock keys, freeze and the presets work as they do everywhere else.

K2 moves through the page's three layers: the mix described above, scenes and assign.

#### Scenes

![the scenes layer: S1 playing, with D muted; S2 with everything on](images/screens/trellis-perf-scenes.svg)

A scene is a snapshot of every track's pattern (see Patterns) and every bank's mute. Store a verse in one scene, a chorus in another and a breakdown in a third, then move through your song with the slot keys. There are 16 scenes, with eight on the keys at a time.

Press K2 once on the performance page to reach the scenes layer. The slot keys now represent S1 to S8. Turn **E1** for S9 to S16; the top left says `scene 1/2` or `scene 2/2`, and the keys and cells change with it:

- **Storing a scene.** Set up each track as you want it: choose its pattern with shift + E3 on its play screen, and its mute on the mix layer. Then hold shift and press a scene's key. The top right says, for example, `S1 set`.
- **Playing a scene.** Press its key. With the clock stopped, every track changes at once. While it's playing, the scene waits for the next bar line, with its key and cell blinking. Then every track changes together, each pattern starting from step 1. Press the key again before the bar to cancel.

Each cell shows the scene number and, below it, one character per bank from A to H: the pattern that bank plays, `m` if it's muted (including a slots bank), or a dot if it isn't a track. The scene you last played or stored is filled, and its key is bright. Stored scenes glow dim; empty ones stay dark and show a dash.

A scene doesn't change levels or other settings. A bank that wasn't a track when you stored the scene keeps its pattern and takes only its mute. Scenes are saved with the preset.

#### The song

![the song page: S1 for 4 bars, S2 for 2, S1 again, the third playing](images/screens/trellis-perf-song.svg)

The song plays your scenes in order, each for as many bars as you choose, then starts over. Build a song, turn it on and press K14 to play the arrangement.

On the scenes layer, press **K3** to open the song page; K1 takes you back to the scenes.

- **Adding a scene.** Press a scene's key to add it after the line under the cursor; the cursor moves to the new entry. The keys represent the page last shown on the scenes layer (S9 to S16 if you turned E1 there); E2 can reach any of the 16. A new entry lasts as long as the one before it, or 4 bars for the first.
- **Changing an entry.** **E1** moves the cursor, **E2** changes the scene and **E3** changes its length in bars (1–99). An entry with an empty scene shows a `?` and changes nothing when its turn comes.
- **Deleting.** Press **K2** to remove the entry under the cursor.
- **On and off.** **K3** turns the song on or off. The top right says `off` or `on`; while it plays, it shows the entry and bar (`3: 2/4` means entry 3, bar 2 of 4). A `>` marks the playing entry.

While the song is on, it follows the clock. K14 starts it from the top, and shift + K14 returns it to the top. When following a DAW, it picks up from the song position the DAW sends. If you turn the song on while the clock runs, it joins at the next bar line, at the entry containing that bar. You can still press a scene's key to jump to it; the song keeps counting and moves to its next entry when that one's turn comes.

The song is saved with the preset, along with whether it's on.

#### The assign layer

![the assign layer: four slots picked from bank A](images/screens/trellis-perf-assign.svg)

Press K2 again from scenes to open the assign layer; press it once more to return to the mix. Here you can build a bank of favourites: eight slots picked from any banks and played with the slot encoders and keys like any other bank.

To fill a position, push its encoder, then choose the bank with E1 (or none) and the slot with E2. The top line shows what's assigned: `B2 res`, for example, means bank B, slot 2, named res. Each column shows the slot's name, or its source (`B2`) if unnamed. An empty position shows a dash and does nothing.

These are the real slots, not copies. Turning one here moves it in its own bank too, and its LFO or motion keeps running as usual. Your selections are saved with the preset.

## The clock

#### Setup

![setup: bpm, clock and send](images/screens/trellis-setup.svg)

Shift + K15 opens setup. Its seven pages hold settings for achene rather than for a preset: the clock, sync jacks, MIDI thru, arpeggiator, incoming notes (the keys), screensaver and what moves while the clock is stopped. Use K2 and K3 to move between pages and K1 to leave.

Setup settings are stored separately from presets and saved two seconds after you stop changing them. You can edit them in greenhouse too: in the file list, open the **···** menu for `trellis.cfg` and choose **edit settings**. trellis uses what you save there at once.

The first page is the clock:

| setting | does                                                                                                            |
| ------- | --------------------------------------------------------------------------------------------------------------- |
| bpm     | the tempo, 40–300                                                                                               |
| clock   | `int`: trellis keeps time itself; `ext`: it follows a clock coming in; `usb`, `trs`, `sync`: only from there    |
| send    | where the internal clock sends MIDI start, clock and stop: `off`, `all` (USB and TRS), `usb` or `trs`           |
| beats   | beats in a bar, 2–12 (4 to start): K14's flash on the first beat, synced LFOs' bars and track lengths follow it |

**The internal clock.** achene's firmware keeps time, so the clock stays steady even when trellis is busy loading a preset or displaying a screen full of LFOs. K14 starts and stops it; use K13 to tap the tempo, which is calculated from your last four taps. Each tap briefly shows the tempo in the middle of the screen.

While the clock plays, shift + K14 starts again from the top. Synced LFOs and tracks return to their beginning, and a MIDI start goes out so anything trellis clocks starts over too. Sync out pulses with the clock trellis sends (see achene's manual, _Clock sync_).

**Following an external clock.** With `clock` set to `ext`, trellis follows MIDI clock coming in on USB, TRS MIDI in or the sync jack, including start and stop. If two clocks arrive at once—for example, a DAW on USB and a cable in sync in—choose `usb`, `trs` or `sync` to follow one and ignore the other. An inverted **E** appears next to the tempo; when no clock is arriving, the E is outlined and blinks.

trellis plays while the clock arrives. A clock without a start message, such as one from the sync jack, plays as soon as it arrives. trellis stops on a MIDI stop or when the clock stops coming. It keeps the last tempo, and synced LFOs continue at that tempo until the next start puts them back on the beat—or wait, if `stop` is set to `wait`.

K14 and K13 do nothing while following an external clock, except for shift + K14, which makes the next incoming clock step 1. This is handy with a sync input that never sends a start. If you start your DAW in the middle of a song, trellis follows it there: the song position from the DAW places tracks and synced LFOs where they'd be if they had played from the top.

#### When the clock stops

On setup page 7, `stop` (E2) controls what happens to things that move by themselves while the clock is stopped:

- `go on` (the default): LFOs, motions and the arpeggiator carry on, at the tempo where they follow it. This is useful for shaping a sound: you can hear the LFO while you tweak without pressing play.
- `wait`: they wait where they are, and nothing goes out until the clock plays again. You can stop to talk or change a cable without the synth changing; a stopped DAW transport receives no CCs, so armed automation isn't written over. The arp's note ends at the stop. When play starts, synced LFOs start from the beat and free ones continue from where they waited.

Either way, what you play yourself always goes out: encoder turns, key presses and a CC key's glide. The line under the boxes tells you which setting is active: `LFOs, motions, arp go on` or `LFOs, motions and arp wait`.

#### The sync jacks

![setup's second page: the sync jacks](images/screens/trellis-setup-sync.svg)

| setting | does                                                                                                           |
| ------- | -------------------------------------------------------------------------------------------------------------- |
| out     | how many pulses sync out sends per quarter note: 1, 2, 3, 4, 6, 8, 12 or 24                                    |
| width   | how long each pulse lasts, 1–100 ms                                                                            |
| follow  | which clock sync out pulses with: `auto` (a clock coming in, else trellis's own), `recv` (the one received), `sent`, or `off` |
| in      | how many pulses per quarter note sync in expects                                                               |

#### MIDI thru

![setup's third page: MIDI thru](images/screens/trellis-setup-thru.svg)

On setup's third page, you can pass MIDI arriving on one port straight to an output, alongside what trellis sends. Use this to let a DAW play a hardware synth through achene, or to send a keyboard on TRS into your DAW.

| setting | does                                                                       |
| ------- | -------------------------------------------------------------------------- |
| u>trs   | what comes in on USB goes out on TRS MIDI                                  |
| t>usb   | what comes in on TRS MIDI goes out on USB                                  |
| t>trs   | what comes in on TRS MIDI goes out on TRS too (achene between two devices) |
| clock   | MIDI clock, start, stop and song position pass through as well             |

The line under the boxes lists the active routes. A few things to watch for:

- Leave `clock` off when trellis sends its own clock, or the two clocks double up.
- The sync jack's clock is never passed on, and SysEx only passes from USB to TRS.
- With both `u>trs` and `t>usb` on, a device that echoes back what it gets makes a loop.
- Recording from a keyboard (see Sequencer banks) also echoes notes on the track's channel, so with thru on you may hear a note twice.

## The arpeggiator

![setup's fourth page: the arpeggiator, holding a chord](images/screens/trellis-setup-arp.svg)

The arpeggiator plays the notes you hold one after another, in time with the clock. Notes can come from a keyboard on USB or TRS MIDI in (any channel), note keys with `to` set to `arp`, or melodic tracks with `to` set to `arp` on their last settings page. A note key with a chord adds every note in the chord, so one key can give you a full arpeggio.

Set it up on pages 4 and 5 of setup. The line under the settings shows the notes it's holding.

| setting | does                                                                                      |
| ------- | ----------------------------------------------------------------------------------------- |
| arp     | turns it on or off (an `arp` key does the same)                                           |
| mode    | the order: `up`, `down`, `up-dn` (up and back down), `rand` (random), `order` (as played) |
| rate    | how often it plays a note: `1/4`, `1/8`, `1/8t`, `1/16`, `1/16t` or `1/32`                |
| oct     | how many octaves it climbs, 1–4                                                           |
| gate    | how long each note lasts, 5–100% of the rate                                              |
| latch   | keeps the notes playing after you let go (below)                                          |
| chan    | the MIDI channel it plays on, 1–16                                                        |
| port    | where it plays: `all` (USB and TRS), `usb` or `trs`                                       |

![setup's fifth page: gate, latch, channel and port](images/screens/trellis-setup-arp-2.svg)

Incoming notes play the arp when page 6 of setup sends them to `arp`, as it does by default (see The keys). Set them to `off` there and only the note keys play it.

The arp always plays on the clock's grid. With the clock playing, it starts on the beat. With the clock stopped, it keeps running at the tempo, so you can hold a chord and hear it without pressing play. If `stop` is set to `wait`, it waits for play instead. Each note keeps the velocity it was played with.

**Latch.** With `latch` on, notes keep playing after you let go. The next time you play with nothing held, the new notes replace them.

**From a track.** A melodic track sent to the arp plays nothing on its own channel. Each step's note goes into the arp for as long as its gate, and the arp plays it at its own rate, octaves and channel. Try a slow track (`1/4` steps and long gates) with `oct` at 2 or 3 to turn a line of root notes into runs. Send two or three tracks at once to build chords. While the arp is off, the track plays on its own channel as usual. When the clock stops, notes put in by tracks are released, even with latch on.

**Toggled note keys** (mode `tog`) work like a latch of their own: each press adds the key's notes or takes them out. Toggle a few keys to build a pattern, then take them out one by one.

Turning the arpeggiator off releases everything it holds, and note keys go back to playing their notes or chords directly. A track armed for recording gets incoming notes first; the arp receives them only when no track is armed.

## The keys

![setup page 6: split at C4, follow below, channel 2 above](images/screens/trellis-setup-keys.svg)

Page 6 of setup controls what happens to notes coming from a keyboard on USB or TRS, on any channel. You can split the keyboard in two and send each side somewhere different:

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

A track armed for recording still takes every note first, regardless of this page. For example, split at C3, set low to `follow` to steer the bass and lead with your left hand, and set high to the lead synth's channel so you can play over them.

## The screensaver

![the screensaver: plants climbing the lattice](images/screens/trellis-saver.svg)

When achene sits untouched for a while, trellis gives the screen a rest with a little garden. A lattice grows up the screen, as it does at start-up, and plants climb it. Then the lattice disappears and the plants sway on their own. Some have side branches or flowers along the stem; each ends in a flower, bud or sprig. About half a minute later, a new garden starts elsewhere on the screen, never quite the same. Moving the picture keeps any one part of the OLED from staying lit for too long, which wears it out.

![setup page 7: the screensaver's time, stop and listen](images/screens/trellis-setup-saver.svg)

On setup page 7, E1 sets how long achene waits: `off`, or 1, 2, 5 (the default), 10 or 30 minutes without an encoder or key being touched. Incoming notes don't count as a touch, so the screensaver can start while you play a track from a keyboard.

Everything else carries on underneath: tracks play, LFOs move, the keys stay lit and the clock keeps time. The first touch only wakes the screen. A key won't send its note or CC, and an encoder won't jump its value. Once the screen is back, play as usual.

## Presets

#### Presets

![presets: sixteen, the saved ones outlined](images/screens/trellis-presets.svg)

K15 opens the presets; press K15 again or K1 to go back. Turn E1 to choose one of sixteen presets (saved ones are outlined), press K2 to load it or K3 to save everything into it. Shift + K2 starts fresh from the defaults, and shift + K3 deletes the selected preset. The last preset you loaded or saved returns at power-up.

Each preset is a file on achene, named `pset_trellis_1.lua` and so on. You can edit the whole preset in **greenhouse**: every slot's encoder and key, the tracks and their steps, scenes, song and names. In greenhouse's file list, show the data files, open a preset's **···** menu and choose **edit preset**. See "trellis presets" in greenhouse's manual for more.

If you save over the preset trellis has loaded, achene plays it at once, in time; the screen says, for example, `loaded 3`. Unsaved changes made on achene are replaced by the greenhouse version. If you save under another number, it joins achene's preset list.

> **Tip:** save a preset before trying something new; K15, K2 brings it back.

#### The demos

achene comes with three presets to get you started, in slots 1 to 3. They're installed only where a preset number is free, so your own presets stay untouched. A firmware update puts back any demo you've deleted.

| preset | what it is |
| ------ | ---------- |
| 1 groove | A song in A minor: drums on channel 10 (bank B), a bass on 2 (C), a lead on 3 (D) and a pad on 4 (E). The song is on, so **K14** plays it through five scenes: intro, groove, full, a break and the peak. Bank A turns the bass synth's filter, envelope and drive; bank F the lead's and pad's effects, with an LFO on the lead's filter and a motion on the pad's. The drums' fills and the bass's turnarounds use trig conditions. |
| 2 drift | Generative, in D dorian: bells (channel 1, seven steps), a low line (2, eleven steps on quarter notes) and glass (3, triplets), with soft percussion on 10 (twelve steps), so it never quite repeats. Chances and conditions thin it out; bank A's slow LFOs move the filters, the pans and a reverb. Its scenes bring the voices in one by one. |
| 3 controller | No sequencer: a set of layouts for playing other gear. A: a synth's sound on the encoders, and chords on the keys (C, Am, F, G, Em, Dm, G7, Cmaj7). B: volume on channels 1–8, a key to mute each. C: pan, the keys stepping left, centre, right. D: reverb and chorus sends. E: drum pads on channel 10. F: bend, pressure, the mod wheel with an LFO, expression with a motion; keys for the tempo (90, 120, down, up) and the arp. G: program changes 0–7. |

Change them to suit your gear and save over them. greenhouse's editor lets you see each one in full.

## MIDI in

- **CCs follow.** An incoming CC moves every slot in every bank that sends that CC on that channel. The encoder jumps to the new value without sending it back, and toggle and stepped keys follow too. This lets a DAW or synth show its state on trellis.
- **Ext CC.** An encoder's `ext cc` setting (on its last edit page) lets another controller play it. That CC, on any channel, moves the slot as if you turned it; the slot sends its own CC, gliding if it has a `time`. A fader box can drive any slot this way, whatever the slot sends.
- **Notes** go first to a track armed for recording. Otherwise, page 6 of setup routes them to the arpeggiator, following tracks, nowhere, or out on a channel. Each side of a split can have its own route (see The keys).
- **Clock.** With `clock` set to `ext`, incoming MIDI clock, start, stop and song position drive trellis's clock. With `usb`, `trs` or `sync` selected, only messages from that source do.
- **Listening to one port.** On setup page 7, `listen` (E3) controls where notes and CCs come from. `any` accepts both USB and TRS; `usb` or `trs` accepts just that port. This is useful if a DAW echoes what trellis sends while you play a keyboard on TRS: the echo won't record or play the arp twice.

## Map

This map shows every page of trellis and the key that takes you there, with the play screen in the middle. K1 always takes you back. Each page appears full size in its chapter. You can also print [the cheat sheet](trellis-cheatsheet.pdf), which puts this map and the quick reference together beside your achene.

<!-- wide -->

![trellis's map: every page, and the keys between them](images/trellis-map.svg)

## Quick reference

| page                | E1–E4                                               | K1   | K2         | K3      | K15              | with shift (K4)                                                                 |
| ------------------- | --------------------------------------------------- | ---- | ---------- | ------- | ---------------- | ------------------------------------------------------------------------------- |
| play                | E1 bank; E3 / E4 the slot touched's CC / key number | edit | slot left  | slot right | presets          | K1 panic, K2/K3 copy/paste the bank, K13 performance, K15 setup, slot key: bank |
| play, a track       | bank, transpose (drums: lane), layer, length        | edit | page back  | page on | presets          | as play; E2 rotate, E3 pattern, E4 a bar more, E4 pushed: double; K2/K3 copy/paste the pattern; encoders by an octave |
| edit                | the settings over them                              | back | page back  | page on | key / encoder    | K1 name, K2/K3 copy/paste the slot, E1–E4 by 10, K15 the bank's settings        |
| the bank's settings | its settings                                        | back | page back  | page on | back to the slot | K1 name the bank, K2 clear, K3 randomise                                        |
| performance         | assign: E1 bank, E2 slot                            | back | next layer | song    |                  | mix: slot keys queue, switching on release; scenes: slot key stores             |
| name                | E1 cursor, E2 letter                                | done | delete     | space   | slot / bank      | K2 clear                                                                        |
| presets             | E1 picks                                            | back | load       | save    | back             | K2 init, K3 delete                                                              |
| setup               | its settings                                        | back | page back  | page on | back             |                                                                                 |

| anywhere               | does                                    |
| ---------------------- | --------------------------------------- |
| K14 / shift + K14      | play / stop; back to step 1             |
| K13 / shift + K13      | tap tempo; the performance page         |
| K16, held              | freeze                                  |
| K16, in a track        | record from a keyboard                  |
| shift + E1 pushed      | mute the bank shown, or bring it back   |
| E4 pushed + K2 / K3    | in a track: copy / paste the bar shown  |
| an arp key             | the arpeggiator (or its latch) on / off |
| a mod key              | LFO on / off; hold and turn: record     |
| a slot key, in a track | its step on / off; held + another: copy |
| E1 + E8, held a second | back to the launcher                    |
