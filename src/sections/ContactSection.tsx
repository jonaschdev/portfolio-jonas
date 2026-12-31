import {AnimatedContent} from '../components/AnimatedContent';
import {SITE_CONTENT, type ThemeMode} from '../data/portfolio';
import {DiscordCard} from './contact/DiscordCard';
import {EmailCard} from './contact/EmailCard';

export function ContactSection({theme}: {theme: ThemeMode}) {
  return (
    <section
      id="contato"
      className="mx-auto max-w-5xl scroll-mt-20 px-5 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24"
    >
      <AnimatedContent
        distance={16}
        duration={0.42}
        stagger={0.05}
        className="mb-8"
      >
        <p className="section-eyebrow">{SITE_CONTENT.contact.eyebrow}</p>
        <h2 className="section-title">{SITE_CONTENT.contact.heading}</h2>
      </AnimatedContent>

      <AnimatedContent
        distance={20}
        duration={0.48}
        stagger={0.07}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <EmailCard theme={theme} />
        <DiscordCard theme={theme} />
      </AnimatedContent>
    </section>
  );
}
