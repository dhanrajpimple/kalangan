import { Plus } from 'lucide-react';

export default function Faqs({ faqs }: { faqs: [string, string][] }) {
    return (
        <div>
            {faqs.map(([question, answer]) => (
                <details key={question} className="stitch-top group">
                    <summary className="flex items-center justify-between gap-4 py-4 text-lg font-bold">
                        {question}
                        <Plus size={22} aria-hidden="true" className="shrink-0 text-kumkum transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="max-w-prose pb-5">{answer}</p>
                </details>
            ))}
        </div>
    );
}
