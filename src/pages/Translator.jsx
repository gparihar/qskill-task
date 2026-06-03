import { useState } from "react";

function Translator() {
  const [text, setText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://top-google-translate.p.rapidapi.com/v3/translateJson",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-key":
              import.meta.env.VITE_RAPID_API_KEY,
            "x-rapidapi-host":
              "top-google-translate.p.rapidapi.com",
          },
          body: JSON.stringify({
            sl: "en",
            tl: language,
            text,
          }),
        }
      );

      const result = await response.json();

      if (result.response) {
        const translated = Object.values(
          result.response
        ).join("");

        setTranslatedText(translated);
      } else {
        setTranslatedText("Translation not found");
      }
    } catch (error) {
      setTranslatedText("Translation failed");
      console.log(error);
    }

    setLoading(false);
  };

  const copyText = () => {
    navigator.clipboard.writeText(translatedText);
    alert("Copied!");
  };

  const clearFields = () => {
    setText("");
    setTranslatedText("");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">
        Text Translator
      </h1>

      <textarea
        rows="5"
        value={text}
        placeholder="Enter English text..."
        onChange={(e) => setText(e.target.value)}
        className="w-full border p-3 rounded mb-2"
      />

      <p className="text-sm text-gray-500 mb-4">
        Characters: {text.length}
      </p>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      >
        <option value="hi">Hindi</option>
        <option value="gu">Gujarati</option>
        <option value="fr">French</option>
        <option value="es">Spanish</option>
        <option value="de">German</option>
      </select>

      <div className="flex gap-3">
        <button
          onClick={translateText}
          className="bg-green-600 text-white px-5 py-2 rounded"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

        <button
          onClick={clearFields}
          className="bg-red-500 text-white px-5 py-2 rounded"
        >
          Clear
        </button>

        <button
          onClick={copyText}
          className="bg-blue-500 text-white px-5 py-2 rounded"
        >
          Copy
        </button>
      </div>

      {translatedText && (
        <div className="mt-6 p-4 border rounded">
          <h2 className="font-bold mb-2">
            Translated Text:
          </h2>

          <p>{translatedText}</p>
        </div>
      )}
    </div>
  );
}

export default Translator;