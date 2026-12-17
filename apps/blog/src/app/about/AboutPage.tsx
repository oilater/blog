import type { Locale } from '#/lib/messages';
import { Activities } from './Activities';
import * as styles from './about.css';
import { Certifications } from './Certifications';
import { Contact } from './Contact';
import { Education } from './Education';
import { Intro } from './Intro';
import { OpenSource } from './OpenSource';
import { WorkExperiences } from './WorkExperiences';

export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <main className={styles.container}>
      <Intro locale={locale} />
      <WorkExperiences locale={locale} />
      <Activities locale={locale} />
      <OpenSource />
      <Certifications locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
