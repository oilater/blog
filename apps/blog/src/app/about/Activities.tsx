import Image from 'next/image';
import type { Locale } from '#/lib/messages';
import * as styles from './Activities.css';
import { Collapsible } from './Collapsible';
import { SectionTitle } from './SectionTitle';

interface ActivityLink {
  text: string;
  href: string;
}

interface SubSection {
  heading: string;
  body: string;
}

interface ActivityData {
  id: number;
  date: string;
  title: string;
  iconUrl?: string;
  link?: ActivityLink;
  intro?: string;
  summaryBullets?: string[];
  sections?: SubSection[];
}

const activityData: Record<Locale, ActivityData[]> = {
  ko: [
    {
      id: 1,
      date: '2026.01 - 현재',
      title: '함수랑산악회',
      iconUrl: '/images/logos/hamsurang.png',
      link: { text: 'website', href: 'https://hamsurang.dev' },
      intro: '입력된 열정이 영향력으로 출력되는 FE 개발 동아리에서 Vite 오픈소스 생태계에 기여하고 있습니다.',
    },
    {
      id: 2,
      date: '2025.11 - 2026.01',
      title: '베타 리더',
      iconUrl: '/images/logos/wikibooks.png',
      link: {
        text: 'blog',
        href: 'https://yceffort.kr/2025/11/web-performance-deep-dive-beta-reader',
      },
      intro:
        '26가지 웹 성능 개선 원리를 다루는 「Web Performance Deep Dive」의 베타 리더로 참여했습니다. 책에서 배운 내용을 실무와 블로그에 적용하며 웹을 바라보는 시야를 넓힐 수 있었습니다.',
    },
    {
      id: 3,
      date: '2026.04 - 2026.04',
      title: 'Recursive',
      iconUrl: '/images/logos/recursive.png',
      link: { text: 'docs', href: 'https://recursive.oilater.com' },
      summaryBullets: [
        '코드 실행 흐름을 시각화하는 알고리즘 학습 도구 기획·개발',
        'Shiki Modular import으로 번들 12MB → 3MB 감소, LCP 개선',
        'PR 번들 크기 비교 GitHub Action 봇 도입',
        '가상 메모리 스택 프레임 구조 참고해 변수 생명주기·클로저 시각화',
      ],
      sections: [
        {
          heading: '만들게 된 계기',
          body: '알고리즘 학습의 장벽을 낮추기 위해 코드 실행 흐름을 단계별로 시각화하는 서비스를 기획하고 개발했습니다. 다국어 및 가이드 문서를 제공해 방문자 수가 200% 증가한 반면 이탈율은 40% 대에서 절반으로 감소했으며, Github Star 24K+를 받은 awesome-algorithms에 소개되는 성과를 얻을 수 있었습니다.',
        },
        {
          heading: '번들 및 성능 개선',
          body: '앱 번들 측정 중, 언어별 하이라이트 기능을 제공하는 Shiki 라이브러리 전체가 포함되어 12MB가 나오는 문제를 발견했습니다. Modular import을 적용해 9MB가 감소한 3MB로 줄일 수 있었고, 자연스럽게 LCP도 개선되었습니다. 이러한 문제의 재발을 막기 위해 PR이 업로드되면 github action 봇이 main 브랜치와의 번들 크기를 비교해 댓글을 달아 변화를 측정할 수 있도록 ci를 개선했습니다.',
        },
        {
          heading: 'UX 개선',
          body: '함수 실행이 끝나도 지역 변수 값이 남아있는 문제가 있었습니다. 이 문제를 해결하기 위해 가상 메모리의 스택 프레임 구조를 참고해 변수의 생명주기를 정확하게 파악할 수 있도록 했습니다. 자연스럽게 상위 스코프를 참조하는 클로저도 UI로 시각화할 수 있었습니다.',
        },
      ],
    },
  ],
  en: [
    {
      id: 1,
      date: '2026.01 - Present',
      title: 'Hamsurang',
      iconUrl: '/images/logos/hamsurang.png',
      link: { text: 'website', href: 'https://hamsurang.dev' },
      intro: 'Contributing to the Vite open source ecosystem with a frontend community that turns passion into impact.',
    },
    {
      id: 2,
      date: '2025.11 - 2026.01',
      title: 'Beta Reader',
      iconUrl: '/images/logos/wikibooks.png',
      link: {
        text: 'blog',
        href: 'https://yceffort.kr/2025/11/web-performance-deep-dive-beta-reader',
      },
      intro:
        'Beta reader for "Web Performance Deep Dive", a book on 26 principles of web performance. Applying what I learned at work and on this blog broadened the way I look at the web.',
    },
    {
      id: 3,
      date: '2026.04 - 2026.04',
      title: 'Recursive',
      iconUrl: '/images/logos/recursive.png',
      link: { text: 'docs', href: 'https://recursive.oilater.com' },
      summaryBullets: [
        'Planned and built a tool for learning algorithms by visualizing how code executes',
        'Cut the bundle from 12MB to 3MB and improved LCP with modular Shiki imports',
        'Added a GitHub Action bot that compares bundle size on every PR',
        'Visualized variable lifetimes and closures, modeled on stack frames in virtual memory',
      ],
      sections: [
        {
          heading: 'Why I built it',
          body: 'I wanted to lower the barrier to learning algorithms, so I designed and built a service that visualizes code execution step by step. After adding multiple languages and guide docs, visitors grew by 200% while the bounce rate fell by half from around 40%. It was also listed in awesome-algorithms, a repository with over 24K GitHub stars.',
        },
        {
          heading: 'Bundle and performance',
          body: 'While measuring the bundle, I found that the whole Shiki library, which provides syntax highlighting per language, was included and brought it to 12MB. Modular imports removed 9MB and left 3MB, which improved LCP as well. To keep this from happening again, I extended the CI so that a GitHub Action bot comments on each PR with the bundle size compared to main.',
        },
        {
          heading: 'UX',
          body: 'Local variables kept their values on screen even after a function had finished. I fixed this by modeling the display on stack frames in virtual memory, so the lifetime of each variable is tracked accurately. That also made it possible to visualize closures that reference an outer scope.',
        },
      ],
    },
  ],
};

export function Activities({ locale }: { locale: Locale }) {
  return (
    <section className={styles.wrapper}>
      <SectionTitle>🌱 Activities</SectionTitle>
      <div className={styles.contentSection}>
        {activityData[locale].map((item) => {
          const hasSections = item.sections && item.sections.length > 0;

          return (
            <div key={item.id} className={styles.item}>
              <div className={styles.leftColumn}>
                <div className={styles.titleRow}>
                  {item.iconUrl ? (
                    <span className={styles.iconWrapper}>
                      <Image src={item.iconUrl} alt={item.title} width={24} height={24} className={styles.icon} />
                    </span>
                  ) : (
                    <span className={styles.dot} />
                  )}
                  <span className={styles.title}>{item.title}</span>
                </div>
                {item.link && (
                  <a href={item.link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    {item.link.text}
                  </a>
                )}
                <span className={styles.date}>{item.date}</span>
              </div>
              <div className={styles.rightColumn}>
                {item.intro && <p className={styles.intro}>{item.intro}</p>}
                {item.summaryBullets && (
                  <ul className={styles.bulletList}>
                    {item.summaryBullets.map((b) => (
                      <li key={b} className={styles.bullet}>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {hasSections && (
                  <Collapsible>
                    {item.sections?.map((section) => (
                      <div key={section.heading} className={styles.subSection}>
                        <h3 className={styles.subHeading}>{section.heading}</h3>
                        <p className={styles.subBody}>{section.body}</p>
                      </div>
                    ))}
                  </Collapsible>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
