import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import { TableNode, TableCellNode, TableRowNode } from '@lexical/table';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { INSERT_TABLE_COMMAND } from '@lexical/table';

const theme = {
  table: 'border-collapse border border-gray-300',
  tableCell: 'border border-gray-300 px-2 py-1 min-w-[100px]',
  tableCellHeader: 'border border-gray-300 px-2 py-1 min-w-[100px] bg-gray-100 font-semibold',
};

const onError = (error: Error) => {
  console.error(error);
};

function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return children as React.ReactElement;
}

function TableToolbar() {
  const [editor] = useLexicalComposerContext();

  const insertTable = () => {
    editor.dispatchCommand(INSERT_TABLE_COMMAND, { columns: '3', rows: '3', includeHeaders: false });
  };

  return (
    <div className="mb-4 p-2 border-b border-gray-200">
      <button
        onClick={insertTable}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        テーブルを挿入 (3x3)
      </button>
    </div>
  );
}

const initialConfig = {
  namespace: 'TableEditor',
  theme,
  onError,
  nodes: [TableNode, TableCellNode, TableRowNode],
};

export default function TableEditor() {
  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="border border-gray-300 rounded-lg">
        <TableToolbar />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                className="min-h-[300px] w-full p-4 focus:outline-none resize-none"
              />
            }
            placeholder={
              <div className="absolute top-4 left-4 pointer-events-none text-gray-400">
                テキストを入力するか、上のボタンでテーブルを挿入してください...
              </div>
            }
            ErrorBoundary={ErrorBoundary}
          />
          <TablePlugin />
          <HistoryPlugin />
        </div>
      </div>
    </LexicalComposer>
  );
}
