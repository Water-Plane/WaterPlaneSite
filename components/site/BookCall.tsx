import { CONTACT_URL } from '@/lib/content';

export default function BookCall({ className = 'btn', children = 'Email us' }: { className?: string; children?: React.ReactNode }) {
  return <a href={CONTACT_URL} className={className}>{children}</a>;
}
