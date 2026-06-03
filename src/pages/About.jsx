function About() {
  return (
    <div className="max-w-3xl mx-auto mt-12 px-4">
      <h1 className="text-4xl font-bold mb-4">
        About Project
      </h1>

      <p className="text-lg text-gray-600">
        This project was created for the QSkill Front-End
        Development Internship Task.

        It demonstrates:
      </p>

      <ul className="list-disc ml-6 mt-4 text-lg">
        <li>React JS</li>
        <li>Tailwind CSS</li>
        <li>React Router DOM</li>
        <li>RapidAPI Integration</li>
        <li>useState Hook</li>
        <li>useEffect Hook</li>
        <li>useCallback Hook</li>
      </ul>
    </div>
  );
}

export default About; 