import LexicalEditor from "@/components/LexicalEditor";

export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Lexical Editor v0.13.1 サンプル
          </h1>
          <p className="text-gray-600">
            最小限構成のLexicalエディターのデモです。
          </p>
        </header>
        
        <main className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            エディター
          </h2>
          <LexicalEditor />
        </main>
      </div>
    </div>
  );
}
