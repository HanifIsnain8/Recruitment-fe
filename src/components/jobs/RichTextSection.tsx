interface RichTextSectionProps {
  title: string;
  html: string;
}

export default function RichTextSection({ title, html }: RichTextSectionProps) {
  if (!html) return null;

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">{title}</h2>

      <div
        className="text-gray-600"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
