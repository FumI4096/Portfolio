import { contributions } from '../assets/constants/contributions';
import ContributionCard from '../components/ContributionCard';
import { FadeUp, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export default function Contributions() {
  return (
    <section id="contributions" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            02 / UPLB DIC Collaborations
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            GitHub Contributions
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            Merged pull requests, fork enhancements, and feature improvements contributed
            across UPLB Digital Innovation Center - Information System and Database Section (DIC - ISDS) team repositories and internal
            systems.
          </p>
        </FadeUp>

        <StaggerGroup className="mt-10 flex flex-col gap-6">
          {contributions.map((item) => (
            <StaggerItem key={item.id}>
              <ContributionCard contribution={item} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
