// TranslatorJot.js (returns { translation, alternatives })
export default async function TranslatorJot(inputText, targetLanguage, sourceLanguage = 'en') {
  try {
    if (!inputText) return { translation: '', alternatives: [] };

    const langPair = `${sourceLanguage}|${targetLanguage}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${langPair}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Translation API error: ${res.status}`);

    const data = await res.json();
    const primary = data?.responseData?.translatedText ?? inputText;
    const matches = Array.isArray(data?.matches) ? data.matches : [];

    const alternatives = matches
      .map(m => {
        const text = m.translation ?? m.translatedText ?? m.segment;
        const score = (typeof m.match === 'number') ? m.match : (typeof m.quality === 'number' ? m.quality / 100 : 0);
        return text ? { text, score } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

    // Ensure primary is included and first
    if (!alternatives.find(a => a.text === primary)) alternatives.unshift({ text: primary, score: 1 });

    return { translation: alternatives[0]?.text ?? inputText, alternatives };
  } catch (error) {
    console.error("Error translating text:", error);
    return { translation: inputText, alternatives: [] };
  }
}