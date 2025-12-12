// File: app/page.tsx (Next.js app-router compatible page)
import React from 'react';
import BlurText from './components/BlurText';
import MagnetLines from './components/MagnetLines';
import GeminiIntegration from './components/GeminiIntegration';


export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl w-full space-y-8">
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-extrabold">Demo — BlurText & MagnetLines</h1>
          <nav className="flex items-center gap-4">
            {/* example of aceternity / shadcn styled button */}
            {/* <button className="rounded-2xl px-4 py-2 shadow-sm border">Connect Gemini</button> */}
          </nav>
        </header>

        <section className="p-6 rounded-2xl border bg-white">
          <h2 className="text-xl font-semibold mb-4">BlurText</h2>
          <div className="space-y-4">
            <p>
              Hover the text to reveal it. Force sharp example: <BlurText text="Always sharp text" forceSharp className="ml-2 inline-block" />
            </p>

            <div className="mt-4">
              <BlurText text={<span className="text-lg font-medium">Hover / Focus me to reveal — accessible!</span>} className="text-lg" />
            </div>
          </div>
        </section>

        <section className="p-6 rounded-2xl border bg-white">
          <h2 className="text-xl font-semibold mb-4">Magnet Lines</h2>
          <MagnetLines count={7} gap={20} maxTranslate={24} colorClass="bg-slate-300" />
        </section>

        <section className="p-6 rounded-2xl border bg-white">
          <h2 className="text-xl font-semibold mb-4">Gemini Integration</h2>
          <GeminiIntegration />
        </section>
      </div>
    </main>
  );
}



