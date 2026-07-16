import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import ProjectCard from '../cards/ProjectCard';
import ProjectDetailModal from '../projects/ProjectDetailModal';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';
import type { Project } from '../../types';

export default function FeaturedProjects() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Project | null>(null);
  const featured = projects.slice(0, 6);

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t('projects.eyebrow')} title={t('projects.title')} body={t('projects.body')} />
          <Button as="link" to="/projects" variant="outline" icon={<ArrowRight size={16} />} className="shrink-0">
            {t('common.viewAll')}
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onView={setSelected} />
          ))}
        </div>
      </div>
      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
