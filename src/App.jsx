import Counter from "./components/Counter";
import CounterButtons from './components/CounterButtons'; 

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white font-mono">
      <header className="mb-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-widest text-purple-500 drop-shadow-lg">
          NAO FUME MAIS
        </h1>
        <p className="text-gray-400 mt-2">Pare de fumar seu desgraçado</p>
      </header>

      <main className="flex flex-col items-center gap-6 bg-gray-950/70 p-10 rounded-2xl shadow-2xl border border-purple-700">
        <Counter />
        <CounterButtons />
      </main>

      <footer className="mt-12 text-sm text-gray-500">
        DIEGO <span className="text-purple-400">DESISTA</span>
      </footer>
    </div>
  );
}

export default App;
