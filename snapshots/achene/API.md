# Writing scripts for achene

achene is a MIDI controller you can make your own with Lua scripts. It has 12 push encoders, 16 RGB-lit keys, a 128 × 64 screen, USB and TRS MIDI, and clock sync jacks. Your script decides what each control does, so the same firmware can run anything from a simple CC controller to a sequencer.

This guide covers how scripts run, with a starter template, practical examples, rules and limits, testing instructions and the complete API reference. Read it from beginning to end, dip into the sections you need, or share it in full with an AI assistant so it has the context to help.

achene runs monome's [iii](https://monome.org/docs/iii/) platform. Its shared core—including MIDI, metros, presets and files—works across iii devices, such as monome's grids and arc, and [parterre](https://github.com/VoltageFoundryMod/parterre), firmware for DIY grids. The [greenhouse](https://greenhouse.vfmod.com) browser editor supports all of these devices and includes the same reference: open **Reference**, or point at a word and press F1. Its [iii API reference](https://vfmod.com/greenhouse/api/) documents the full iii API and serial protocol.

## For AI assistants

If you are an AI assistant writing an achene script:

- This file describes the whole API at `device_features().api` level 1. Use only the calls in the [Reference](#reference) and standard Lua 5.4. Don't invent calls from norns, monome's grid or Arduino: `screen.move`, `grid_led`, `params:add` and `delay()` don't exist here.
- Start with the [template](#a-script-to-start-from) and check each of the [rules](#rules-and-limits).
- Hand over one `.lua` file. Make its first line a `--` comment describing the script; the device's script menu shows it.
- If you can run commands, test the script in the [simulator](#testing-on-a-pc) before handing it over.

## achene at a glance

```text
 E1   E2   E3   E4      E5   E6   E7   E8    K15
                        E9   E10  E11  E12   K16
 ┌───────────────┐
 │  screen       │      K5   K6   K7   K8    K13
 │  128 × 64     │
 └───────────────┘
 K1   K2   K3   K4      K9   K10  K11  K12   K14
```

| thing      | facts                                                                                                                                                                                                                                                                                  |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Encoders   | 12, `n` = 1–12 as drawn. Each turn is `d` detents, positive clockwise. Each is also a push button.                                                                                                                                                                                     |
| Keys       | 16 mechanical keys, `n` = 1–16 as drawn. Press and release; no velocity.                                                                                                                                                                                                               |
| Key lights | One RGB LED per key, 0–255 per channel. Their total current is capped by dimming all of them evenly: 250 mA by default, at most 400 mA, always on.                                                                                                                                     |
| Screen     | 128 × 64 pixels, one colour (on/off), under E1–E4 and above K1–K4. Pixels are 0-based: x 0–127, y 0–63, (0, 0) top left. Text in norns' font, 8 pixels a line, at scale 1–4.                                                                                                           |
| MIDI       | USB (class compliant) and TRS (3.5 mm, type A) in and out: the ports `"usb"` and `"trs"`. A script's messages go out both unless it picks one. Messages from both, the sync jack's clock (port `"sync"`) and achene's own clock (`"internal"`) arrive in `event_midi` with their port. |
| Sync       | Sync in (pulses, can become MIDI clock) and sync out (5 V pulses following MIDI clock). achene can be the clock itself (`clock_internal`).                                                                                                                                             |
| ii         | A 2 × 3 header (J2) for monome's ii, the I²C bus Eurorack modules share: achene leads it, playing Just Friends, TXo, ER-301 and the like.                                                                                                                                              |
| CV         | Up to two Eurorack expanders (J20), each with 8 CV outputs (−5 to 5 V, calibrated to 1 V an octave) and 8 gates. Set up once with `cv_config`.                                                                                                                                         |
| Lua        | Lua 5.4. About 460 KB of RAM for Lua and the firmware together; the largest bundled script uses about 240 KB at its peak.                                                                                                                                                              |
| Timers     | 12 metros; `slew` uses one, so a script has 11.                                                                                                                                                                                                                                        |
| Storage    | About 2.9 MB of flash for scripts and data (littlefs).                                                                                                                                                                                                                                 |
| Going home | Holding E1 and E8 pushed for a second stops any script and opens the script menu.                                                                                                                                                                                                      |

## How a script runs

- **Start-up.** At power-up, achene runs iii's `lib.lua` (metros, slew, presets and helpers), then `init.lua`. Use `first("myscript.lua")` to make your script run at every power-up; `first()` removes that setting. Without a start-up script, achene opens the **launcher**, its script menu.
- **The launcher** lists the `.lua` files on achene and uses the first line of each as its description. It hides `init.lua`, `lib.lua` and files whose names start with `pset_`, `data_`, `d_`, `state_` or `lib_`. Give a script's own data files one of those prefixes.
- **Libraries** are `lib_*.lua` files that return a table. A script loads one with, for example, `local ui = require("lib_ui.lua")`. achene comes with `lib_ui.lua` for [screen helpers](#laying-out-the-screen) and `lib_ii.lua` for Eurorack modules over [ii](#eurorack-modules-over-ii).
- **The script runs top to bottom once.** After that, achene calls its event functions as things happen; nothing loops in between. A script that never returns from its top level or an event blocks everything, and the watchdog restarts achene after 8 s. After a crash loop at start-up, `init.lua` is skipped.
- **Events** are global functions with fixed names: `event_enc(n, d)`, `event_enc_key(n, z)`, `event_key(n, z)`, `event_midi(b1, b2, b3, port)`, `event_sysex(bytes, port)`, `event_transport(state, port)`, `event_ii(addr, cmd, answer)` and `event_sync()`. Define the ones you need; the rest are ignored. Encoder steps are summed between calls, so a fast spin arrives as one call with a bigger `d`.
- **Time** comes from metros (`metro.init(f, seconds)`, then `:start()`), which call a function at a steady rate, and from MIDI clock, either received or achene's own (`clock_internal(bpm)`), timed in C. For measuring durations, `get_time()` gives the seconds since power-up.
- **Output is buffered.** `key_led(...)` and `screen_*` change buffers; call `key_led_refresh()` and `screen_refresh()` to show the changes. Only screen pages that have changed are sent.
- **Errors.** An error in an event prints `-- lua error:` and the message in greenhouse's console and blinks the status LED. The script keeps running, and the event is called again next time.
- **Going home** (holding E1 + E8, or calling `ach_home()`) sends notes off on every channel, clears the lights and screen, restarts Lua and opens the launcher. Don't assign your own meaning to holding E1 + E8 together.
- **One script at a time.** Starting another script from the launcher or greenhouse begins with a fresh Lua state, so a script needs no clean-up code.

## A script to start from

This starter sends a CC from each encoder and a note from each key, lights the keys while held, and shows the last value on screen. Try changing the three settings at the top to make it your own.

```lua
-- starter.lua: 12 CCs on the encoders, notes on the keys

local CH = 1             -- MIDI channel
local FIRST_CC = 16      -- E1 sends CC 16, E2 CC 17 ...
local FIRST_NOTE = 48    -- K1 plays C2, K2 C#2 ...

-- all state in one table: fewer locals, easy to save
local S = {value = {}, held = {}, last = nil, dirty = true}
for n = 1, enc_count() do S.value[n] = 64 end

local function redraw()
  screen_clear()
  screen_text(0, 0, "starter")
  screen_line(0, 9, 127, 9, 1)
  if S.last then
    screen_text(0, 16, "E" .. S.last .. "  CC " .. (FIRST_CC + S.last - 1))
    screen_text(0, 24, "value " .. S.value[S.last])
    screen_rect(0, 40, S.value[S.last], 6, 1, true)
  end
  screen_refresh()
end

local function lights()
  for n = 1, key_count() do
    if S.held[n] then key_led(n, 255, 120, 0) else key_led(n, 0, 0, 20) end
  end
  key_led_refresh()
end

function event_enc(n, d)
  S.value[n] = clamp(S.value[n] + d, 0, 127)
  midi_cc(FIRST_CC + n - 1, S.value[n], CH)
  S.last, S.dirty = n, true
end

function event_key(n, z)
  S.held[n] = (z == 1) or nil
  if z == 1 then
    midi_note_on(FIRST_NOTE + n - 1, 100, CH)
  else
    midi_note_off(FIRST_NOTE + n - 1, 0, CH)
  end
  lights()
end

-- redraw at most 30 times a second, only when something changed
local frame = metro.init(function()
  if S.dirty then S.dirty = false; redraw() end
end, 1 / 30)
frame:start()

lights()
redraw()
```

To run it, open greenhouse and connect achene. Paste the script into the editor, save it to achene as `starter.lua`, and press **run**. To make it the start-up script, type `first("starter.lua")` in the console.

## Recipes

### A shift key

Keep track of held keys in a table, then check it in other events:

```lua
local SHIFT = 16
function event_enc(n, d)
  if S.held[SHIFT] then d = d * 10 end   -- coarse while K16 is held
  -- ...
end
```

### Fine and coarse turns

`d` is already bigger for a fast spin. To add a push-and-turn fine mode, keep track of encoder pushes:

```lua
local pushed = {}
function event_enc_key(n, z) pushed[n] = (z == 1) end
function event_enc(n, d)
  local step = pushed[n] and 0.1 or 1
  -- ...
end
```

### Long press

Use `get_time()` to measure a press:

```lua
local down_at = {}
function event_key(n, z)
  if z == 1 then
    down_at[n] = get_time()
  elseif down_at[n] then
    local long = get_time() - down_at[n] > 0.5
    down_at[n] = nil
    if long then --[[ long press ]] else --[[ short press ]] end
  end
end
```

To trigger an action while the key is still held (after 0.5 s, for example), check `down_at` from a metro instead.

### Relative encoders for a DAW or norns

Many hosts accept "relative" CCs: a value above or below 64 means turn up or down. Send one message per detent:

```lua
function event_enc(n, d)
  local v = d > 0 and 65 or 63
  for _ = 1, math.abs(d) do midi_cc(FIRST_CC + n - 1, v, CH) end
end
```

### Reading MIDI in

`event_midi` receives raw bytes; `midi_to_msg` turns them into a table:

```lua
function event_midi(b1, b2, b3)
  local m = midi_to_msg({b1, b2, b3})
  if m.type == "cc" and m.ch == CH then
    -- the host moved a parameter: follow it
    for n = 1, enc_count() do
      if FIRST_CC + n - 1 == m.cc then S.value[n] = m.val; S.dirty = true end
    end
  end
end
```

The types are `note_on`, `note_off` (also a note on with velocity 0), `cc`, `pitchbend`, `key_pressure`, `channel_pressure`, `program_change`, `start`, `stop`, `continue`, `clock`, `song_position`, `song_select`, `sysex` and `other`. You can send a table with the same fields using `midi_out(msg)`.

### Choosing MIDI ports

achene has two MIDI ports that send, `"usb"` and `"trs"`, and two that only receive: `"sync"` (the sync in jack's clock) and `"internal"` (achene's own clock, described [below](#being-the-clock)). By default, sends go to both output ports unless you choose otherwise:

```lua
midi_cc(74, 100, 1)              -- USB and TRS
midi_cc(74, 100, 1, "trs")       -- TRS only: a hardware synth
midi_note_on(60, 100, 1, "usb")  -- USB only: the computer
midi_out({type = "start"}, "trs")

midi_dest("usb")                 -- from now on, sends without a port go to USB only
midi_dest("all")                 -- both again (as every script starts)
```

The fourth argument to `event_midi` tells you where a message came from, so a script can treat a keyboard on TRS and a DAW on USB differently:

```lua
function event_midi(b1, b2, b3, port)
  if port == "trs" then
    midi_tx(b1, b2, b3, "usb")   -- pass the keyboard on to the computer
  end
end
```

For straightforward MIDI thru, `midi_thru(usb_trs, trs_usb, trs_trs, clock)` passes messages in C before the script sees them.

### SysEx

`event_sysex` receives a whole SysEx message, from F0 to F7, as a string of up to 1024 bytes. Use `midi_sysex` to send one:

```lua
function event_sysex(bytes, port)
  if bytes:byte(2) == 0x7D then           -- 7D: the ID for non-commercial use
    local page = bytes:byte(3)
    -- names and values follow, as the sender packed them
  end
end

midi_sysex("\xF0\x7D\x01\x02\xF7")       -- to every port
midi_sysex("\xF0\x7D\x01\x02\xF7", "usb")
```

You can build a message from numbers with `string.char(0xF0, ...)`. SysEx bytes from USB also reach `event_midi` in 3-byte pieces, as USB carries them. A script that handles SysEx uses `event_sysex` and ignores those pieces (their first byte is F0, or below 0x80 inside the message).

### Following the clock

MIDI clock has 24 ticks (F8) per quarter note. Ticks from USB, TRS in, the sync in jack and achene's own clock all arrive through `event_midi`, so the same code can follow any of them:

```lua
local tick, step, playing = 0, 0, false
function event_midi(b1, b2, b3, port)
  if b1 == 0xF8 and playing then
    if tick % 6 == 0 then
      step = step % 16 + 1        -- a 16th note: advance the sequencer
      S.dirty = true
    end
    tick = tick + 1
  end
end

function event_transport(state, port)   -- "start", "stop", "continue" received
  if state == "start" then tick, step, playing = 0, 0, true
  elseif state == "continue" then playing = true
  else playing = false end
end
```

The first tick after a start is the first step. Use `local bpm, port = clock_bpm()` to get the incoming clock's tempo, measured over the last beat, and its port. The result is `nil` when no clock has arrived in the last second.

### Being the clock

`clock_internal(bpm)` makes achene the clock. It sends F8 24 times a beat from C, staying steady even when the script is busy. It also gives each tick to the script through `event_midi` on the `"internal"` port, so the sequencer code above works unchanged. Don't count metro ticks to send clock: a metro waits for the script, but the internal clock doesn't.

```lua
clock_internal(120)            -- 120 bpm, to the ports midi_dest() chose (both)
clock_internal(120, "trs")     -- to TRS only; "none": the script's ticks, no MIDI out
clock_internal(96)             -- a new tempo, in step with the last tick
clock_internal(false)          -- stop it; clock_internal() returns the tempo, or false

-- play and stop: send start and stop yourself
local function play()
  midi_out({type = "start"})   -- the next tick comes at once: step 1 for everyone
  tick, step, playing = 0, 0, true
end
local function stop()
  midi_out({type = "stop"})
  playing = false
end
```

The tempo range is 20–300 bpm. The clock keeps ticking while stopped, as hardware clocks do, so followers know the tempo; a start brings the next tick to that moment. The clock stops when the script ends. Sync out follows it unless a clock is coming in (`sync_out_config`, `"auto"`).

Received clock also reaches `event_midi`. If your script provides the clock and listens to MIDI, use `if port == "internal" then` to follow only its own ticks. To follow an incoming clock when available and use its own otherwise:

```lua
function event_midi(b1, b2, b3, port)
  if b1 ~= 0xF8 then return end
  if clock_bpm() then
    if port ~= "internal" then on_tick() end   -- a clock is coming in: follow it
  elseif port == "internal" then
    on_tick()                                  -- none: our own
  end
end
```

### Eurorack modules over ii

achene leads the ii bus at J2, as a Teletype or crow does. This lets it play ii followers such as Just Friends, TXo and ER-301. `lib_ii.lua` knows their commands:

```lua
local ii = require("lib_ii.lua")

ii.jf.mode(1)                  -- Just Friends: synthesis
ii.jf.play_note(0, 5)          -- pitch in volts (0 V = C, 1 V an octave), level 5 V
ii.jf.play_voice(2, 7 / 12, 3) -- voice 2, a fifth up
ii.jf[2].play_note(0, 5)       -- a second Just Friends
ii.txo.cv(1, 2.5)              -- TXo: CV 1 to 2.5 V; outputs 5-8 are the second unit
ii.txo.tr(1, 1)                -- TR 1 high
ii.er301.cv(1, -1)             -- ER-301: CV 1 to -1 V

event_ii = ii.event            -- answers to questions arrive here
ii.jf.get("ramp", function(v) print("ramp", v) end)   -- v in volts, nil if no answer
```

The names and arguments follow [crow's ii reference](https://monome.org/docs/crow/reference/#ii). For a module not in the library, use the module's own bytes: a command number followed by its arguments. `ii.tx(addr, cmd, fmt, ...)` packs them; `fmt` has a letter per argument: `B` for 0–255, `b` for −128–127, `h` for −32768–32767, and `V` for volts. Use `ii_tx(addr, bytes)` to send bytes you've built yourself, for example with `string.pack`.

Each call queues a message; C sends it as soon as the bus is free, taking a few hundred µs per message. A call returns false when 32 messages are already waiting, so don't send faster than the bus can handle. An encoder sweep is fine; a CV every millisecond isn't. If a module never answers at an address, perhaps because it's disconnected or at another address, the console reports it once. Use `ii_speed(400)` for a faster short bus; the default, 100 kHz, suits Eurorack ribbons.

### CV and gates

The Eurorack expander adds 8 CV outputs (−5 to 5 V) and 8 gates. Chain a second one to add outputs 9–16. achene can't detect the expanders, so tell it what you have once from the console; it remembers the setting:

- `cv_config(1)` for one expander;
- `cv_config(2)` for two;
- `cv_config(1, "dac80508")` for one built with TI's DAC.

Then run the cv_cal tool from the launcher's tools page or with `ach_tool("cv_cal.lua")`. Use a voltmeter to measure each output; the tool saves its calibration (`cv_cal`), so 1 V is an octave across the range.

```lua
-- K1-K8 play a C major scale on CV 1 and gate 1; E1 moves CV 2; K9 a trigger on gate 3
local SCALE = {0, 2, 4, 5, 7, 9, 11, 12}
local mod = 0
cv_slew(2, 30)                                   -- CV 2 glides: 30 ms for each change
local trig = metro.init(function() gate(3, false) end)

function event_key(n, z)
  if n <= 8 then
    if z == 1 then cv(1, SCALE[n] / 12) end      -- 1 V an octave, 0 V a C
    gate(1, z == 1)
  elseif n == 9 and z == 1 then
    gate(3, true)
    trig:start(0.01, 1)                          -- low again in 10 ms
  end
end

function event_enc(n, d)
  if n == 1 then
    mod = clamp(mod + d * 0.05, -5, 5)
    cv(2, mod)
  end
end
```

`cv` and `gate` set the output's target. A timer in C moves each CV toward its target a thousand times a second, gliding over the `cv_slew` time, so the glide stays smooth regardless of what the script does. `cv(n)` returns the output's current position, including mid-glide. A new script starts with gates low, CVs at 0 V and no slew. `device_features().cv` gives the number of CV outputs (0 without an expander); referring to an output that isn't there is an error.

### Smooth changes

`slew` glides a value over time and calls back at each step:

```lua
-- glide CC 1 from 0 to 127 over 2 seconds; the callback gets whole numbers
local id = slew.new(function(v) midi_cc(1, v, CH) end, 0, 127, 2)
-- later: from wherever it is, back to 0 over half a second
slew.to(id, 0, 0.5)
```

### Saving settings

Use `pset_*` to save a table to flash and read it back:

```lua
pset_init("starter")                   -- files pset_starter_1.lua ...
pset_write(1, {value = S.value})       -- save
local saved = pset_read(1)             -- nil if there's none
if saved then S.value = saved.value end
```

Values can be numbers, strings, booleans and nested tables. Save on a key press or page change, not on every encoder step: flash wears out, and each write takes milliseconds.

### Laying out the screen

- `screen_text(x, y, s)` draws an 8-pixel line from `y` down, so `y` = 0, 8, 16 … 56 gives you 8 lines. It returns the `x` after the text, where a second call can continue.
- `screen_font(n, scale)` chooses the font and size. Font 1 is norns' (proportional, with 5-pixel capitals); font 2 is a fixed 5 × 7, handy for columns of numbers. Scale 2 draws each pixel as 2 × 2, making a line 16 pixels tall so 4 lines fit. Scales 3 and 4 suit a single large value.
- Right-align text with `screen_text(128 - screen_text_width(s), y, s)`. Centre it with `(128 - screen_text_width(s)) // 2`.
- To highlight a line, draw a filled rectangle and then the text with `c = 0` (dark on light). Alternatively, draw the text first, then `screen_rect(..., -1, true)` to invert it.
- Use `screen_circle(x, y, r, c, fill)` for dots, knobs and rings.
- `screen_bitmap(x, y, w, h, bits, c)` draws a 1-bit image from a string: row by row, most significant bit first, with each row padded to whole bytes. This is the layout used by Adafruit GFX's `drawBitmap`, so its image converters work. For a 5 × 5 play icon: `screen_bitmap(0, 0, 5, 5, "\x80\xE0\xF8\xE0\x80")`. greenhouse's **bitmap** tool (in the achene drawer, or `bitmap.html` on its site) makes this code from an image or lets you draw one.
- When porting a norns page, `screen.move(x, y)` followed by `screen.text(s)` becomes `screen_text(x, y - 6, s)`.

**`lib_ui.lua`** provides common layouts. The screen sits under E1–E4 and above K1–K4, and is a little narrower than the controls. The library places labels where you'd expect them: E1's and K1's at the left edge, E2's and E3's centred under their knobs (x 43 and 88), and E4's and K4's at the right edge.

```lua
local ui = require("lib_ui.lua")

ui.top(1, "cutoff")                   -- E1's label, top line
ui.top(2, "reso")                     -- centred under E2
ui.bottom(4, "next")                  -- over K4, bottom line
ui.text(64, 24, "120 bpm", "center")  -- align "left", "center" or "right" at x
ui.highlight(0, 16, "seq 2")          -- dark text on a lit box
ui.bar(0, 40, 60, 6, value)           -- a bar filled to value, 0-127
ui.bar(64, 40, 60, 6, pan, -64, 63)   -- from the middle when the range spans 0
ui.font(1, 2)                         -- screen_font; the helpers follow the scale
local y = ui.row(2)                   -- line 2's y at that scale; ui.last_row() the bottom one
```

### Checking what's there

`device_features()` tells you what this achene has, so your script can adapt rather than assume:

```lua
local f = device_features()
-- {api = 1, ports = {"usb", "trs", "sync", "internal"}, sysex = 1024, encoders = 12,
--  keys = 16, screen = {128, 64}, board = 1, ii = true, cv = 0}
if f.api < 1 then error("needs a newer achene firmware") end
if f.cv > 0 then cv(1, 0) end         -- outputs 1 to f.cv are there
```

`api` increases with each addition to the Lua API. The same call works on parterre grids, with `board` and `grid = {cols, rows}` instead of achene's controls. Stock monome devices don't have it, so a script intended for every iii device should check first:

```lua
local f = device_features and device_features() or {api = 0, ports = {"usb"}}
if key_led then key_led(1, 255, 0, 0) end   -- achene's calls exist only on achene
```

## Rules and limits

1. **Events are global functions with these exact names:** `event_enc`, `event_enc_key`, `event_key`, `event_midi`, `event_sysex`, `event_transport`, `event_ii`, `event_sync`. Everything else is `local` or a field of a table.
2. **Never block.** Don't use waiting loops or busy delays. Put anything that happens later in a metro or an event. A stuck script is restarted after 8 s.
3. **Indices start at 1** (encoders, keys, MIDI channels, metros, presets). **Screen pixels start at 0.**
4. **Refresh after drawing:** call `key_led_refresh()` after `key_led`, and `screen_refresh()` after `screen_*`. Draw the screen from a metro (20–30 times a second) when something has changed, rather than from every event: a fast knob turn sends many events.
5. **MIDI values are whole numbers:** 0–127 (pitch bend 0–16383), with channels 1–16. Nothing checks them: a fraction such as 64.5 is sent as 0, and 128 wraps around to 0. Use `clamp` and `math.floor`.
6. **Screen coordinates are whole numbers too:** `screen_pixel(3.5, 0)` is an error. Divide with `//` (as in `w // 2`), or use `math.floor`.
7. **Use at most 200 local variables per function**, including the main chunk. Group state into tables (`S.value`, `S.held`) and functions into tables (`D.page()`).
8. **Memory is limited.** Prefer strings and numbers to tables of tables, reuse tables rather than making new ones in events, and avoid building strings in fast paths. `gh_mem()` prints what Lua holds and its peak. parterre's [memory guide](https://github.com/VoltageFoundryMod/parterre/blob/main/docs/III_LUA_MEMORY_GUIDE.md) explains the techniques.
9. **11 metros** are free (12 in total, one used by `slew`). `metro.init` returns nil when none are left, so check the result.
10. **Use `fs_*` and `pset_*` for files.** Lua's `io` and `os` don't reach the flash or a real clock; use `get_time()` for time.
11. **A line typed or sent to the console** can have at most 512 characters. Uploaded files may have longer lines.
12. **SysEx** arrives whole in `event_sysex(bytes, port)`, up to 1024 bytes (longer messages are dropped). From USB it also reaches `event_midi` in 3-byte pieces. Send it with `midi_sysex(bytes, port)`.
13. **Holding E1 + E8** goes home whatever the script does.
14. **The file's first line** is a `--` comment describing the script; the launcher shows it.

## Testing

### On achene, from the console

You can run Lua lines on achene from greenhouse's console while a script is running:

- `ach_enc(5, 3)`, `ach_enc_key(5, 1)`, `ach_key(3, 1)`: play a control without touching it.
- To look inside a running script, make its state global while testing (`starter = S`), then use `pt(starter.value)` to print a table.
- `gh_mem()`: show Lua's memory and its peak. Use `gh_mem("reset")` before an action to measure it.
- `gh_midi_monitor(true)`: show every MIDI message in and out (greenhouse's MIDI monitor does this for you).
- `ach_inputs()`: show the raw state of every control to check the hardware.

### Testing on a PC

`tools/sim/run.lua` in achene's repository runs a script on a computer with plain Lua 5.4; you don't need an achene connected. It has every achene call, draws the screen as achene does, keeps the key lights, records outgoing MIDI and runs metros on a simulated clock. A test file drives it:

```lua
-- starter_test.lua
enc(5, 3)
check("E5 sends CC 20 at 67", midi() == "B0 20 67", midi())
key(1, 1)
check("K1 plays C2", midi() == "90 48 100")
check("and lights", leds[1][1] == 255)
key(1, 0)
tick(5)                        -- 0.1 s: the frame metro redraws
check("the screen shows it", screen():find("value 67") ~= nil, screen())
```

```sh
lua tools/sim/run.lua starter.lua firmware/third_party/iii/lua/lib.lua starter_test.lua -v
```

In a test:

- `enc(n, d)`, `push(n, z)`, `key(n[, z])`, `event_midi(b1, b2, b3)` and `tick(n)` drive the script. `key` without `z` presses and releases; each tick is 20 ms.
- `midi()` returns what was sent since the last call, for example `"B0 20 67 | 90 48 100"` (status in hex, data in decimal).
- `leds[n]` is `{r, g, b}`; `screen()` gives the screen as text lines.
- `check(name, cond, info)` reports a result; `reset()` starts the script afresh.

The `-v` option prints the screen at each `show()`. It also prints the heap after loading, including the simulator's own screen buffers: about 270 KB for a small script and about 370 KB for trellis, the largest bundled script, which runs on achene with room to spare.

## Reference

Here are the calls a script can make on achene. You can leave out arguments whose descriptions give a default.

<!-- api:begin -->

<!-- Made by tools/api-doc.mjs from greenhouse's js/iii-api.js: edit the entries there, then run make api. -->

### Events

Define these as global functions; achene calls them. An undefined event is ignored.

| call | what it does |
| --- | --- |
| `event_midi(byte1, byte2, byte3, port)` | Define this function to handle incoming MIDI, one message per call; midi_to_msg() turns the bytes into a table. On parterre and achene, port is where it came from: "usb", a port of the device ("trs"; on achene "sync", the sync jack's clock, F8), or "internal" (clock_internal's ticks). SysEx arrives here from USB in 3-byte pieces; event_sysex gets whole messages. |
| `event_sysex(bytes, port)` | Define this to receive whole SysEx messages, F0 to F7, as a string (bytes:byte(i) reads one), with the port they came from. At most 1024 bytes: a longer one is dropped and reported. |
| `event_transport(state, port)` | Define this to hear "start", "stop" and "continue" received, with their port. They reach event_midi too (FA, FC, FB). |
| `event_enc(n, d)` | Define this to handle encoder n (1-based) turning d detents; positive is clockwise. Steps are summed per main-loop pass, so a fast spin is one call with a bigger d. |
| `event_enc_key(n, z)` | Define this to handle encoder n's push: z is 1 pressed, 0 released. |
| `event_key(n, z)` | Define this to handle key n (1-based): z is 1 pressed, 0 released. |
| `event_sync()` | Define this to hear each pulse at the sync in jack. The pulse also arrives as MIDI clock in event_midi when sync_in_config's clock is on. |
| `event_ii(addr, cmd, answer)` | Define this to get the answers to ii_query: the follower's address, the question's command byte, and the answer as a string of its bytes, or nil when the follower didn't answer. lib_ii.lua's ii.event decodes the answers to its getters. |

### Key LEDs

Each key has an RGB LED. Set colours, then show them with `key_led_refresh()`.

| call | what it does |
| --- | --- |
| `key_led(n, r, g, b)` | Sets key n's LED colour (0-255 each); shown at the next key_led_refresh(). |
| `key_led_all(r, g, b)` | Sets every key LED to one colour; shown at the next key_led_refresh(). |
| `key_led_get(n)` | Returns key n's LED colour as r, g, b. |
| `key_led_refresh()` | Sends the key LED colours to the LEDs. |
| `key_led_budget(mA)` | Sets the LEDs' current limit, at most 400 mA (250 by default): every LED is dimmed evenly to stay under it, and no script can turn that off. Returns the limit and the last frame's estimated draw, in mA. |

### Screen

A 128 × 64 monochrome OLED. Pixels are 0-based, (0, 0) top left. Draw, then show it with `screen_refresh()`. Colour `c`: 1 lit, 0 dark, −1 inverted.

| call | what it does |
| --- | --- |
| `screen_clear()` | Clears the screen buffer; shown at the next screen_refresh(). |
| `screen_pixel(x, y, c)` | Sets a pixel (0-based, 128x64): c is 1 on, 0 off, -1 invert (default 1). |
| `screen_line(x0, y0, x1, y1, c)` | Draws a line; c as for screen_pixel. |
| `screen_rect(x, y, w, h, c, fill)` | Draws a rectangle's outline, or fills it with fill true; c as for screen_pixel. |
| `screen_circle(x, y, r, c, fill)` | Draws a circle of radius r around x, y: its outline, or filled with fill true; c as for screen_pixel (each pixel drawn once, so -1 inverts cleanly). |
| `screen_bitmap(x, y, w, h, bits, c)` | Draws a 1-bit image w x h from the string bits: row by row from the top, MSB first, each row padded to whole bytes (the drawBitmap layout of Adafruit GFX). Set bits are drawn with c (as for screen_pixel); clear bits leave the screen as it is. Too few bytes is an error. |
| `screen_text(x, y, s, c)` | Draws text in an 8-row line from y down (the norns font's baseline is y + 6); returns the x after it. c as for screen_pixel. |
| `screen_text_width(s)` | Width of s in pixels in the current font, including the 1 px gap after it. |
| `screen_font(n, scale)` | Picks the font: 1 norns (default, proportional), 2 a fixed 5x7; scale 1-4 (default 1) draws each font pixel as a scale x scale block, so a line is 8 x scale rows tall and screen_text_width grows by the same factor. |
| `screen_refresh()` | Shows what was drawn; only the pages that changed are sent to the OLED. |
| `screen_contrast(v)` | Sets the OLED's contrast, 0-255. |
| `screen_invert(on)` | Inverts the whole OLED (hardware, no redraw). |
| `screen_type(t)` | Sets the OLED controller: "ssd1309" (the 2.42" module, default), "sh1106" or "ssd1306". Returns true: the screen is on SPI, which can't tell whether one answered. |
| `screen_present()` | true if an OLED answered at start-up or the last screen_type(). |

### MIDI

Every message a script sends goes out over USB and the TRS jack. Channels are 1–16.

| call | what it does |
| --- | --- |
| `midi_to_msg(data)` | Decodes a table of MIDI bytes into a labeled table, e.g. { type = "note_on", note = 60, vel = 100, ch = 1 }. |
| `midi_out(msg, port)` | Sends a table: raw bytes, or a message table like the ones midi_to_msg() returns. On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_note_on(note, vel, ch, port)` | Sends a note on (defaults: note 66, vel 100, ch 1; channels 1-16). On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_note_off(note, vel, ch, port)` | Sends a note off (defaults: note 66, vel 100, ch 1). On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_cc(cc, val, ch, port)` | Sends a control change (defaults: cc 1, val 100, ch 1). On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_tx(byte1, byte2, byte3, port)` | Sends one raw MIDI message; only the message's own bytes go out (a clock, F8, is one byte). On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_tx_many(bytes, port)` | Sends a table of raw bytes, three at a time through midi_tx(); midi_out() uses it for raw tables. On parterre and achene, port names where it goes ("usb", "trs" ...); without it, the ports midi_dest() set (every port by default). Stock iii ignores it. |
| `midi_dest(port, ...)` | Sets the ports a message goes to when a send names none: "usb", "trs" ..., or "all" (every port that sends, as when a script starts). Returns their names; with no arguments it only returns them. An unknown port is an error. |
| `midi_sysex(bytes, port)` | Sends one SysEx message given as a string from F0 to F7 (e.g. "\xF0\x7D\x01\xF7"), to port or the default ports. |

### MIDI clock

achene as the clock, the tempo of the one coming in, and start and stop. The clock itself arrives in event_midi (F8).

| call | what it does |
| --- | --- |
| `clock_internal(bpm, port)` | Runs the internal clock: MIDI clock (F8, 24 a beat) at bpm (20-300), timed in C so a busy script doesn't delay it, to port, to no port with "none", or to midi_dest()'s ports without one. The script gets each tick in event_midi, as F8 from the port "internal". Called again, it changes the tempo in step. clock_internal(false) stops it; clock_internal() returns the tempo, or false. A Start the script sends brings the next tick to now. Stopped when the script ends. |
| `bpm, port = clock_bpm()` | The tempo of the MIDI clock coming in, measured over the last beat (to a tenth), and the port it comes from; nil when none has come in the last second. |

### ii

achene leads the I²C bus at J2 (Teletype followers: Just Friends, TXo, ER-301 ...). Calls queue; C sends them without waiting on the bus. lib_ii.lua names the followers' commands.

| call | what it does |
| --- | --- |
| `ii_tx(addr, bytes)` | Queues an ii message for the follower at addr (0-127): bytes is a string of 1-16 bytes, the command first, then its arguments as the follower reads them (string.pack builds them; lib_ii.lua does it for Just Friends, TXo and ER-301). Sent from C without waiting on the bus; returns false when the queue (32) is full. A follower that never answers is reported once on the console. |
| `ii_query(addr, bytes, n)` | Queues an ii question: sends bytes as ii_tx does, then reads n bytes (1-16) back, which arrive in event_ii. Returns false when the queue is full. |
| `ii_speed(khz)` | Sets the ii bus speed, 10-400 kHz (100 at start-up, right for Eurorack ribbons; 400 on a short bus). Returns it; ii_speed() only returns it. |

### CV and gates

Up to two Eurorack expanders on J20, 8 CVs (±5 V, 1 V an octave) and 8 gates each. Lua sets targets; a 1 kHz timer in C glides and writes them. Say what is there with cv_config once; the cv_cal tool calibrates.

| call | what it does |
| --- | --- |
| `cv(n, volts)` | Sends CV output n (1-8, 9-16 on a second expander) toward volts, -5 to 5 (clamped), at its slew time; calibrated, so 1 V is an octave. Returns where the output is now; cv(n) only returns it. A 1 kHz timer in C does the glide and the writes. An error when n isn't there: run cv_config first. |
| `cv_slew(n, ms)` | Sets the time a change of CV n takes, 0 (at once, the default) to 60000 ms, in a straight line. Returns it; cv_slew(n) only returns it. |
| `gate(n, on)` | Sets gate output n high (true, or a number other than 0) or low (false, nil or 0). Returns it as true or false; gate(n) only returns it. A trigger is a gate set high and set low again from a metro or clock coroutine a few ms later. |
| `cv_cal(n, offset, scale)` | Saves CV n's calibration to flash: the output is made from volts × scale + offset (offset under 1 V, scale 0.8-1.25, 1 if left out). cv_cal(n, false) clears it; cv_cal(n) returns offset, scale. The cv_cal tool (ach_tool('cv_cal.lua')) measures them. |
| `cv_config(units, dac)` | Says what is on the CV expander header and saves it to flash: units, the expanders chained there (0, 1 or 2; 8 CVs and 8 gates each), and dac, their DAC family: "ad5676" (AD5672R/AD5676R, the default) or "dac80508" (DAC60508/DAC80508). Returns units, dac; cv_config() only returns them. device_features().cv follows it. |

### Clock sync and MIDI thru

The sync jacks (5 V pulses) and MIDI passed on in C.

| call | what it does |
| --- | --- |
| `sync_out_config(ppqn, ms, follow)` | Sets the sync out jack: a pulse every 24/ppqn MIDI clocks (ppqn divides 24; default 2), ms long (1-1000; default 15), following "auto" (the clock received while one arrives, else the one sent; default), "received", "sent" or "off". Keeps what is left out; returns ppqn, ms, follow. Start restarts the count; Stop holds the pulses. |
| `sync_in_config(ppqn, clock)` | Sets the sync in jack: pulses at ppqn (divides 24; default 2); with clock true (default) each pulse becomes MIDI clock received, its 24/ppqn clocks spread over the last pulse's interval. Returns ppqn, clock. |
| `sync_pulse()` | Sends one pulse at sync out now (works with follow "off"). |
| `midi_thru(usb_trs, trs_usb, trs_trs, clock)` | Passes incoming MIDI on in C, before the script sees it: USB to TRS, TRS to USB, TRS to TRS; clock true passes real time and song position too (the sync jack's clock never). A missing argument is off; all off at power-up. midi_thru() returns the four. |

### Metros (timers)

12 metros; `slew` takes one, so a script has 11. `metro.init` returns nil when none are left.

| call | what it does |
| --- | --- |
| `m = metro.init(callback, time_sec, count)` | Creates a metro that calls callback every time_sec seconds, count times (optional; forever without it). Start it with m:start(). |
| `m:start(time, count)` | Starts the metro, optionally with a new time and count. Call again to restart. |
| `m:stop()` | Stops the metro. |
| `m.time = 0.1` | Changes the metro's interval in seconds. |
| `metro.free(m.id)` | Frees the metro. |
| `metro.free_all()` | Frees all metros. |

### Slew

Glides a value over time, calling back with each step (on a 10 ms metro).

| call | what it does |
| --- | --- |
| `id = slew.new(callback, start_val, end_val, time_sec, q)` | Moves from start_val to end_val over time_sec, calling callback(value) in steps of q (default 1). Returns an id. |
| `slew.to(id, end_val, time)` | Sends a running slew to a new destination from where it is now, optionally with a new time. |
| `slew.freeze(id)` | Pauses the slew; slew.to() resumes it. |
| `slew.allfreeze()` | Pauses all slews. |
| `slew.stop(id)` | Stops and removes the slew. |
| `slew.allstop()` | Stops and removes all slews. |

### Presets

Tables saved to and read from flash, numbered per name.

| call | what it does |
| --- | --- |
| `pset_init(name)` | Sets the name of the preset files read and written below (pset_<name>_<n>.lua). |
| `pset_write(index, table)` | Saves table as preset number index. |
| `table = pset_read(index)` | Returns preset number index, or nil if there is none. |
| `pset_delete(index)` | Deletes preset number index. |

### Files

The flash filesystem: scripts, presets, data.

| call | what it does |
| --- | --- |
| `fs_list_files()` | Returns a table of file names. |
| `fs_read_file(name)` | Returns a file's contents as a string, or false. |
| `fs_write_file(name, text)` | Writes text to a file, replacing it. |
| `fs_run_file(name)` | Runs a Lua file and returns its results. |
| `fs_remove_file(name)` | Deletes a file. |
| `fs_file_size(name)` | Returns a file's size in bytes. |
| `fs_free_space()` | Returns the free space in bytes. |
| `fs_reformat()` | Erases every file. |

### Helpers

| call | what it does |
| --- | --- |
| `dostring(lua_command)` | Runs a string as Lua code. |
| `get_time()` | Returns the time in seconds, with microsecond precision. |
| `ps(formatted_string, ...)` | Prints a formatted string, like printf (string.format). |
| `pt(table)` | Prints a table's keys and values. |
| `clamp(n, min, max)` | Returns n limited to min..max. |
| `round(n, quant)` | Returns n rounded to the nearest multiple of quant (default 1). |
| `linlin(n, slo, shi, dlo, dhi)` | Maps n from the range slo..shi to dlo..dhi. |
| `wrap(n, min, max)` | Returns n wrapped into min..max. |

### achene system and testing

| call | what it does |
| --- | --- |
| `enc_count()` | How many encoders achene has: 12. |
| `key_count()` | How many keys achene has: 16. |
| `ach_board_rev()` | The board's revision, read from its straps: 0 for rev A, 1 for rev 1.1. |
| `ach_led(r, g, b)` | Takes over the board's status LED (0-255 each, brightness from the brightest channel); ach_led() gives it back. |
| `ach_enc(n, d)` | Injects an encoder turn of d detents (clamped to ±1000), as if from the hardware (greenhouse's achene view, tests). |
| `ach_enc_key(n, z)` | Injects an encoder push or release, as if from the hardware. |
| `ach_key(n, z)` | Injects a key press or release, as if from the hardware. |
| `ach_inputs()` | Prints the raw input chain (1 = open) and the scan rate: the quickest wiring check. |
| `ach_home()` | Goes home, as holding E1 + E8 pushed for a second does: all notes off on every channel, LEDs and screen cleared, Lua restarted with lib.lua and init.lua. |
| `ach_from_home()` | true once after going home (so a launcher can skip its autostart), false after any other start. |
| `ach_launcher()` | Runs the launcher built into the firmware, from a script or the REPL. |
| `ach_tools()` | The firmware's built-in tools (the hardware test, CV calibration), as {name, first line} pairs: the launcher's tools page. |
| `ach_tool(name)` | Runs a built-in tool from the firmware's copy, as fs_run_file runs a file: ach_tool("test.lua"), ach_tool("cv_cal.lua"). Tools are never files on the device. |
| `ach_read_head(name, n)` | Returns a file's first n bytes (default 256, at most 4096), stopping at a NUL; nil if there's no such file. Reads a big script's first line or its VERSION line without loading it whole. |
| `ach_mirror(on)` | Streams the key LEDs as ^^achled(<rrggbb per key>) when they change and each changed screen page as ^^achscr(<page 0-7>,<256 hex>) (128 column bytes, bit 0 the top row), for greenhouse's achene view. Sends everything once when turned on, and turns itself off when the serial port closes. |

### iii system and REPL

| call | what it does |
| --- | --- |
| `help()` | Prints the API summary. |
| `device_id()` | Returns the device name, e.g. "grid". |
| `device_features()` | What this device has, as a table: api (an integer raised with each addition to the Lua API), ports (the MIDI port names), sysex (the largest received), then the device's own: parterre adds board and grid = {cols, rows}; achene adds encoders, keys, screen = {w, h}, board, ii and cv. |
| `device_version()` | Returns the firmware version. |
| `device_reset()` | Reboots the device. |
| `ls()` | Lists the files. |
| `cat(file)` | Prints a file. |
| `rm(file)` | Deletes a file. |
| `mem()` | Prints the memory Lua uses, in KB. |
| `gc()` | Runs a full garbage collection, then mem(). |
| `require(file)` | Runs a file and returns what it returns. |
| `first(file)` | Makes file run at startup (writes init.lua); first() with no file removes init.lua. |

### greenhouse tools

Calls greenhouse uses; a script rarely needs them. The same on parterre.

| call | what it does |
| --- | --- |
| `gh_mem(quiet)` | Prints the C heap in KB and returns free, largest, used, peak, total, high_water (bytes); gh_mem(true) only returns them. On achene it also prints Lua's own memory and its exact peak since the script started, returns them after the others (lua, lua_peak), and gh_mem("reset") starts that peak again, to measure one action. The high water counts from power-up and survives a VM restart. |
| `gh_dump_file(name)` | Prints a file as base64 lines (128 characters each), then "size crc32" (CRC-32 as 8 hex digits) on a line of its own, and returns size, crc32. Reads in small pieces, so it works on files too big for cat() (used by backups). |
| `gh_rename_file(old, new)` | Renames a file in one step (one littlefs operation, safe against a power cut), replacing new if it exists. Returns true, or nil and a message. |
| `gh_board()` | Returns the board this firmware is built for, e.g. "rp2040_zero" or "pico2" (picks the update file). |
| `gh_midi_monitor(on)` | Reports every MIDI message sent and received as ^^midi(<i\|o>,<b1>,<b2>,<b3>) lines, bytes in hex (the MIDI monitor). Off by default. |
| `gh_midi_counts(on)` | Reports ^^midic(<in>,<out>,<bpm x10>) lines: message totals since boot and the clock tempo (0 without a recent clock), at most twice a second and only when they change. |

<!-- api:end -->
