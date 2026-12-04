import Elias from '@/components/ui/elias-author-hero'
import { PortfolioSections } from '@/components/portfolio-sections'

export default function Home() {
  return (
    <main>
      <Elias
        brand={{ name: 'Prabhat', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'Projects', href: '#projects' }
          ],
          right: [
            { label: 'About', href: '#about' },
            { label: 'Contact', href: '#contact' }
          ]
        }}
        navCta={{ label: 'Contact', href: 'mailto:prabhattripathi9351@gmail.com' }}
        navStatus={{ label: 'Open for work', detail: 'AI Developer' }}
        name={{ first: 'Prabhat', last: 'Tripathi' }}
        intro={{
          roles: ['AI Developer', 'ML Engineer', 'Problem Solver'],
          headline: ['Building intelligent', 'AI products that', 'actually work.'],
          description:
            'B.Tech CSE (AI/ML) student. I fine-tune LLMs, build RAG systems and ship real-world AI apps.'
        }}
        portrait={{
          src: '/prabhat.png',
          alt: 'Prabhat Tripathi',
          width: 1072,
          height: 1336
        }}
        letter={{
          eyebrow: 'Letter to tomorrow',
          greeting: 'Dear tomorrow,',
          stamp: 'Seal',
          postmark: 'Tomorrow',
          seal: 'P',
          sealing: 'Sealing for tomorrow',
          counter: 'Letter',
          messages: [
            'I will solve one LeetCode problem before sleeping.',
            'I will fine-tune and ship one real AI feature this week.',
            'I will write clean, well-documented Python and TypeScript.'
          ]
        }}
        socialLinks={[
          { label: 'GitHub', href: 'https://github.com/prabhattripathi9351' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prabhat-tripathi-355733303/' },
          { label: 'Instagram', href: 'https://www.instagram.com/prabhattripathi9351/' },
          { label: 'LeetCode', href: 'https://leetcode.com/u/Prabhat_09/' }
        ]}
      />
      <PortfolioSections />
    </main>
  )
}
