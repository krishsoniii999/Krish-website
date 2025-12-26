export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Container */}
      <main className="max-w-2xl mx-auto px-8 py-24">

        {/* Header/Name Section */}
        <header className="mb-20">
          <h1 className="text-6xl font-light tracking-tight text-gray-900 mb-3">
            Krish Soni
          </h1>
          <p className="text-lg text-gray-600 font-light">
            Junior · Aspiring Entrepreneur
          </p>
        </header>

        {/* About Me Section */}
        <section className="mb-20">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-medium">
            About
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed font-light">
            I'm a junior in high school with a focus on business and athletics.
            My goal is to study business in college and eventually run my own company.
            I'm passionate about combining strategy, competition, and leadership—both
            on the field and in the boardroom.
          </p>
        </section>

        {/* Interests Section */}
        <section className="mb-20">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-medium">
            Interests
          </h2>
          <div className="space-y-4">
            <div className="border-l-2 border-gray-900 pl-4">
              <h3 className="text-lg text-gray-900 font-normal">Soccer</h3>
            </div>
            <div className="border-l-2 border-gray-900 pl-4">
              <h3 className="text-lg text-gray-900 font-normal">Basketball</h3>
            </div>
            <div className="border-l-2 border-gray-900 pl-4">
              <h3 className="text-lg text-gray-900 font-normal">Golf</h3>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="mb-20">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6 font-medium">
            Contact
          </h2>
          <div className="space-y-3">
            <a
              href="mailto:krishsoni1008@gmail.com"
              className="block text-gray-700 hover:text-gray-900 transition-colors font-light"
            >
              krishsoni1008@gmail.com
            </a>
            <a
              href="https://instagram.com/krishsoniii999"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-gray-700 hover:text-gray-900 transition-colors font-light"
            >
              Instagram
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t border-gray-200">
          <p className="text-sm text-gray-500 font-light">© 2025 Krish Soni</p>
        </footer>

      </main>
    </div>
  );
}
