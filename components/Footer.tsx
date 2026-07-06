export default function Footer() {
  return (
    <footer className="border-t border-white/10">

      <div className="max-w-7xl mx-auto py-10 px-6 flex flex-col md:flex-row justify-between items-center">

        <div>

          <h2 className="text-3xl font-black">
            Nova
            <span className="text-cyan-400">
              Core
            </span>
          </h2>

          <p className="text-gray-500 mt-2">
            Building Modern Digital Solutions.
          </p>

        </div>

        <p className="text-gray-500 mt-6 md:mt-0">
          © 2026 NovaCore. All rights reserved.
        </p>

      </div>

    </footer>
  );
}