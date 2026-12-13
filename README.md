# Amer Karim — Threads and Tapping (اللولبات وثقب اللولبة)

An Arabic workshop page on the metric screw thread: the drill to bore before tapping, the thread's depth and its two diameters, the helix angle and the threads per inch, and how to identify a bolt you have measured. Cutting Speed and Feed covers the lathe and Limits and Fits covers tolerances; the thread itself was the gap.

Live page: https://amerkarim2.github.io/Amer-Karim-Threads-and-Tapping/

## What it does

**Card 1 — the tapping drill.** For a metric thread of nominal diameter M and pitch P,

    tapping drill = M − P        depth = 0.6134 P
    minor diameter = M − 1.2269 P        effective diameter = M − 0.6495 P

The page reports the drill, the depth of the thread, the minor diameter and the effective diameter. The default M8 × 1.25 gives a 6.75 mm drill, a 0.767 mm deep thread, a 6.466 mm minor diameter and a 7.188 mm effective diameter.

**Card 2 — the helix.** The thread winds up the effective diameter, so

    tan λ = P / (π × d_effective)        threads per inch = 25.4 / P

The page reports the helix angle and the threads per inch. The default M8 × 1.25 gives 3.1687° and 20.32 threads per inch.

**Card 3 — identifying a bolt.** With a measured major diameter and a measured pitch, the page picks the nearest size from the coarse metric series M3 to M24, says whether the pitch you measured is the coarse one or a fine one, and gives the tapping drill for the thread you actually have. The default 7.9 mm at 1.2 mm comes out as an M8 with a fine pitch and a 6.8 mm drill. When the measured pitch is exactly a standard coarse pitch and that size is within 1.5 mm of the measured diameter, the pitch decides: a worn or rolled thread measures under size, and a 10.9 mm crest with a 1.75 mm pitch is an M12, not an M10 with an odd pitch.

## Refusals (all in Arabic)

- A diameter, a pitch or a measured value of zero or less.
- A pitch equal to or larger than the diameter, which is not a thread.
- A measured diameter outside the M3 to M24 range of the table, so the page says so instead of guessing.
- Anything that is not a number.

## Limits

- The formulas are the ISO metric 60° thread with the rounded constants 0.6134, 1.2269 and 0.6495. A Whitworth or a unified thread has a different flank angle and different constants.
- The table holds the coarse series from M3 to M24 only. Fine pitches are recognised when measured but are not listed, and nothing above M24 is identified.
- The tapping drill is the usual diameter less the pitch, which suits a hand tap in ordinary material. A harder material, a forming tap or a deep hole would want a different hole.
- No tolerances, no classes of fit and no thread gauges: those belong to Limits and Fits.
- The page does not give the tensile strength of a bolt or the torque to tighten it.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.