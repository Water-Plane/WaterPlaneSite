import { CAL_URL } from '@/lib/content';

export default function BookCall({ className = 'btn' }: { className?: string }) {
  return (
    <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className={className}>
      Book a call
    </a>
  );
}
