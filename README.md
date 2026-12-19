# EduRacer Study Kit

A small, independent set of study tools in English and Malayalam. Use the starter lessons as examples, or replace them with a topic you teach. This repository contains original sample content. It runs without EduRacer Academy accounts, private course files, external APIs or a database.

**മലയാളത്തിൽ പരീക്ഷിക്കാം** — പാക്കേജ് തുറന്ന് `index.html` ബ്രൗസറിൽ തുറക്കുക. മുകളിലെ **മലയാളം** ബട്ടൺ അമർത്തുക. ഒരു യൂണിറ്റ് വായിച്ച ശേഷം ക്വിസ് ചെയ്യാം. ഗ്രേഡ് കണക്കാക്കാൻ ഓരോ വിഷയത്തിന്റെയും ക്രെഡിറ്റും ഗ്രേഡ് പോയിന്റും നൽകുക.

## Run it

Download the source, extract the folder and open **index.html** in a modern browser. No install or build is required. For a stable local storage origin, you can instead run the following in the extracted directory, then open http://127.0.0.1:8000/.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

| Tool | Try this |
| --- | --- |
| Bilingual reader | Switch language while reading the second unit. The same unit stays selected. |
| Practice quiz | Answer both questions, check the explanation and try again. Your best result is retained. |
| Reading progress | Mark one of the two example units as read. The tracker shows 50%. Quiz attempts are tracked separately. |
| GPA calculator | Start with the sample courses. Add a second semester with 2 credits at 10 points. The combined result is 8.25. |

The progress tracker stores the language, current unit, read flags and best scores under `eduracer.study-kit.v1` in local browser storage where available. Local file storage varies between browsers. On a shared device, use **Reset study progress** before leaving. Scores are practice feedback only. Grade entries live in memory and clear on reload.

## Adapt a lesson

In [lessons.js](lessons.js), give each unit a unique stable ID. Supply each title, paragraph, prompt, option and explanation as an English and Malayalam pair. The first option has answer index 0. If the assessment changes substantially, use a new ID to separate older scores. Only include material you have permission to share.

## Reuse the calculation functions

[study.js](study.js) exposes `StudyKit` in the browser and supports CommonJS in Node.js.

```js
const { summary } = require('./study.js');
const { semesters, overall } = summary([
  [{ credits: 4, points: 8 }, { credits: 2, points: 7 }],
  [{ credits: 2, points: 10 }]
]);
console.log(semesters[0].gpa.toFixed(2)); // 7.67
console.log(overall.gpa.toFixed(2));      // 8.25
```

SGPA uses the sum of each course’s credits times its points divided by semester credits. CGPA uses the same formula across all entered courses, without rounding the semester values first. The demo accepts up to 12 semesters, positive credits up to 1,000 per row and grade points from 0 through 10. It does not apply university-specific rules for repeats, exemptions or rounding. This is an independent estimator.

## Check a change

With Node.js 20 or later, run `node --test`. No npm dependencies are needed. Also try both languages, keyboard input, a narrow screen, saving progress and clearing it. Use invented records for bug reports.

## Licence

[MIT](LICENSE) applies to the files in this standalone kit. The separate EduRacer Academy LMS, its course materials and branding are outside this package. No affiliation with a university is implied.
