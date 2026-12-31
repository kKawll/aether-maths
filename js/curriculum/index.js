// Assemble Lycée (2nde -> Expertes) and Prépa (MPSI, PCSI, MP, PC, PSI) into unified CurriculumAPI
(function() {
  const lyceeYears = [
    window.CURRICULUM_SECONDE,
    window.CURRICULUM_PREMIERE,
    window.CURRICULUM_TERMINALE,
    window.CURRICULUM_EXPERTES
  ].map((y) => Object.assign({}, y, { cycle: "lycee", trackKey: "lycee" }));

  const prepaYears = [
    window.CURRICULUM_MPSI,
    window.CURRICULUM_PCSI,
    window.CURRICULUM_MP,
    window.CURRICULUM_PC,
    window.CURRICULUM_PSI
  ].map((y) => Object.assign({}, y, { cycle: "prepa", trackKey: y.id }));

  window.CURRICULUM = [...lyceeYears, ...prepaYears];

  // Merge extended curriculum chapters cleanly into their matching year & theme
  const allExtEntries = [
    ...(window.CurriculumExt_Lycee || []),
    ...(window.CurriculumExt_PrepaSup || []),
    ...(window.CurriculumExt_PrepaSpe || []),
    ...(window.CurriculumExt_V13 || []),
    ...(window.CurriculumExt_V14 || [])
  ];
  for (const entry of allExtEntries) {
    const targetYear = window.CURRICULUM.find((y) => y.id === entry.yearId);
    if (!targetYear) continue;
    const targetTheme =
      targetYear.themes.find((t) => t.id === entry.themeId) || targetYear.themes[0];
    if (!targetTheme) continue;
    if (!targetTheme.chapters.some((c) => c.id === entry.chapter.id)) {
      targetTheme.chapters.push(entry.chapter);
    }
  }

  const detailsMap = Object.assign({}, window.COURS_DETAILS_1 || {}, window.COURS_DETAILS_2 || {});
  const chapterMap = {};
  const orderedChapters = [];

  for (const year of window.CURRICULUM) {
    for (const theme of year.themes) {
      for (const ch of theme.chapters) {
        const extraSections = detailsMap[ch.id] || [];
        const mergedSections = ch.sections.map((sec, idx) => {
          const ext = extraSections[idx];
          if (!ext) return sec;
          return Object.assign({}, sec, {
            content: ext.content || sec.content,
            tip: ext.tip || sec.tip || null,
            example: ext.example || sec.example
          });
        });

        const enriched = Object.assign({}, ch, {
          sections: mergedSections,
          cycle: year.cycle,
          trackKey: year.trackKey,
          prepaYear: year.prepaYear || null,
          yearId: year.id,
          yearName: year.name,
          yearShort: year.shortName,
          themeId: theme.id,
          themeName: theme.name,
          themeIcon: theme.icon
        });
        chapterMap[ch.id] = enriched;
        orderedChapters.push(enriched);
      }
    }
  }

  window.CurriculumAPI = {
    years: window.CURRICULUM,
    lyceeYears,
    prepaYears,
    getYearsByCycle(cycle) {
      return cycle === "prepa" ? prepaYears : lyceeYears;
    },
    getChapter(id) {
      return chapterMap[id] || orderedChapters[0];
    },
    getAllChapters() {
      return orderedChapters;
    },
    getTrackChapters(trackKey) {
      return orderedChapters.filter((c) => c.trackKey === trackKey);
    },
    getNextChapter(id) {
      const ch = chapterMap[id];
      if (!ch) return null;
      const sameTrack = orderedChapters.filter((c) => c.trackKey === ch.trackKey);
      const idx = sameTrack.findIndex((c) => c.id === id);
      if (idx >= 0 && idx + 1 < sameTrack.length) return sameTrack[idx + 1];
      return null;
    }
  };
})();
