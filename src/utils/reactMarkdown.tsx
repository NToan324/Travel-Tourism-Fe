import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export default function ReactMarkdownTemplate({ content }: { content: string }) {
  return (
    <div className="py-2 markdown-table">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  )
}
