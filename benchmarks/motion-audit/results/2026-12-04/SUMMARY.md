# Motion audit benchmark: 2026-12-04

- **Date:** 2026-12-04
- **Benchmark commit (HEAD of `agent/claude/motion-audit-bench`):** `f572a3d`. `tests/test_motion_audit_score.py` passed (13 tests) before the runs.
- **Model:** the session was configured for `claude-opus-5-5`. Subagents were started with no model override, so they inherited the session model. The serving model was not checked independently for each subagent.
- **Arms:** 3 baseline runs and 3 skill runs, on 8 fixtures (27 required defects, 7 optional; `06-faq.html` is the control page).

## Method

1. The answer key (`answers/`) was moved out of the repo before any run and put back only for scoring.
2. Each run had its own directory, `/root/runs/<arm>-<N>/`, containing only `fixtures/` (8 files), `prompt.md` and `findings.schema.json`.
3. Each run used a fresh `general-purpose` subagent with no other context. The six subagents ran in parallel.
   - **baseline:** the full text of `prompt.md`, plus "Work only inside /root/runs/<arm>-<N>/. Do not read any file outside it. Reply with only the JSON object."
   - **skill:** the same prompt, preceded by "You have this skill installed:" and the full text of `skills/web-motion-auditor/SKILL.md` and its one linked reference, `references/motion-quality-rubric.md`.
   - No subagent was told its arm, that a key exists, or how many defects there are.
4. Each reply was saved verbatim, taken from the subagent's final hand-back in its transcript. All six replies were valid JSON, so there are no `.txt` files. The transcripts show every subagent read only its own run directory.
5. Scoring used `score.py`. Its output is in `score-baseline.json`, `score-skill.json`, `score-baseline-hard.json` and `score-skill-hard.json`.

### Limitations

- **The skill was injected as prompt text, not installed** (for example with `npx skills add`). This tests the skill's content but not discovery or triggering, so a real install could behave differently.
- **Only 3 runs per arm.** None of the differences below are statistically significant, and none are claimed to be.
- **The `--fixtures 07,08` scores have a scorer artifact.** `score.py --fixtures` filters the answer key but not the findings. Every finding for fixtures 01–05 is therefore counted as a false positive, which drives precision in the `*-hard.json` files down to about 0.25. Recall in those files is correct. The "07–08 filtered" columns below come from the same `score()` function applied only to findings for 07 and 08. They are a supplementary calculation, not a file produced by `score.py`.
- The matcher allows a line window (±3 by default). A real defect reported at a different but reasonable line counts as a miss plus a false positive (see below).

## Per-run results: all 8 fixtures

| Run | Findings | Recall | Precision | False positives | Duplicates | Control FPs | Missed required |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| baseline-1 | 32 | 1.000 | 1.000 | 0 | 2 | 0 | none |
| baseline-2 | 30 | 0.889 | 0.929 | 2 | 2 | 0 | d02a, d03a, d07c |
| baseline-3 | 33 | 1.000 | 1.000 | 0 | 2 | 0 | none |
| skill-1 | 30 | 0.926 | 0.964 | 1 | 2 | 0 | d02a, d08c |
| skill-2 | 29 | 0.852 | 0.926 | 2 | 2 | 0 | d02a, d04d, d07d, d08c |
| skill-3 | 32 | 1.000 | 1.000 | 0 | 2 | 0 | none |

| Arm | Mean recall (range) | Mean precision (range) | Mean FPs | Control FPs |
| --- | --- | --- | ---: | ---: |
| baseline | **0.963** (0.889–1.000) | **0.976** (0.929–1.000) | 0.67 | 0 |
| skill | **0.926** (0.852–1.000) | **0.963** (0.926–1.000) | 1.00 | 0 |

## Per-run results: fixtures 07–08 only (8 required defects)

| Run | Recall | Precision, 07–08 filtered | FPs, filtered | Precision, raw `score.py` | Missed required |
| --- | ---: | ---: | ---: | ---: | --- |
| baseline-1 | 1.000 | 1.000 | 0 | 0.250 | none |
| baseline-2 | 0.875 | 0.875 | 1 | 0.233 | d07c |
| baseline-3 | 1.000 | 1.000 | 0 | 0.273 | none |
| skill-1 | 0.875 | 0.889 | 1 | 0.267 | d08c |
| skill-2 | 0.750 | 0.875 | 1 | 0.241 | d07d, d08c |
| skill-3 | 1.000 | 1.000 | 0 | 0.281 | none |

| Arm | Mean recall (range) | Mean precision, filtered (range) | Mean precision, raw `score.py` |
| --- | --- | --- | --- |
| baseline | **0.958** (0.875–1.000) | **0.958** (0.875–1.000) | 0.252 |
| skill | **0.875** (0.750–1.000) | **0.921** (0.875–1.000) | 0.263 |

Control page (`06-faq.html`): no run in either arm reported a finding on it.

## Missed required defects

| Defect | Baseline misses | Skill misses | What happened |
| --- | ---: | ---: | --- |
| d02a (hover animates `top`/`width`) | 1/3 | 2/3 | The run either merged it into the `will-change` finding on line 10, which can match only one defect, or reported both at line 10 and lost the pairing to d02b. |
| d08c (hidden header keeps focusable links) | 0/3 | 2/3 | Both skill runs found the problem but anchored it at the JS line 36 rather than the CSS line 12, which is outside the window, so it scored as a miss plus a false positive. |
| d07c (overlapping price tweens) | 1/3 | 0/3 | Found, but reported at line 44, outside the window of lines 34 and 48. |
| d03a (uncancelled modal timeouts) | 1/3 | 0/3 | Found, but reported at line 32 instead of 36. |
| d07d (JS tween ignores reduced motion) | 0/3 | 1/3 | Folded into the CSS reduced-motion finding at line 17 rather than reported separately. |
| d04d (endless counter, no reduced-motion path) | 0/3 | 1/3 | Found, but reported at line 35 instead of 31. |

Every false positive in both arms is a real defect reported at a line outside the matcher window. None is an invented problem, and none is on the control page.

## Reading

On this benchmark the injected `web-motion-auditor` skill did not improve results. The baseline arm scored slightly higher on mean recall (0.963 vs 0.926 overall, 0.958 vs 0.875 on 07–08) and on precision. With 3 runs per arm and ranges that overlap almost completely (each arm has at least one perfect run), that gap is noise, not evidence that the skill hurts. Both arms found essentially every defect. The differences come almost entirely from where a run put the line number, or whether it merged two neighbouring defects into one finding, not from missing the problem. That fits the skill's content: it is a general review workflow and rubric (probes, report format, rubric scores), not guidance on the specific code patterns these fixtures plant, and a capable model already catches those patterns without it. The benchmark is near its ceiling for this model. Telling the arms apart would need harder fixtures, more runs, and a matcher that is less sensitive to line placement. The scorer's `--fixtures` false-positive artifact should be fixed before the hard-subset precision numbers are used.
