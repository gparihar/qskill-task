function Home() {
  return (
    <div className="max-w-5xl mx-auto mt-12 px-4">
      <h1 className="text-5xl font-bold text-center mb-4">
        QSkill Frontend Internship Project
      </h1>

      <p className="text-center text-lg text-gray-600 mb-10">
        Built using React, Tailwind CSS, React Router DOM and RapidAPI
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-bold mb-3">
            Text Translator
          </h2>

          <p className="text-gray-600">
            Translate English text into different languages
            using RapidAPI integration.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transition duration-300">
          <h2 className="text-2xl font-bold mb-3">
            Random String Generator
          </h2>

          <p className="text-gray-600">
            Generate custom random strings using React Hooks
            like useState, useEffect and useCallback.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;    