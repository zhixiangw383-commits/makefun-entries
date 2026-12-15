# Milo Lock Formula

A program that prints one reusable AI-video formula (under 1,000 characters)
for a short animated story starring Milo, an original character. Six numbered
steps lock the character's identity anchors and reference sheet, the shot
prompt template, continuity (seed / hero reference / LoRA), one steady voice
with lip-sync and mixed sound, finishing QC and export settings, and a
troubleshooting checklist with a reject rule. Swap `{action}` and
`{scene/time}` per shot to reuse it end to end.

## Run

```sh
python3 main.py        # prints the formula
python3 test_formula.py  # length + rubric-coverage checks
```

No dependencies, no network, no secrets.
