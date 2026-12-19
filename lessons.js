/* Each pair contains English first, then Malayalam. Answer indices start at zero. */
(function (root) {
  const units = [
    {
      id: 'groups',
      title: ['Social groups', 'സാമൂഹിക കൂട്ടങ്ങൾ'],
      paragraphs: [
        ['A group forms when people interact and recognise a connection with one another. A queue at a bus stop is a gathering. A study circle that meets every Sunday has a shared purpose and regular interaction.', 'ആളുകൾ പരസ്പരം ഇടപെടുകയും തങ്ങൾ തമ്മിലുള്ള ബന്ധം തിരിച്ചറിയുകയും ചെയ്യുമ്പോൾ ഒരു സാമൂഹിക കൂട്ടം രൂപപ്പെടുന്നു. ബസ് സ്റ്റോപ്പിലെ ക്യൂ ആളുകളുടെ ഒരു ഒത്തുചേരലാണ്. എല്ലാ ഞായറാഴ്ചയും യോഗം ചേരുന്ന പഠനസംഘത്തിന് പൊതുവായ ലക്ഷ്യവും പതിവായ ആശയവിനിമയവുമുണ്ട്.'],
        ['In a primary group, close personal ties matter. In a secondary group, a specific task often brings people together. Two members of an exam committee may also be close friends. Their relationship depends on the setting.', 'പ്രാഥമിക കൂട്ടത്തിൽ വ്യക്തിബന്ധങ്ങൾക്കാണ് പ്രാധാന്യം. ദ്വിതീയ കൂട്ടത്തിൽ പലപ്പോഴും ഒരു പ്രത്യേക ജോലിയാണ് ആളുകളെ ഒരുമിപ്പിക്കുന്നത്. പരീക്ഷാ സമിതിയിലെ രണ്ട് അംഗങ്ങൾ അടുത്ത സുഹൃത്തുക്കളുമാകാം. സന്ദർഭത്തിനനുസരിച്ച് അവരുടെ ബന്ധത്തിന്റെ സ്വഭാവം മാറുന്നു.']
      ],
      questions: [
        {prompt:['Which example shows regular group interaction?', 'പതിവായ പരസ്പര ഇടപെടലിന് ഉദാഹരണം ഏത്?'],options:[['A weekly study circle','ആഴ്ചതോറും കൂടുന്ന പഠനസംഘം'],['A bus queue','ബസ് ക്യൂ'],['Strangers at a crossing','റോഡ് മുറിച്ചുകടക്കുന്ന അപരിചിതർ']],key:0,why:['The study circle meets repeatedly for a shared purpose.','പഠനസംഘം ഒരു പൊതുലക്ഷ്യത്തിനായി പതിവായി കൂടുന്നു.']},
        {prompt:['What usually connects a secondary group?', 'ദ്വിതീയ കൂട്ടത്തെ സാധാരണയായി ബന്ധിപ്പിക്കുന്നത് എന്താണ്?'],options:[['A common birthday','ഒരേ ജന്മദിനം'],['A specific task','ഒരു പ്രത്യേക ജോലി'],['A family tie','കുടുംബബന്ധം']],key:1,why:['People can work towards a goal without knowing one another well.','അടുത്ത വ്യക്തിബന്ധമില്ലാതെയും ഒരു ലക്ഷ്യത്തിനായി പ്രവർത്തിക്കാം.']}
      ]
    },
    {
      id: 'roles',
      title: ['Status and role', 'പദവിയും ധർമവും'],
      paragraphs: [
        ['Status is the position someone holds in a social setting. A role is the behaviour expected of someone in that position. A class representative holds a position. Collecting classmates’ feedback is part of the role.', 'ഒരു സാമൂഹിക സാഹചര്യത്തിൽ വ്യക്തിക്കുള്ള സ്ഥാനമാണ് പദവി. ആ സ്ഥാനത്തുള്ള വ്യക്തിയിൽ നിന്ന് പ്രതീക്ഷിക്കുന്ന പെരുമാറ്റമാണ് ധർമം. ക്ലാസ് പ്രതിനിധി എന്നത് പദവിയാണ്. സഹപാഠികളുടെ അഭിപ്രായങ്ങൾ ശേഖരിക്കുന്നത് ആ പദവിയുടെ ധർമത്തിൽപ്പെടുന്നു.'],
        ['Role conflict occurs when duties from different positions compete. A student who also works may have an exam and a work shift at the same time.', 'വ്യത്യസ്ത പദവികളിലെ ഉത്തരവാദിത്വങ്ങൾ തമ്മിൽ ഏറ്റുമുട്ടുമ്പോൾ ധർമസംഘർഷം ഉണ്ടാകുന്നു. പഠനത്തോടൊപ്പം ജോലി ചെയ്യുന്ന ഒരാൾക്ക് പരീക്ഷയും ജോലിയും ഒരേ സമയത്ത് വരുന്നത് ഉദാഹരണമാണ്.']
      ],
      questions: [
        {prompt:['Which is a status?', 'പദവിക്ക് ഉദാഹരണം ഏത്?'],options:[['Writing minutes','യോഗവിവരണം എഴുതൽ'],['Collecting feedback','അഭിപ്രായം ശേഖരിക്കൽ'],['Class representative','ക്ലാസ് പ്രതിനിധി']],key:2,why:['The representative holds a position. The other choices describe actions.','പ്രതിനിധി ഒരു സ്ഥാനമാണ്. മറ്റു രണ്ടും പ്രവൃത്തികളാണ്.']},
        {prompt:['When might a working student face role conflict?', 'ജോലി ചെയ്യുന്ന വിദ്യാർഥിക്ക് എപ്പോൾ ധർമസംഘർഷം നേരിടാം?'],options:[['An exam overlaps a shift','പരീക്ഷയും ജോലിയും ഒരേ സമയത്ത് വരുമ്പോൾ'],['A class ends early','ക്ലാസ് നേരത്തെ തീരുമ്പോൾ']],key:0,why:['The duties of the two positions demand the same time.','രണ്ട് പദവികളിലെയും ചുമതലകൾ ഒരേ സമയത്ത് നിർവഹിക്കേണ്ടിവരുന്നു.']}
      ]
    }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = units;
  else root.studyUnits = units;
})(globalThis);
