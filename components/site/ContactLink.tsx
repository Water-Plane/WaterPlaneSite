import Link from 'next/link';

export default function ContactLink({ className = 'btn', onClick }: { className?: string; onClick?: () => void }) {
  return <Link href="/contact" className={className} onClick={onClick}>Contact us</Link>;
}
