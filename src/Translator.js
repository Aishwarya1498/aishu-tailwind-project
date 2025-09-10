// Translator.js (English locked as source, Text Translator heading)
import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import TranslatorJot from './TranslatorJot';

export default function Translator() {
  const [text, setText] = useState('');
  const [language, setLanguage] = useState('hi'); // default target: Hindi
  const [translatedText, setTranslatedText] = useState('');
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text) return;
    setLoading(true);
    const result = await TranslatorJot(text, language, 'en'); // source always English
    if (typeof result === 'string') {
      setTranslatedText(result);
      setAlternatives([]);
    } else {
      setTranslatedText(result.translation);
      setAlternatives(result.alternatives || []);
    }
    setLoading(false);
  };

  const pickAlternative = (altText) => {
    setTranslatedText(altText);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ maxWidth: '700px', width: '100%' }}>
        <div className="card-body">
          <h2 className="card-title mb-4 text-center text-primary fw-bold">📝 Text Translator</h2>

          {/* Input text area */}
          <div className="mb-3">
            <textarea
              className="form-control rounded-3 shadow-sm"
              rows="3"
              placeholder="Type text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{ resize: 'none' }}
            />
          </div>

          {/* Target language selector only */}
          <div className="mb-3">
            <label className="form-label fw-semibold">🌐 Translate from English to:</label>
            <select className="form-select" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="hi">Hindi</option>
              <option value="es">Spanish</option>
              <option value="de">German</option>
            </select>
          </div>

          {/* Translate button */}
          <button className="btn btn-primary w-100 py-2 mb-3" onClick={handleTranslate} disabled={loading}>
            {loading ? "⏳ Translating..." : "🚀 Translate"}
          </button>

          {/* Output */}
          <div>
            <h5 className="fw-semibold">Translated Text</h5>
            <div className="p-3 border rounded-3 bg-light mb-2" style={{ minHeight: '60px' }}>
              {translatedText || <span className="text-muted">Your translated text will appear here...</span>}
            </div>

            {alternatives.length > 1 && (
              <>
                <small className="text-muted">Other suggestions — click to use:</small>
                <div className="mt-2 d-flex flex-wrap gap-2">
                  {alternatives.map((alt, idx) => (
                    <button
                      key={idx}
                      className={`btn btn-sm ${alt.text === translatedText ? 'btn-outline-primary' : 'btn-outline-secondary'}`}
                      onClick={() => pickAlternative(alt.text)}
                    >
                      {alt.text}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
