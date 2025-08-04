import LexicalEditor from "@/components/LexicalEditor";
import TableEditor from "@/components/TableEditor";

export default function Home() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Lexical Editor v0.13.1 + Table サンプル
          </h1>
          <p className="text-gray-600">
            最小限構成のLexicalエディターとテーブル機能のデモです。
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <main className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              プレーンテキストエディター
            </h2>
            <LexicalEditor />
          </main>

          <main className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              テーブルエディター
            </h2>
            <TableEditor />
          </main>
        </div>
      </div>
    </div>
  );
}
