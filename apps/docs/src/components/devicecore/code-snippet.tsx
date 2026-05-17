"use client";

import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFilename,
  CodeBlockHeader,
  CodeBlockItem,
  type BundledLanguage,
} from "@/components/kibo-ui/code-block";

type CodeSnippetProps = {
  code: string;
  filename: string;
  language?: BundledLanguage;
};

export function CodeSnippet({
  code,
  filename,
  language = "typescript",
}: CodeSnippetProps) {
  const data = [{ code, filename, language }];

  return (
    <CodeBlock
      className="max-w-full overflow-hidden text-sm"
      data={data}
      defaultValue={language}
    >
      <CodeBlockHeader>
        <CodeBlockFilename value={language}>{filename}</CodeBlockFilename>
        <CodeBlockCopyButton className="ml-auto" />
      </CodeBlockHeader>
      <CodeBlockBody>
        {(item) => (
          <CodeBlockItem key={item.filename} value={item.language}>
            <CodeBlockContent language={language}>{item.code}</CodeBlockContent>
          </CodeBlockItem>
        )}
      </CodeBlockBody>
    </CodeBlock>
  );
}
