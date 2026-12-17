import Image from 'next/image';
import type { Locale } from '#/lib/messages';
import * as styles from './Intro.css';
import { SectionTitle } from './SectionTitle';

const introData: Record<Locale, { name: string; greeting: string; paragraphs: string[] }> = {
  ko: {
    name: '김성현',
    greeting: '안녕하세요. 웹 개발자 김성현입니다.',
    paragraphs: [
      '새로운 것을 배우고 어디에 적용할 수 있을지 고민하는 걸 좋아합니다. 섬세한 편이라 일할 때 작은 불편함을 잘 파악합니다. AI 산출물은 팀원들이 읽고 검토하기 쉽게 다듬고, 느리다고 생각되면 직접 성능을 측정해 병목을 찾아 개선합니다.',
      '복잡한 내용을 쉽게 풀어 설명하는 걸 좋아합니다. 사내 스터디와 운영체제 세미나를 진행하며 공부한 내용을 나누고, 가끔 학생들을 대상으로 스크래치를 가르쳐주기도 합니다.',
      '개발 외에는 클라이밍과 영어 회화를 꾸준히 하고 있습니다.',
    ],
  },
  en: {
    name: 'SeongHyeon Kim',
    greeting: "Hi, I'm SeongHyeon Kim, a web developer.",
    paragraphs: [
      'I enjoy learning new things and thinking about where to apply them. I tend to notice small frustrations at work. I polish AI output so teammates can read and review it easily, and when something feels slow, I measure it, find the bottleneck, and fix it.',
      'I like explaining complicated things in simple terms. I share what I study by running in-house study groups and a seminar on operating systems, and now and then I teach Scratch to students.',
      'Outside of work, I keep up with climbing and English conversation.',
    ],
  },
};

export function Intro({ locale }: { locale: Locale }) {
  const { name, greeting, paragraphs } = introData[locale];

  return (
    <section className={styles.wrapper}>
      <SectionTitle>👋 About me</SectionTitle>

      <div className={styles.introLayout}>
        <p className={styles.greeting}>{greeting}</p>
        <Image
          src="/images/me.jpg"
          className={styles.profileImage}
          alt={name}
          width={413}
          height={531}
          sizes="(max-width: 560px) 76px, 148px"
        />
        <div className={styles.paragraphs}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
