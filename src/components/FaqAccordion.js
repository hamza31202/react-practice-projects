import { useRef, useState } from 'react';

const FAQS = [
  {
    id: 'services',
    question: 'What kind of websites do you build?',
    answer:
      'React and Next.js web applications, e-commerce storefronts, and WordPress client websites — responsive, accessible, and built for real users.',
  },
  {
    id: 'process',
    question: 'How does a typical project start?',
    answer:
      'With the goal and the audience first: what the site must achieve, who it serves, and which pages matter most. Design and build follow from those answers.',
  },
  {
    id: 'performance',
    question: 'How do you keep pages fast?',
    answer:
      'Optimised images, minimal JavaScript, semantic HTML, and Core Web Vitals checks before launch, so pages load quickly on mobile connections too.',
  },
  {
    id: 'accessibility',
    question: 'Is accessibility part of the build?',
    answer:
      'Yes. Labelled controls, visible focus states, keyboard support, and screen-reader announcements are built in from the start, not added at the end.',
  },
];

/**
 * Pure helper for the WAI-ARIA accordion keyboard pattern.
 * Returns the header index that should receive focus, or null when the
 * key is not a navigation key. Arrow keys wrap around the ends.
 */
export function getNextHeaderIndex(currentIndex, key, count) {
  if (count <= 0) return null;
  switch (key) {
    case 'ArrowDown':
      return (currentIndex + 1) % count;
    case 'ArrowUp':
      return (currentIndex - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}

function FaqAccordion({ items = FAQS }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const headerRefs = useRef([]);

  const toggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleKeyDown = (event, index) => {
    const nextIndex = getNextHeaderIndex(index, event.key, items.length);
    if (nextIndex === null) return;
    event.preventDefault();
    headerRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="faq-accordion" aria-labelledby="faq-accordion-heading">
      <p className="faq-accordion__eyebrow">Practice project</p>
      <h2 id="faq-accordion-heading">Accessible FAQ Accordion</h2>
      <p className="faq-accordion__summary">
        One answer open at a time. Use Tab to reach a question, then the arrow
        keys, Home, and End to move between questions.
      </p>

      <div className="faq-accordion__items">
        {items.map((item, index) => {
          const isOpen = openId === item.id;
          const buttonId = `faq-button-${item.id}`;
          const panelId = `faq-panel-${item.id}`;
          return (
            <div className="faq-accordion__item" key={item.id}>
              <h3 className="faq-accordion__heading">
                <button
                  type="button"
                  id={buttonId}
                  ref={(node) => {
                    headerRefs.current[index] = node;
                  }}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span>{item.question}</span>
                  <span className="faq-accordion__icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>
              {isOpen && (
                <div
                  className="faq-accordion__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default FaqAccordion;
