const steps = [
    ['Pick a design', 'Add products to your order here, or send us a photo of something you have in mind.'],
    ['Send your details', 'Names, date, message and photos go on WhatsApp, spelled exactly as you want them.'],
    ['Confirm the design', 'We tell you the final price, delivery charge and date before we start.'],
    ['We make it and send it', 'Ready pieces usually take 5 to 7 business days. Custom orders take 7 to 10 days.'],
];

export default function OrderSteps() {
    return (
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], index) => (
                <li key={title} className="stitch-top pt-5">
                    <span className="font-display text-4xl text-kumkum" aria-hidden="true">{index + 1}</span>
                    <h3 className="mt-1 text-xl">{title}</h3>
                    <p className="mt-1 text-soft">{text}</p>
                </li>
            ))}
        </ol>
    );
}
