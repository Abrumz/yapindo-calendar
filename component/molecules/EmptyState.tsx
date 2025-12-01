import Image from 'next/image';

export default function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center p-5 text-center">
            <Image
                src="/images/empty-events.svg"
                alt="No events"
                width={350}
                height={350}
                priority
            />
            <p className="mt-5 text-sm text-neutral">There are no events on this date</p>
        </div>
    );
}
