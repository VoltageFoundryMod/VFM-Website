# achene

_Everything inside. Control your music._

achene is a MIDI controller you can make your own. It has 12 encoders, 16 lit keys and a screen, plus USB, MIDI and clock sync connections. It's compact enough for a desk and also fits in a Eurorack case.

Small scripts stored on achene decide what the controls do. Once it's set up, you can play your instruments without a computer or a driver. Want a different setup? Load another script and keep playing.

## Foreword

Why "achene"? An achene is a small, dry fruit that holds one seed and doesn't split open. On a dandelion, it's the little seed-like fruit at the bottom of each parachute, or pappus, which carries it away on the wind.

At glassgarden<span style='color: #d9a441;'>.</span> and Voltage Foundry Modular, we love the ways nature can inspire the instruments we make. The name felt right for a few reasons:

- **Everything stays inside.** Like the seed inside an achene, your scripts stay on the device. Once set up, it can play without a computer or driver.
- **It carries music elsewhere.** Just as the pappus carries a seed to new ground, achene sends what you play over USB, MIDI and clock to your synths, norns or Eurorack. It doesn't make sound itself; it helps bring your other instruments to life.
- **It's part of a garden.** Scripts grow in greenhouse, blocks come together in graft, and the grid is parterre (a formal garden bed). achene is the seed you plant in your setup.
- **It leaves room to grow.** From a simple controller to generative patterns, achene gives your musical ideas space to develop.

Let curiosity guide you as you program achene. We hope it helps bring your ideas to life and inspires a few new ones along the way.

![a terrarium](images/terrarium.webp)

Happy planting!\
Carlos E.\
Founder and creator of glassgarden<span style='color: #d9a441;'>.</span> / Voltage Foundry Modular

![achene](images/achene.svg)

## At a glance

| part     |                                                                                                                                     |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Controls | 12 encoders with push (2×4 for parameters, 4 for navigation); 16 mechanical MX-style keys on hot-swap sockets, each with an RGB LED |
| Screen   | 2.42" 128×64 OLED                                                                                                                   |
| MIDI     | USB (class compliant, no driver); 3.5 mm TRS in and out                                                                             |
| Sync     | 3.5 mm clock in (±12 V tolerant) and out (5 V), to and from MIDI clock                                                              |
| Size     | Eurorack 3U, 40 HP compatible, mounted on a desktop case or a rack panel, with optional 12 V rack power                             |
| Brain    | Raspberry Pi Pico 2 or Pico 2 W                                                                                                     |
| Firmware | monome's [iii](https://monome.org/docs/iii/) core: Lua scripts on the device                                                        |

## The panel

![achene's panel, with each control named](images/achene-panel.svg)

- **Connections:** MIDI in and out (3.5 mm TRS), sync in and out, and USB-C. In a rack, they're on the front panel; in the desktop case, they're on the back.
- **Left block:** four encoders (E1–E4) above the screen and four keys (K1–K4) below it, generally used for navigation.
- **Right block:** eight encoders in two rows (E5–E12), ten keys below them (K5–K14), and K15 and K16 beside the encoders, generally used for playing.

You can push every encoder as well as turn it, and each key has a coloured light underneath. The script you're running decides what they do, so you can change their roles to suit your setup.

## How it works

achene runs monome's **iii**, a small system for running scripts written in Lua. Each script decides what the encoders, keys and lights do, and what appears on the screen. One might turn achene into a straightforward MIDI controller, another into a controller for a norns script, and another into a sequencer.

You can keep several scripts on achene and switch between them whenever you like. You can also choose one to run automatically at power-up.

Use **[greenhouse](https://greenhouse.vfmod.com)** to manage your scripts over USB, in Chrome, Edge or Opera. With it you can:

- talk to achene live through the console;
- upload, download and organise scripts;
- write your own in an editor that completes achene's functions as you type;
- see and play achene's panel on your screen;
- build a script without writing code in **graft**, by connecting blocks for encoders, keys, LFOs, sequencers, MIDI and the screen.

greenhouse has [its own manual](https://vfmod.com/greenhouse/), which also covers the other devices it works with. You'll find it at the end of the printed version of this manual.

## Getting started

achene comes with scripts already installed (see [The scripts that come with it](#the-scripts-that-come-with-it)). When you power it up, the logo grows on the screen, followed by the launcher menu. Connect a synth, pick `trellis` or `generic`, and play. To start a script automatically each time, highlight it in the launcher and turn **E2** clockwise.

To manage its scripts from your computer:

1. **Connect achene.** Plug it into your computer with a USB cable. It appears as a MIDI device and as a serial port, which greenhouse uses. You don't need a driver.
2. **Open greenhouse.** Go to [greenhouse.vfmod.com](https://greenhouse.vfmod.com) and press **connect**. When your browser asks for permission to use the device, allow it.
3. **Run a script.** Pick a script from the file list and press **run**. To add one, drop a `.lua` file onto the console. You can also open **graft**, load an example and press **run**.
4. **Choose a start-up script.** In the file list, open a script's **⋯** menu and pick **first**. From then on, achene will run it after the logo. You can also do this with `first("name.lua")` in the console, or with E2 in the launcher.

![using greenhouse to set script as first](images/greenhouse-first.png)

## Powering up

Plug achene into your computer for USB power. To play without a computer, use a phone charger or USB power bank and connect your synth to MIDI out. If a USB port can't supply enough power—as can happen with some tablets and hosts—use a powered USB hub. In a rack, you can also power achene from the rack's 12 V supply.

## The scripts that come with it

| script        | what it does                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------- |
| launcher      | a menu of the scripts and patches on achene, built in: it's always there                       |
| `generic.lua` | a plain MIDI controller: encoders as relative CCs (norns, DAWs), notes on the keys, CC toggles |
| `trellis.lua` | eight banks of encoder + key slots set up on achene, with LFOs, motions, a clock and presets   |
| `opxy.lua`    | hands-on control of the teenage engineering OP-XY: mixer, sound pages, scenes and transport    |

You'll also find two built-in tools on the launcher's **tools** page, separate from your scripts. **test** checks every encoder, key and LED, as well as the screen, sync and MIDI in. **cv_cal** calibrates the Eurorack expander's CV outputs using a voltmeter.

> **Note:** More scripts for DAWs and other MIDI gear are on the way. Keep an eye on the website.

### The launcher

The launcher lists the scripts and graft patches on achene. It's built in, so it's still there if you delete or break a script. It appears after the logo at power-up (unless you've set a start-up script), when you hold **E1 and E8** for a second, and whenever nothing else is running.

![the launcher: the list on the screen, a key lit per line](images/launcher.svg)

| control | does                                                                            |
| ------- | ------------------------------------------------------------------------------- |
| E1      | moves through the list                                                          |
| E1 push | runs the highlighted script                                                     |
| E2      | clockwise: the highlighted script starts at power-up; anticlockwise: it doesn't |
| K1–K16  | runs the script on that line (the number left of its name)                      |

Each line has a corresponding lit key: blue for a script, green for a graft patch, and amber for the start-up script, which is also marked with a play sign; a patch has a diamond. A script's version shows on the right of its line, and when the list is longer than the screen, a bar on the right edge shows where you are. The highlighted item is brighter, and its short description appears below the list, sliding along when it's too long to fit.

The list keeps up with achene's files: a script you upload, update or delete from greenhouse while the launcher is open shows within a second.

![the launcher left alone: seeds drifting](images/screens/launcher-idle.svg)

Left alone for a minute and a half, the launcher lets achene's seeds drift across the screen and the keys breathe slowly, which also spares the screen from burn-in. Touch anything to bring the list back; that first touch does nothing else.

**Tools.** Select **tools >** at the end of the list to open achene's built-in **test** and **cv_cal** tools. Run them just like scripts, and select **< back**, the first line (K1), to return to your scripts. Like the launcher, the tools are built in rather than stored as files, so they don't crowd your script list and can't be deleted. Their keys are purple; the keys for **tools >** and **< back** are dim white.

**Starting straight into a script.** Highlight it in the launcher and turn E2 clockwise, or make it **first** in greenhouse. Both change the same setting. achene will then run it after the logo. To pick another script, hold **E1 and E8** for a second to return to the launcher. If the start-up script can't run—for example, if it was deleted or has an error—the launcher appears instead.

### generic: a MIDI controller

`generic.lua` gives you a straightforward controller for norns, a DAW or a synth. The encoders send CCs, the 2×5 block plays notes, and the surrounding keys work as on/off switches.

![generic: the last control on the screen, the encoders and the toggles under it](images/generic.svg)

| control         | sends (channel 1)                             |
| --------------- | --------------------------------------------- |
| E1–E12, turned  | CC 16–27, relative by default (below)         |
| E1–E12, pushed  | CC 32–43: 127 pressed, 0 released             |
| K5–K14          | notes from C3 (48), lit while held            |
| K1–K4, K15, K16 | toggle CC 64–69 (127 on, 0 off), lit while on |

The screen shows the last control you touched, its CC or note, and its value. Below that are bars for the encoders in panel order (E1–E4, E5–E8, E9–E12), followed by the toggles. A toggle that's on is shown inverted. Incoming CCs on the toggles' numbers switch them too, so a host can light them.

**Relative encoders.** By default, each detent sends one message: 65 when turned up, or 63 when turned down. This way, the value won't jump if it was changed somewhere else. In norns PMAP, turn **accum** on to read it; Ableton calls this mode "binary offset", and Bitwig calls it "relative 2". You can choose other modes in the settings.

**Settings** are at the top of the script. You can also change them from greenhouse's console while the script runs, for example with `cfg.ch = 2`:

| setting     | default    | what                                                                                                                    |
| ----------- | ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| `ch`        | `1`        | MIDI channel, 1–16                                                                                                      |
| `enc_cc`    | `16`       | E1's CC; E2 sends the next, and so on                                                                                   |
| `enc_mode`  | `"offset"` | `"offset"` (64 ± 1), `"twos"` (1 up, 127 down), `"signed"` (1 up, 65 down), `"absolute"` (a value 0–127 kept on achene) |
| `push_cc`   | `32`       | E1's push CC                                                                                                            |
| `note_base` | `48`       | K5's note (48 = C3)                                                                                                     |
| `velocity`  | `100`      | the notes' velocity                                                                                                     |
| `toggle_cc` | `64`       | K1's toggle CC; K2–K4, K15, K16 send the next five                                                                      |

In `"absolute"` mode, the bars show each encoder's value. Incoming CCs on the encoders' numbers update those values, so achene follows changes made on the host.

greenhouse's manual explains how to edit a script and save your own version.

### trellis: eight banks you set up on achene

`trellis.lua` turns achene into a controller and sequencer you can set up without a computer. It has eight banks of eight slots. Each slot pairs an encoder from E5–E12 with the key below it and can send CCs, pitch bend, pressure, notes or program changes.

You can add an LFO or a hand-recorded motion to any encoder, and turn any bank into a melodic or drum step sequencer. Tracks can follow one another—for example, a bass line can steer a lead. There's also an arpeggiator you can play from a keyboard, the note keys or the tracks themselves, plus a clock with tap tempo and 16 presets.

![trellis: the play screen, the slots' keys lit](images/trellis.svg)

For details, see the [trellis manual](Trellis.md), also available as `trellis-manual.pdf`.

### opxy: the OP-XY at your fingertips

`opxy.lua` gives the teenage engineering OP-XY a control surface: a mixer with a strip for each track, the sound of the selected track on eight encoders, and tempo, groove, EQ, scenes and transport, with no menus in between. It sends the MIDI CCs the OP-XY already listens to, so there's nothing to map.

**Setting up.** Connect achene to the OP-XY's USB-C port: the OP-XY powers it. On the OP-XY, open **com → M2 (midi) → devices**, select achene and turn on receiving **other**. Turn on sending **clock** too: achene then follows its transport and shows its bar and beat. The script expects the OP-XY's default channels, track *n* on channel *n*.

| control       | does                                                                                     |
| ------------- | ---------------------------------------------------------------------------------------- |
| E1–E4         | the selected track's four knobs, in the OP-XY's order                                    |
| E5–E12        | the page's eight parameters (below)                                                      |
| K1            | **mix**; again: the next parameter (volume, pan, FX I, FX II); with shift, the one before |
| K2            | **sound**; again: the next page (filter, amp, mod); with shift, the one before            |
| K3            | **global**                                                                               |
| K4            | shift, held: encoders turn 8 steps a detent                                              |
| K13           | tracks 1–8 or the aux tracks 9–16 (lit amber); with shift, follow on or off               |
| K14           | play / stop, lit green, flashing on the beat; with shift, stop                           |
| K15 / K16     | previous / next scene; shift + K15: scenes change at the next bar or at once             |

**mix.** The eight encoders set one parameter of eight tracks: E5–E8 are tracks 1–4, E9–E12 tracks 5–8. Turning one selects its track, on the OP-XY too. The keys under them mute and unmute their track. A playing track's key glows in the track's colour, brighter the louder it is, and a muted one goes dark. Shift and a key solos that track; do it again to bring the mutes back as they were. Push an encoder to select its track.

**sound.** Eight parameters of the selected track. Pick the track with K5–K12. **filter**: cutoff, resonance, envelope amount and key tracking, then the filter envelope's attack, decay, sustain and release. **amp**: the amp envelope, then engine volume, portamento, pan and volume. **mod**: the LFO's speed, amount, destination and envelope, then the FX I, FX II, tape and external sends. On the aux tracks, cutoff and key tracking become the high-pass and low-pass filters. Push an encoder to centre pan.

**global.** E5 tempo (push it to tap the tempo), E6 groove, E7 a scene (push it to go there), E8 the selected track, E9–E11 the EQ's low, mid and high, E12 whose clock leads (below). Push groove or an EQ band to centre it. K5–K12 go to scenes 1–8, or 9–16 with shift. The tempo moves in steps of about 1.4 BPM, the finest the OP-XY takes over MIDI, so it shows a decimal: 120.9, 122.3.

**The screen** shows the selected track's four knobs at the top, the track and page under them, and a cell for each of E5–E12 laid out as the encoders are, with its value and a bar. Each turn shows the parameter and its value big for a moment. The top right corner shows the scene and, while the OP-XY plays, the bar and beat.

**Values achene doesn't know.** The OP-XY doesn't send its values, and MIDI can't ask for them, so a value shows `--` until you set it from achene, and its first turn starts from the middle. achene remembers the values it knows, also after you turn it off. After loading a preset on a track, select the track, hold shift and press K16: the first turns of each of its values then send nothing, the popup says `match`, you turn until achene's value matches the one on the OP-XY's screen, and a second and a half after you stop, achene takes it, so nothing jumps.

<!-- to check on an OP-XY: how it shows pan, groove and EQ (achene: around their centre, in CC steps), EQ's centre (64 assumed), whether CC 29 portamento is a switch; with achene's clock: that it follows clock over USB and starts and stops on MIDI start and stop -->

**achene as the clock.** Turn E12 on the global page clockwise to `ach`: achene sends MIDI clock and the OP-XY follows it, at any tempo. E5 then sets the tempo 1 BPM a detent, or 0.1 with shift held (the other way round from the other encoders, where shift is coarse), and tapping sets it to the tenth. K14 sends MIDI start and stop, and the sync out jack follows the same clock, so modular gear plays along. On the OP-XY, turn on **clock** receiving for achene and its clock sending off. While it follows achene, the OP-XY's own tempo is set aside. Turn E12 back to `xy` to give the OP-XY its clock again.

The page, the tracks shown, the selected track, follow, the scene timing, the clock and achene's tempo are kept for next time. At the start, eight faders rise on the screen; any touch skips them.

![opxy: the mix page, the tracks' keys lit in their colours](images/opxy.svg)

For details, see the [opxy manual](Opxy.md), also available as `opxy-manual.pdf`.

### test: the hardware check

Find **test** on the launcher's tools page. It's useful for checking a build: each encoder shows its value on the screen and sends CC 1–12 on channel 1. Push an encoder to reset its value to 64. Each key lights while held and plays a note, starting at C4 (60).

## MIDI

**USB.** achene is a class-compliant USB MIDI device, so computers, norns, iPads and USB hosts recognise it without a driver.

**TRS out.** MIDI messages a script sends over USB also go out through the 3.5 mm TRS MIDI out jack, so achene can play synths without a computer. The jack uses Type A, the common standard. For Type B gear, use a Type B adapter or swap the two solder jumpers JP1 and JP2 on the board.

**TRS in.** The MIDI in jack accepts both Type A and Type B devices without changing any jumpers. Messages reach scripts just like USB MIDI does (see `event_midi` below), so a script can follow a keyboard or sequencer connected either way. MIDI clock from either connection drives sync out (see the next section), and SysEx messages arrive whole from either.

**With norns.** Plug achene into a norns USB port and select it under **SYSTEM > DEVICES > MIDI**. Run `generic.lua` on achene. On norns, go to **PARAMETERS > MAP**, turn **accum** on for the parameter you want to map, and turn your chosen encoder. For a more personal setup, write an achene script in Lua or graft, arrange the controls and screen as you like, and map those controls.

## Clock sync

The two 3.5 mm sync jacks translate between MIDI clock and analog clock in both directions. The default settings work without any setup:

- **Sync out** sends 5 V pulses, 15 ms long, twice per quarter note. That's Korg's sync format, used by Volcas and Pocket Operators. It follows an incoming clock from USB, TRS in or sync in while one is arriving; otherwise, it follows the clock sent by the script. Start restarts the count and Stop holds the pulses, so a Volca can start and stop with your DAW.
- **Sync in** accepts pulses from Eurorack, a Volca or a Pocket Operator. It tolerates ±12 V and switches at about 1.3 V, so both 3.3 V and 5 V clocks work. With nothing plugged in, it reads as no clock. achene converts the pulses to MIDI clock for scripts, filling in clocks between pulses to make 24 per quarter note. That means a script, or graft's **clock in** block, can follow an analog clock just as it follows MIDI.

| to                                  | plug                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------- |
| clock a Volca from a DAW or norns   | achene into the computer or norns over USB, the Volca into sync out        |
| clock achene's script from Eurorack | the modular's clock into sync in                                           |
| clock a Volca from Eurorack         | the modular's clock into sync in, the Volca into sync out                  |
| clock everything from achene        | a script that runs achene's clock: USB, TRS out and sync out all follow it |

Two pulses per quarter note suits Volcas and Pocket Operators; many Eurorack clocks send four (sixteenths). Scripts can change the pulses per quarter note (1, 2, 3, 4, 6, 8, 12 or 24) and the pulse length for each jack using `sync_out_config` and `sync_in_config` below. The defaults return at power-up.

## Writing your own scripts

_This chapter is for anyone who wants to write their own scripts. You don't need it to play._

A script is a Lua file that tells achene how to respond to its controls and what to show on the screen and key lights. You can write one in greenhouse's editor, which highlights code and completes achene's functions as you type, or use an editor of your own. Send it to achene with **upload**. Prefer not to code? Build a script by connecting blocks in graft instead.

For a list of functions in greenhouse, type `help()` in the console or press **Reference** at the top right.

This chapter covers the essentials. The [developer's guide](API.md) has every call, a template, recipes, the rules scripts must follow, and instructions for testing on a computer. You can also give the guide to an AI assistant and ask it to help write a script.

Here's a small script to start with. E5 sends a CC and shows its value; each key plays a note and lights up while held:

```lua
-- hello.lua: E5 sends a CC and shows it, the keys play a note and light up
local value = 64

local function redraw()
  screen_clear()
  screen_text(0, 0, "hello")
  screen_line(0, 9, 127, 9, 1)
  screen_text(0, 16, "E5: " .. value)
  screen_refresh()
end

function event_enc(n, d)
  if n ~= 5 then return end
  value = clamp(value + d, 0, 127)
  midi_cc(1, value, 1)
  redraw()
end

function event_key(n, z)
  if z == 1 then
    key_led(n, 255, 120, 0)
    midi_note_on(60, 100, 1)
  else
    key_led(n, 0, 0, 0)
    midi_note_off(60, 0, 1)
  end
  key_led_refresh()
end

redraw()
```

Encoders and keys are numbered as shown on the [panel](#the-panel): E1–E12 and K1–K16. Screen coordinates start at 0 in the top-left corner.

### Events

Define a function with one of these names, and achene calls it when the corresponding event happens:

| event                          | called when                                                                                                                                                       |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `event_enc(n, d)`              | encoder `n` turns `d` detents (positive clockwise); a fast spin comes as one call with a bigger `d`                                                               |
| `event_enc_key(n, z)`          | encoder `n` is pushed (`z` = 1) or released (`z` = 0)                                                                                                             |
| `event_key(n, z)`              | key `n` is pressed (1) or released (0)                                                                                                                            |
| `event_midi(b1, b2, b3, port)` | a MIDI message arrives, as its three bytes, with the port it came from: `"usb"`, `"trs"`, `"sync"` (MIDI clock from sync in) or `"internal"` (achene's own clock) |
| `event_sysex(bytes, port)`     | a whole SysEx message arrives (up to 1024 bytes), as a string                                                                                                     |
| `event_transport(state, port)` | a start, stop or continue arrives: `state` is `"start"`, `"stop"` or `"continue"`                                                                                 |
| `event_sync()`                 | a pulse arrives at sync in                                                                                                                                        |

### Key LEDs

Each key has a coloured light underneath:

| function               | does                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------- |
| `key_led(n, r, g, b)`  | sets key `n`'s colour, each 0–255                                                         |
| `key_led_all(r, g, b)` | sets every key                                                                            |
| `key_led_get(n)`       | key `n`'s colour, as three values: `r, g, b`                                              |
| `key_led_refresh()`    | shows the changes: call it once after setting a batch                                     |
| `key_led_budget(mA)`   | caps the LEDs' total current (250 mA by default, 400 at most), dimming all of them evenly |

### The screen

The screen is 128 × 64 pixels. Drawing goes into a buffer and appears on the screen when you call `screen_refresh()`. A colour `c` is 1 (lit), 0 (dark) or −1 (inverted).

| function                                  | does                                                                    |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| `screen_clear()`                          | clears everything                                                       |
| `screen_pixel(x, y, c)`                   | one pixel                                                               |
| `screen_line(x0, y0, x1, y1, c)`          | a line                                                                  |
| `screen_rect(x, y, w, h, c, fill)`        | a rectangle, outlined or filled                                         |
| `screen_circle(x, y, r, c, fill)`         | a circle, outlined or filled                                            |
| `screen_bitmap(x, y, w, h, bits, c)`      | a 1-bit image, as Adafruit GFX's `drawBitmap` takes it                  |
| `screen_text(x, y, s, c)`                 | text, from `y` down; returns the `x` after it                           |
| `screen_text_width(s)`                    | how wide `s` is, to centre or right-align it                            |
| `screen_refresh()`                        | shows what was drawn                                                    |
| `screen_font(n, scale)`                   | 1: norns' font (the default), 2: a fixed 5×7; scale 1–4 for bigger text |
| `screen_contrast(v)`, `screen_invert(on)` | brightness 0–255; dark on light instead                                 |

Text uses the equivalent of norns' font, so a page looks as it does on norns. Each line is 8 pixels tall: text at `y` = 0, 8, 16… sits on whole rows. When porting from norns, `screen.move(x, y)` followed by `screen.text(s)` becomes `screen_text(x, y - 6, s)`.

### MIDI, time and memory

These functions come from iii, as on any iii device; achene adds ports and SysEx. The [developer's guide](API.md) lists every call.

| function                                                  | does                                                                              |
| --------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `midi_note_on(note, vel, ch, port)`, `midi_note_off(...)` | notes; every MIDI call sends to USB and TRS, or only to `port` (`"usb"`, `"trs"`) |
| `midi_cc(cc, val, ch, port)`                              | a control change                                                                  |
| `midi_out(msg, port)`                                     | any message, as a table: `{type = "cc", cc = 1, val = 64, ch = 1}`                |
| `midi_sysex(bytes, port)`                                 | a SysEx message, as a string from F0 to F7                                        |
| `midi_dest(port)`                                         | where messages go when a call names no port: `"usb"`, `"trs"` or `"all"`          |
| `metro.init(f, seconds)`, `m:start()`, `m:stop()`         | calls `f` at a steady rate: redraws, sequencers                                   |
| `pset_init(name)`, `pset_write(i, t)`, `pset_read(i)`     | saves and loads tables on achene                                                  |
| `clamp`, `wrap`, `round`, `linlin`                        | number helpers                                                                    |

### Clock sync

| function                            | does                                                                                                                                                                                                                                         |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `clock_internal(bpm, port)`         | makes achene the clock: MIDI clock at `bpm` (20–300), timed so a busy script doesn't delay it, to every port or to `port`; `false` stops it. The script gets each tick in `event_midi`, from `"internal"`                                    |
| `clock_bpm()`                       | the tempo of the clock coming in, and its port; nothing when none is                                                                                                                                                                         |
| `sync_out_config(ppqn, ms, follow)` | sync out: pulses per quarter note (2), pulse length in ms (15), and the clock it follows: `"auto"` (the default, as above), `"received"`, `"sent"` or `"off"`. Leave out what stays as it is; with no arguments it only returns the settings |
| `sync_in_config(ppqn, clock)`       | sync in: pulses per quarter note of the clock plugged in (2), and whether its pulses become MIDI clock (`true`)                                                                                                                              |
| `sync_pulse()`                      | one pulse at sync out, now, whatever it follows                                                                                                                                                                                              |

### ii

achene leads the ii bus on its J2 header. This is the I²C bus used by Teletype and crow, and it lets a script play ii followers such as Just Friends, TXo and ER-301. Connect J2 to the modules' ii headers with a 3-wire ii cable, making sure GND goes to GND. achene's pull-ups suit a bus with no other leader; if a Teletype or crow is also on the bus, cut the JP8 and JP9 bridges.

| function                     | does                                                                                   |
| ---------------------------- | -------------------------------------------------------------------------------------- |
| `ii = require("lib_ii.lua")` | the modules by name: `ii.jf.play_note(0, 5)`, `ii.txo.cv(1, 2.5)`, `ii.er301.tr(1, 1)` |
| `ii_tx(addr, bytes)`         | a message to any module, as its bytes                                                  |
| `ii_query(addr, bytes, n)`   | a question; the answer arrives in `event_ii(addr, cmd, answer)`                        |

### CV and gates

The optional Eurorack expander adds 8 CV outputs (−5 to 5 V, 1 V per octave) and 8 gates. A second expander on the same ribbon adds 8 more of each.

First, tell achene what you have from greenhouse's console. It remembers the setting: use `cv_config(1)` for one expander or `cv_config(2)` for two.

Next, calibrate the outputs with a voltmeter:

1. Run **cv_cal** from the launcher's tools page and use E1 to choose an output.
2. Connect the meter's red lead to that output and its black lead to ground.
3. Press K4 to start. The tool sets the output to 0 V. Enter the meter reading with E3 (10 mV steps) and E4 (0.1 mV steps), then press K4.
4. The tool sets the output to 4 V. Enter that reading and press K4 to save the calibration.
5. Press K4 for the next output and repeat for each one.

To clear an output's calibration, select it with E1 and press K1 on the first page.

| function                   | does                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `cv(n, volts)`             | CV output `n` to `volts`, −5 to 5, gliding at its slew; `cv(n)` gives where it is now |
| `cv_slew(n, ms)`           | how long a change of CV `n` takes, 0 (at once) to 60 000 ms                           |
| `gate(n, on)`              | gate output `n` high (`true`) or low (`false`)                                        |
| `cv_config(units, dac)`    | the expanders there (0, 1 or 2) and their DAC (`"ad5676"`, or `"dac80508"` for TI's)  |
| `cv_cal(n, offset, scale)` | output `n`'s calibration, as the cv_cal tool saves it; `cv_cal(n, false)` clears it   |

### Tools for testing

| function                                              | does                                                        |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| `ach_enc(n, d)`, `ach_enc_key(n, z)`, `ach_key(n, z)` | play a control from the console, without touching it        |
| `ach_inputs()`                                        | prints the raw state of every contact, for checking a build |
| `ach_home()`                                          | goes home, as E1 + E8 does                                  |
| `ach_launcher()`                                      | opens the launcher                                          |
| `ach_read_head(name, n)`                              | a file's first n bytes (up to 1024), without reading it all |
| `enc_count()`, `key_count()`                          | how many encoders and keys achene has: 12 and 16            |

## Keys at power-up and going home

| hold                      | does                                                                     |
| ------------------------- | ------------------------------------------------------------------------ |
| K1 while plugging in      | a clean boot: the start-up script is skipped, and the launcher shows     |
| K1 + K4 while plugging in | the USB bootloader, for a firmware update                                |
| E1 + E8 pushed, for 1 s   | from any script: home. All notes off on every channel, then the launcher |

If the screen says **no script running**, greenhouse deliberately stopped the script. Press any key to open the launcher. If something else stops a script—for example, an upload that needs its memory—the launcher opens on its own.

## Updating the firmware

greenhouse checks for firmware updates. When a newer version is available, **device ▾ → firmware** lets you know and offers the right file for your achene, along with these steps:

1. Hold K1 + K4 while plugging achene in. It appears as a drive called `RP2350`.
2. Drag the new `.uf2` file onto the drive. achene restarts on its own.

Your scripts are kept.

## Building one

achene is open hardware. You'll find the KiCad PCB, panel, case and firmware in its [repository](https://github.com/VoltageFoundryMod/achene). JLCPCB assembles the PCB's SMD parts on one side; the through-hole parts (encoders, key sockets, jacks and screen) are soldered by hand. Parts cost about US$45–65 per unit. The [assembly guide](https://github.com/VoltageFoundryMod/achene/blob/main/docs/manual/Assembly.md) takes you through the build.

<!-- greenhouse's manual, written once in its repo and shared with parterre:
the PDF pulls it in here, leaving out the grid's parts. -->

<!-- include: ../../../greenhouse/docs/manual/Manual.md without=grid -->
