# Two Neurologies

A self-paced course for autistic and allistic partners, adapted from Cort Craven's book in progress on autistic–allistic relationships. Part of Creative Mode Counseling.

Planned address: https://neurologies.creativemodecounseling.com/ (not published yet).

## Build

    pip install -r requirements.txt
    python build.py            # builds _site/
    python build.py --serve    # http://localhost:8000

Deploys and narration run by hand from the Actions tab until launch. See `PROJECT-GUIDE.md`.

## Edit

| File | What it controls |
| --- | --- |
| `content/curriculum.yml` | Parts and module titles; `live: true` turns a module on |
| `content/modules/NN/lesson-N.md` | Lesson text |
| `content/modules/NN/module.yml` | Goals, pause questions, Notice items, takeaways, reflection, Talk about it |
| `content/pages/` | Before you begin, support, accessibility, safety plan |

Never rename the `tn-` storage keys or reword a Notice item on a live module: people's saved answers depend on them.

## Checks

`tools/checks/check.py` tests links, script errors, sideways scrolling, and accessibility in five display modes. The bar is zero problems.

© 2026 Cort Craven. All rights reserved. See `LICENSE`.
