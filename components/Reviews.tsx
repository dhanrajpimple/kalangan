import { reviews } from '@/config/reviews';

const tilt = ['-rotate-1', 'rotate-1', 'rotate-[0.5deg]', '-rotate-[0.5deg]', 'rotate-1'];

export default function Reviews() {
    return (
        <section className="bg-peacock py-16 text-white md:py-20">
            <div className="wrap">
                <h2 className="h2">Notes from customers</h2>
                <p className="mt-2 text-white/85">More than 500 happy customers so far.</p>
                <ul className="mt-9 columns-1 gap-6 sm:columns-2 lg:columns-3">
                    {reviews.map((review, index) => (
                        <li key={review.name} className={`cut mb-6 break-inside-avoid bg-paper p-6 text-ink ${tilt[index % tilt.length]}`}>
                            <figure>
                                <blockquote lang={review.lang} className="font-hand text-xl leading-relaxed">{review.text}</blockquote>
                                <figcaption className="mt-3 font-bold text-kumkum">{review.name}</figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
