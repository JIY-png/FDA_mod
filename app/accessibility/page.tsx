import Link from "next/link";
import { PageHead, Section } from "../PageParts";
import { shortcuts } from "../content";

export const metadata = {
  title: "Accessibility Statement – FDA Philippines Prototype",
  description: "WCAG 2.1 Level AA accessibility features, keyboard shortcuts, screen-reader guide, and PWD feedback contact.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHead
        title="Accessibility Statement"
        sub="Our commitment to making public health services usable by everyone, including persons with disabilities (PWDs)."
        crumb="Accessibility Statement"
      />

      <Section id="commitment" title="Conformance target">
        <p>
          This FDA Philippines redesign prototype is built to conform to the{" "}
          <strong>Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong>. It addresses key accessibility and
          usability barriers identified in the Davao del Norte State College study, including text contrast, text
          embedded inside images, floating share bars, auto-rotating carousels, and keyboard-only navigation.
        </p>
      </Section>

      <Section id="features" title="Built-in accessibility features">
        <div className="grid">
          <article className="card">
            <h3>Visual &amp; low-vision support</h3>
            <p>Text-size controls (A, A+, A++), Dark mode, High contrast mode (AAA-level contrast), and link highlighting.</p>
          </article>
          <article className="card">
            <h3>Screen reader &amp; Read Aloud</h3>
            <p>Semantic landmarks, real HTML text (no text trapped in images), ARIA live announcements, and a built-in Read Aloud (Text-to-Speech) player.</p>
          </article>
          <article className="card">
            <h3>Motor &amp; keyboard-only navigation</h3>
            <p>Skip-to-content link, visible focus rings, 44px+ touch targets, full Tab/Arrow/Escape support, modal focus traps, and keyboard shortcuts.</p>
          </article>
          <article className="card">
            <h3>Hearing &amp; cognitive support</h3>
            <p>Webcast captions and text transcripts, dyslexia-friendly readable spacing, Reduce motion toggle, plain-language error recovery, and text-only CAPTCHA.</p>
          </article>
        </div>
      </Section>

      <Section id="keyboard-guide" title="Keyboard navigation &amp; shortcuts">
        <p>
          You can use this entire website without a mouse. Press <kbd className="kbd">Tab</kbd> to move forward,{" "}
          <kbd className="kbd">Shift + Tab</kbd> to move backward, and <kbd className="kbd">Enter</kbd> or{" "}
          <kbd className="kbd">Space</kbd> to activate buttons and links. Press <kbd className="kbd">?</kbd> at any time
          (outside text fields) to open the shortcut guide.
        </p>
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Keyboard shortcuts table">
          <table>
            <caption>Available site-wide keyboard shortcuts</caption>
            <thead>
              <tr>
                <th scope="col">Shortcut</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {shortcuts.map((s) => (
                <tr key={s.keys}>
                  <th scope="row"><kbd className="kbd">{s.keys}</kbd></th>
                  <td>{s.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="screen-readers" title="Screen reader tips">
        <ul className="list">
          <li><strong>Skip navigation:</strong> Press Tab once on any page to hear “Skip to main content” and jump directly to the page content.</li>
          <li><strong>Landmarks:</strong> Use landmark navigation (e.g. <kbd className="kbd">D</kbd> in NVDA) to jump between Header, Main navigation, Site search, Main content, and Footer.</li>
          <li><strong>Headings:</strong> Every page has one main heading (H1) followed by logical section headings (H2/H3) so you can scan quickly with <kbd className="kbd">H</kbd>.</li>
          <li><strong>Product verification:</strong> Type at least 2 characters in the verification input to hear autocomplete suggestions; use Up/Down arrows and Enter to select.</li>
        </ul>
      </Section>

      <Section id="pwd-feedback" title="Feedback &amp; PWD support">
        <p>
          If you experience any barrier while using this website, or need an FDA document in an alternative accessible
          format, please let us know:
        </p>
        <ul className="list">
          <li><strong>Email:</strong> <a href="mailto:accessibility@fda.gov.ph">accessibility@fda.gov.ph</a> (sample)</li>
          <li><strong>Phone:</strong> <a href="tel:+63288571900">(02) 8857-1900</a></li>
          <li><strong>Online form:</strong> <Link href="/contact#feedback">Send accessibility feedback on our Contact page</Link></li>
        </ul>
      </Section>
    </>
  );
}
