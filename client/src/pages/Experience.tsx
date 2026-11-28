import { experiences } from '../assets/constants/experiences';
import ExperienceCard from '../components/ExperienceCard';
import { FadeUp, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            03 / Career &amp; Systems
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Experience
          </h2>
          <p className="mt-2 max-w-lg text-sm text-ink-secondary">
            Production engineering across institutional management systems, government
            platforms, and full-stack software architecture.
          </p>
        </FadeUp>

        <StaggerGroup className="mt-10 ml-1.5 flex flex-col gap-6 border-l border-hairline">
          {experiences.map((exp, index) => (
            <StaggerItem key={`${exp.client}-${index}`}>
              <ExperienceCard
                date={exp.date}
                role={exp.role}
                positionType={exp.positionType}
                title={exp.title}
                client={exp.client}
                isCurrent={exp.isCurrent}
                orderedList={exp.orderedList}
                stackTags={exp.stackTags}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
