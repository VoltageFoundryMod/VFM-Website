# achene

_Everything inside. Control your music._

achene is a MIDI controller you can make your own: 12 encoders, 16 lit keys and a screen, with USB, MIDI and clock sync, on a compact Eurorack-sized board that sits on your desk or in your rack. What it does is decided by small scripts stored on achene itself, so once it's set up it plays your instruments on its own, with no computer and no driver. Want it to do something else? Load another script and carry on playing.

## Foreword

Why "achene"? An achene is a small, dry fruit that holds exactly one seed and never splits open: everything the plant needs is sealed inside. On a dandelion, the achene is the seed at the bottom of each parachute, the pappus, which carries it off on the wind to grow somewhere else.

We at glassgarden<span style='color: #d9a441;'>.</span> and Voltage Foundry Modular really believe in nature's design and how it can inspire the way we build musical instruments.

achene embodies this philosophy by keeping these principles in mind:

- Everything stays inside. An achene never opens to let its seed out. achene keeps its scripts on the device and plays on its own, with no computer and no driver. Plug it into any musical setup and enjoy its self-contained performance.
- It carries music elsewhere. The pappus carries the seed to new ground. achene sends what you play out over USB, MIDI and clock to the synths, norns or Eurorack around it. It doesn't make sound itself; it starts things growing in other instruments.
- It belongs to a garden. Scripts grow in greenhouse, blocks are joined in graft, and the grid is parterre (a formal garden bed). achene is the seed you plant in your setup.
- It allows generative patterns to grow. Just as a seed contains the potential for a plant, achene provides the foundation for musical ideas to develop and evolve.

Just let your creativity and inspiration guide you into programming achene. We hope it brings your musical ideas to life and sparks new ones along the way.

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
| Brain    | Raspberry Pi Pico 2 (W) or Pico depending on version                                                                                |
| Firmware | monome's [iii](https://monome.org/docs/iii/) core: Lua scripts on the device                                                        |

## The panel

![achene's panel, with each control named](images/achene-panel.svg)

- **The jacks**: MIDI in and out (3.5 mm TRS), sync in and out, and USB-C. In a rack they sit on the front panel; in the desktop case, on the back edge.
- **The left block** is for finding your way around: four encoders (E1–E4) above the screen, and four keys (K1–K4) under it.
- **The right block** is for playing: eight encoders in two rows (E5–E12), ten keys under them (K5–K14), and K15 and K16 beside the encoders.

Every encoder is also a push button, and every key has a colour light under it. What each one does is up to the script that's running, and you can change all of it.

## How it works

achene runs monome's **iii**, a small system that runs scripts written in Lua. A script decides what every encoder, key and light does and what the screen shows. One script makes achene a plain MIDI controller, another a controller for a norns script, another a sequencer. You can keep many scripts on achene and switch between them whenever you like; the one you choose as the start-up script runs when achene powers up.

You manage your scripts from the browser with **[greenhouse](https://greenhouse.vfmod.com)** (Chrome, Edge or Opera, over USB). With it you can:

- talk to achene live in its console;
- upload, download and organise its scripts;
- write your own in an editor that knows achene's functions and completes them as you type;
- see and play achene's panel on screen;
- build a script without writing code in **graft**, by wiring blocks together: encoders, keys, LFOs, sequencers, MIDI, the screen.

greenhouse has [its own manual](https://github.com/VoltageFoundryMod/greenhouse/blob/main/docs/manual/Manual.md), shared with the other devices it works with. The printed version of this manual includes it at the end.

## Getting started

achene comes with its scripts already on it (see The scripts that come with it). When you plug it in, its logo grows on the screen and then the launcher shows a menu of them: plug it into a synth, pick `trellis` or `generic`, and play. To have one start by itself each time, turn **E2** on it in the launcher.

To manage its scripts from your computer:

1. **Connect it.** Plug achene into your computer with a USB cable. It shows up as a MIDI device (and a serial port, which greenhouse uses); no driver needed.
2. **Open greenhouse.** Go to [greenhouse.vfmod.com](https://greenhouse.vfmod.com) and press **connect**. Your browser asks for permission to use the device: allow it.
3. **Run a script.** The file list shows what's on achene; pick a script and press **run**. To add one, drop a `.lua` file onto the console. Or open **graft**, load one of its examples and press **run**.
4. **Choose what it starts with.** In the file list, open a script's **⋯** menu and pick **first**, and achene goes from its logo straight into it from then on. (In the console, `first("name.lua")` does the same; on achene itself, E2 in the launcher.)

![using greenhouse to set script as first](images/greenhouse-first.png)

## Powering up

achene runs on USB power: plug it into your computer and it's ready. To play your synths with no computer, power it from a phone charger or a USB power bank and use the MIDI out jack. If a port can't give it enough power (some tablets and hosts can't), use a powered USB hub. In a rack, achene can also run from the rack's 12 V supply.

## The scripts that come with it

| script         | what it does                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------- |
| launcher       | a menu of the scripts and patches on achene, built in: it's always there                       |
| `generic.lua`  | a plain MIDI controller: encoders as relative CCs (norns, DAWs), notes on the keys, CC toggles |
| `trellis.lua`  | eight banks of encoder + key slots set up on achene, with LFOs, motions, a clock and presets   |
| `test.lua`     | a hardware check: every encoder, key and LED, and the screen                                   |

> **Note:** more scripts are on the way, ready to work with DAWs and other MIDI gear. Keep an eye on the website.

### The launcher

The launcher is a menu of the scripts and graft patches on achene. It's part of achene itself, so it's always there, even when you delete or break a script: it shows after the logo at power-up (unless a start-up script is set), whenever you hold **E1 and E8** for a second, and whenever nothing else is running.

![the launcher: the list on the screen, a key lit per line](images/launcher.svg)

| control | does                                                                             |
| ------- | -------------------------------------------------------------------------------- |
| E1      | moves through the list                                                           |
| E1 push | runs the highlighted script                                                      |
| E2      | clockwise: the highlighted script starts at power-up; anticlockwise: it doesn't |
| K1–K16  | runs the script on that line (the number left of its name)                       |

Each line has a key lit beside it: blue for a script, green for a graft patch, amber for the start-up script (tagged `start`), brighter for the one highlighted. Under the list is a short description of the highlighted file.

**Starting straight into a script.** Turn E2 clockwise on it in the launcher (or make it **first** in greenhouse: it's the same setting). achene then goes from the logo straight into that script, and holding **E1 and E8** for a second always brings you back to the launcher to pick another. If the start-up script doesn't start (deleted, or an error), the launcher shows instead.

### generic: a MIDI controller

`generic.lua` makes achene a plain controller for norns, a DAW or a synth: the encoders send CCs, the 2×5 block plays notes, and the keys around it are on/off switches.

![generic: the last control on the screen, the encoders and the toggles under it](images/generic.svg)

| control         | sends (channel 1)                             |
| --------------- | --------------------------------------------- |
| E1–E12, turned  | CC 16–27, relative by default (below)         |
| E1–E12, pushed  | CC 32–43: 127 pressed, 0 released             |
| K5–K14          | notes from C3 (48), lit while held            |
| K1–K4, K15, K16 | toggle CC 64–69 (127 on, 0 off), lit while on |

The screen shows the last control you touched, its CC or note and the value, then a bar per encoder in panel order (E1–E4, E5–E8, E9–E12), then the toggles, an "on" one drawn inverted. CCs that come back on the toggles' numbers switch them too, so a host can light them.

**Relative encoders.** By default each detent sends 65 (up) or 63 (down), one message per detent, so an encoder never jumps when the value it controls was changed somewhere else. norns PMAP reads this with **accum** on; Ableton calls it "binary offset", Bitwig "relative 2". Other modes are in the settings.

**Settings** live at the top of the script, and can also be changed from greenhouse's console while it runs (`cfg.ch = 2`):

| setting     | default    | what                                                                                                                    |
| ----------- | ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| `ch`        | `1`        | MIDI channel, 1–16                                                                                                      |
| `enc_cc`    | `16`       | E1's CC; E2 sends the next, and so on                                                                                   |
| `enc_mode`  | `"offset"` | `"offset"` (64 ± 1), `"twos"` (1 up, 127 down), `"signed"` (1 up, 65 down), `"absolute"` (a value 0–127 kept on achene) |
| `push_cc`   | `32`       | E1's push CC                                                                                                            |
| `note_base` | `48`       | K5's note (48 = C3)                                                                                                     |
| `velocity`  | `100`      | the notes' velocity                                                                                                     |
| `toggle_cc` | `64`       | K1's toggle CC; K2–K4, K15, K16 send the next five                                                                      |

In `"absolute"` mode the bars show each value, and CCs coming back on the encoders' numbers move them, so achene follows changes made on the host.

greenhouse's manual explains how to edit a script and save your own version.

### trellis: eight banks you set up on achene

`trellis.lua` turns achene into a controller and sequencer you set up on achene itself, no computer needed. It has eight banks of eight slots, each an encoder of E5–E12 and the key under it, sending CCs, pitch bend, pressure, notes or program changes. Any encoder can have an LFO or a motion you record by hand, and any bank can be a melodic or drum step sequencer. Tracks can follow one another, a bass line steering a lead, and there's an arpeggiator that a keyboard, note keys or the tracks themselves can play, a clock with tap tempo, and 16 presets.

![trellis: the play screen, the slots' keys lit](images/trellis.svg)

It has a manual of its own: [trellis](Trellis.md) (also as a PDF, `trellis-manual.pdf`).

### test: the hardware check

`test.lua` checks a build: each encoder shows its value on the screen and sends CC 1–12 on channel 1 (a push resets it to 64), and each key lights while held and plays notes from C4 (60).

## MIDI

**USB.** achene is a class-compliant USB MIDI device: computers, norns, iPads and USB hosts see it with no driver.

**TRS out.** Every MIDI message a script sends over USB also goes out the MIDI out jack (3.5 mm TRS), so achene plays synths with no computer attached. The jack is wired Type A, the common standard. For Type B gear, use a Type B adapter, or swap the two solder jumpers JP1 and JP2 on the board.

**TRS in.** The MIDI in jack takes Type A and Type B devices alike, with no jumpers. What arrives there reaches scripts just as USB MIDI does (`event_midi`, below), so a script follows a keyboard or a sequencer on either, and a MIDI clock on either drives sync out (next section). SysEx is read from USB only.

**With norns.** Plug achene into one of norns' USB ports and pick it in **SYSTEM > DEVICES > MIDI**. Run `generic.lua` on achene, then on norns map any parameter in **PARAMETERS > MAP** with **accum** on, and turn the encoder you want. For more, write your own achene script in Lua or graft, with the controls and screen laid out the way you like, and map those.

## Clock sync

Two 3.5 mm jacks bridge MIDI clock and analog clock, both ways, with nothing to set up:

- **Sync out** pulses with MIDI clock: 5 V pulses, 15 ms long, two per quarter note (Korg's sync, as on Volcas and Pocket Operators). It follows the clock achene receives (over USB, at TRS in or at sync in) while one is arriving, and otherwise the clock its script sends. Start restarts the count and Stop holds the pulses, so a Volca starts and stops with your DAW.
- **Sync in** takes pulses from Eurorack, a Volca or a Pocket Operator. It tolerates ±12 V and switches at about 1.3 V, so 3.3 V and 5 V clocks both work; with nothing plugged in, it reads as no clock. Each pulse becomes MIDI clock for scripts: achene fills in the 24 clocks per quarter note between pulses, so a script, or graft's **clock in** block, follows an analog clock just as it follows MIDI.

| to                                  | plug                                                                    |
| ----------------------------------- | ----------------------------------------------------------------------- |
| clock a Volca from a DAW or norns   | achene into the computer or norns over USB, the Volca into sync out     |
| clock achene's script from Eurorack | the modular's clock into sync in                                        |
| clock a Volca from Eurorack         | the modular's clock into sync in, the Volca into sync out               |
| clock everything from achene        | a script that sends MIDI clock: USB, TRS out and sync out all follow it |

Two pulses per quarter note suits Volcas and Pocket Operators; many Eurorack clocks send four (sixteenths). Scripts set the pulses per quarter note (1, 2, 3, 4, 6, 8, 12 or 24) and the pulse length for each jack (`sync_out_config`, `sync_in_config`, below); they go back to these defaults at power-up.

## Writing your own scripts

_This chapter is for people who want to write their own scripts. You don't need any of it to play._

A script is a Lua file that says what happens when a control moves, and what to draw on the screen and the key lights. Write it in greenhouse's editor, which highlights the code and completes achene's functions as you type (or in your own editor), and send it to achene with **upload**. Prefer not to code? Wire one together in graft instead. Every function is listed in greenhouse: type `help()` in the console, or press **Reference** at the top right.

Here's a small one to start from. E5 sends a CC and shows its value, and every key plays a note and lights up while held:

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

Encoders and keys are numbered as on the [panel](#the-panel): E1–E12, K1–K16. Screen pixels start at 0, top left.

### Events

Define a function with one of these names and achene calls it when that happens:

| event                    | called when                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `event_enc(n, d)`        | encoder `n` turns `d` detents (positive clockwise); a fast spin comes as one call with a bigger `d` |
| `event_enc_key(n, z)`    | encoder `n` is pushed (`z` = 1) or released (`z` = 0)                                               |
| `event_key(n, z)`        | key `n` is pressed (1) or released (0)                                                              |
| `event_midi(b1, b2, b3)` | a MIDI message arrives over USB or at TRS in, as its three bytes (MIDI clock from sync in too)      |
| `event_sync()`           | a pulse arrives at sync in                                                                          |

### Key LEDs

Each key has a colour light under it:

| function               | does                                                                         |
| ---------------------- | ---------------------------------------------------------------------------- |
| `key_led(n, r, g, b)`  | sets key `n`'s colour, each 0–255                                            |
| `key_led_all(r, g, b)` | sets every key                                                               |
| `key_led_get(n)`       | key `n`'s colour, as three values: `r, g, b`                                 |
| `key_led_refresh()`    | shows the changes: call it once after setting a batch                        |
| `key_led_budget(mA)`   | caps the LEDs' total current (250 mA by default), dimming all of them evenly |

### The screen

The screen is 128 × 64 pixels, drawn on a buffer and only shown when `screen_refresh()` gets called. A colour `c` is 1 (lit), 0 (dark) or −1 (inverted).

| function                                  | does                                          |
| ----------------------------------------- | --------------------------------------------- |
| `screen_clear()`                          | clears everything                             |
| `screen_pixel(x, y, c)`                   | one pixel                                     |
| `screen_line(x0, y0, x1, y1, c)`          | a line                                        |
| `screen_rect(x, y, w, h, c, fill)`        | a rectangle, outlined or filled               |
| `screen_text(x, y, s, c)`                 | text, from `y` down; returns the `x` after it |
| `screen_text_width(s)`                    | how wide `s` is, to centre or right-align it  |
| `screen_refresh()`                        | shows what was drawn                          |
| `screen_font(n)`                          | 1: norns' font (the default), 2: a fixed 5×7  |
| `screen_contrast(v)`, `screen_invert(on)` | brightness 0–255; dark on light instead       |

Text uses norns' equivalent font, so a page looks as it does on norns. Each line is 8 pixels tall, so text at `y` = 0, 8, 16… sits on whole rows. Porting from norns, `screen.move(x, y)` then `screen.text(s)` becomes `screen_text(x, y - 6, s)`.

### MIDI, time and memory

These are stock functions from iii and work as on any iii device; monome's [iii documentation](https://monome.org/docs/iii/) has the details.

| function                                                      | does                                                               |
| ------------------------------------------------------------- | ------------------------------------------------------------------ |
| `midi_note_on(note, vel, ch)`, `midi_note_off(note, vel, ch)` | notes                                                              |
| `midi_cc(cc, val, ch)`                                        | a control change                                                   |
| `midi_out(msg)`                                               | any message, as a table: `{type = "cc", cc = 1, val = 64, ch = 1}` |
| `metro.init(f, seconds)`, `m:start()`, `m:stop()`             | calls `f` at a steady rate: redraws, sequencers                    |
| `pset_init(name)`, `pset_write(i, t)`, `pset_read(i)`         | saves and loads tables on achene                                   |
| `clamp`, `wrap`, `round`, `linlin`                            | number helpers                                                     |

### Clock sync

| function                            | does                                                                                                                                                                                                                                         |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sync_out_config(ppqn, ms, follow)` | sync out: pulses per quarter note (2), pulse length in ms (15), and the clock it follows: `"auto"` (the default, as above), `"received"`, `"sent"` or `"off"`. Leave out what stays as it is; with no arguments it only returns the settings |
| `sync_in_config(ppqn, clock)`       | sync in: pulses per quarter note of the clock plugged in (2), and whether its pulses become MIDI clock (`true`)                                                                                                                              |
| `sync_pulse()`                      | one pulse at sync out, now, whatever it follows                                                                                                                                                                                              |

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

| hold                      | does                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------- |
| K1 while plugging in      | a clean boot: the start-up script is skipped, and the launcher shows                  |
| K1 + K4 while plugging in | the USB bootloader, for a firmware update                                             |
| E1 + E8 pushed, for 1 s   | from any script: home. All notes off on every channel, then the launcher              |

If the screen says **no script running**, greenhouse stopped the script on purpose. Press any key for the launcher. When something else stops a script (an upload that needed its memory, say), the launcher comes up by itself.

## Updating the firmware

greenhouse checks for you: when a newer firmware is out, **device ▾ → firmware** says so and has the file for your achene, with these steps.

Hold K1 + K4 while plugging achene in: it shows up as a drive (`RP2350` on a Pico 2, `RPI-RP2` on a Pico). Drag the new `.uf2` file onto it; achene restarts on its own. Your scripts are kept.

## Building one

achene is open hardware: the KiCad PCB, the panel, the case and the firmware are in its [repository](https://github.com/VoltageFoundryMod/achene). The PCB is assembled by JLCPCB (all SMD parts on one side), and the through-hole parts (encoders, key sockets, jacks, the screen) are soldered by hand. The parts come to about US$45–65 per unit. The [assembly guide](https://github.com/VoltageFoundryMod/achene/blob/main/docs/manual/Assembly.md) takes you through it.

<!-- greenhouse's manual, written once in its repo and shared with parterre:
the PDF pulls it in here, leaving out the grid's parts. -->

<!-- include: ../../../greenhouse/docs/manual/Manual.md without=grid -->
