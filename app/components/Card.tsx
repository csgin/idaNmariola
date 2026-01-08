import Link from 'next/link';
import Image from 'next/image';

interface CardProps {
  title: string;
  description: string;
  icon?: string;
  image?: string;
  link?: string;
  variant?: 'default' | 'feature' | 'lawyer';
}

export default function Card({ 
  title, 
  description, 
  icon, 
  image, 
  link,
  variant = 'default' 
}: CardProps) {
  const CardContent = () => (
    <>
      {image && (
        <div className="relative w-full h-48 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-8">
        <h3 className="text-xl font-serif mb-3 text-primary">{title}</h3>
        <p className="text-neutral-600 text-sm leading-relaxed">{description}</p>
        {link && (
          <div className="mt-6">
            <span className="text-primary hover:text-primary-dark font-medium text-sm inline-flex items-center group border-b border-primary/20 pb-1">
              Dowiedz się więcej
              <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        )}
      </div>
    </>
  );

  if (link) {
    return (
      <Link href={link} className="card block group">
        <CardContent />
      </Link>
    );
  }

  return (
    <div className="card">
      <CardContent />
    </div>
  );
}
