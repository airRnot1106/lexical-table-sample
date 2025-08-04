'use client';

import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { PlainTextPlugin } from '@lexical/react/LexicalPlainTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';

const theme = {
  paragraph: 'mb-1',
  text: {
    bold: 'font-semibold',
    italic: 'italic',
    underline: 'underline',
  },
};

const onError = (error: Error) => {
  console.error(error);
};

function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return children as React.ReactElement;
}

const initialConfig = {
  namespace: 'MyEditor',
  theme,
  onError,
};

export default function LexicalEditor() {
  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="relative">
        <PlainTextPlugin
          contentEditable={
            <ContentEditable
              className="min-h-[150px] w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          }
          placeholder={
            <div className="absolute top-4 left-4 pointer-events-none text-gray-400">
              テキストを入力してください...
            </div>
          }
          ErrorBoundary={ErrorBoundary}
        />
        <HistoryPlugin />
      </div>
    </LexicalComposer>
  );
}
