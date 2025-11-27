export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-4">Willkommen bei Capvero</h1>
        <p className="text-xl mb-8">
          Professionelle Unternehmensbewertung & Nachfolgeplanung
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">Bewertung</h2>
            <p>Multiple Methoden: EBITDA, DCF, Ertragswert, Substanzwert</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">KI-Prognose</h2>
            <p>Intelligente Vorhersage von Umsatz und EBITDA</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-2xl font-semibold mb-2">Nachfolge</h2>
            <p>Digitaler Workflow für erfolgreiche Übergänge</p>
          </div>
        </div>
      </div>
    </main>
  )
}
