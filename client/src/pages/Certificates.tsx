import CertificateCard from '../components/CertificateCard';
import { certificates } from '../assets/constants/certificates';
import { FadeUp, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';

export default function Certificates() {
  return (
    <section id="credentials" className="border-t border-hairline py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            04 / Verified Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-2 max-w-lg text-sm text-ink-secondary">
            Industry-verified badges and system design credentials. Select any item to
            verify directly with the issuer.
          </p>
        </FadeUp>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {certificates.map((certificate, index) => (
            <StaggerItem key={`${certificate.title}-${index}`}>
              <CertificateCard
                title={certificate.title}
                issuer={certificate.issuer}
                picture={certificate.picture}
                issued={certificate.issued}
                link={certificate.link}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
