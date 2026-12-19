import { CASE_STUDIES } from '@/lib/data';
import WorkGrid from './WorkGrid';

export const metadata = {
  title: 'Work',
  description: 'Selected case studies from WaterPlane.',
};

export default function WorkPage() {
  const projects = CASE_STUDIES.map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category,
    hero_image: c.heroImage,
    content: c.content,
  }));

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#080808', color: '#f0ede6' }}>
      <WorkGrid projects={projects} />
    </div>
  );
}
