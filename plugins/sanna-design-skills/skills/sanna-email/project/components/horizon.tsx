/**
 * Horizon — Sanna's email layout (October 2026).
 *
 * Paper page, a warm card with one plain title, the landing-page
 * buttons, and the SANNA wordmark faded and trimmed at the very bottom.
 * A marketing email (kind="marketing") also gets a faint glyph landscape
 * closing the card and the footer (why, privacy, terms, address). Every
 * email supplies only its copy:
 *
 *   <HorizonEmail preview="…" title="…" firstName={firstName}
 *                 cta={{ label: 'Logg inn', href: '…' }}>
 *     <P>Første avsnitt med <Strong>uthevet</Strong> tekst.</P>
 *   </HorizonEmail>
 *
 * The art (logo, glyph strips, wordmark, each with a -dark twin) is hosted at
 * https://www.sanna.no/email/horizon. It is maintained by the design team: ask before changing it.
 */
import type { CSSProperties, ReactNode } from 'react';
import { Body, Container, Head, Html, Img, Preview, Section } from 'react-email';

export const K = {
  paper: '#FBF8F0',
  card: '#F3EEE4',
  ink: '#2F1602',
  body: '#3E2D21',
  fine: '#76675C',
};
/** Dark mode: sanna.no's night tokens. Only clients that honour prefers-color-scheme use them (Apple Mail, Outlook for Mac). */
export const D = {
  paper: '#1A120D',
  card: '#231812',
  ink: '#F3ECE0',
  body: '#CDBFAE',
  fine: '#8C7D70',
};
export const FONT =
  "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

declare const process: { env: Record<string, string | undefined> };
// Hosted from the landing-page repo (public/email/horizon). Override with HORIZON_ASSETS=horizon (rendered into out/) to preview unpublished art.
export const ASSETS = process.env.HORIZON_ASSETS ?? 'https://www.sanna.no/email/horizon';

/** Keeps the last two words together so a title never ends on one word. */
const tie = (t: string) => t.replace(/ (\S+)$/, '\u00A0$1');
/** Non-breaking spaces, for company names and amounts. */
export const nb = (t: string) => t.replace(/ /g, '\u00A0');

const text: CSSProperties = {
  fontFamily: FONT,
  fontSize: 16,
  lineHeight: '26px',
  letterSpacing: '-0.16px',
  color: K.body,
  margin: '0 0 16px',
  maxWidth: 460,
};

export function P({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p className="hz-p" style={{ ...text, ...style }}>{children}</p>;
}
export function Strong({ children }: { children: ReactNode }) {
  return <strong className="hz-ink" style={{ fontWeight: 500, color: K.ink }}>{children}</strong>;
}
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="hz-ink" href={href} style={{ color: K.ink, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 3 }}>
      {children}
    </a>
  );
}

const label: CSSProperties = {
  fontFamily: FONT,
  fontSize: 15,
  lineHeight: '20px',
  fontWeight: 500,
  letterSpacing: '-0.24px',
  whiteSpace: 'nowrap',
};

/** btn-primary from sanna.no: a raised espresso face over a 4px darker edge. */
function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      className="btn"
      href={href}
      style={{
        display: 'inline-block',
        verticalAlign: 'top',
        textDecoration: 'none',
        borderRadius: 8,
        background: '#1b0c01',
        padding: '0 0 4px',
        margin: '0 8px 0 0',
        boxShadow: '0 0 0 1px rgba(27,12,1,.9), 0 1px 1px rgba(27,12,1,.06), 0 3px 6px -1px rgba(27,12,1,.28)',
      }}
    >
      <span
        className="face"
        style={{
          ...label,
          display: 'block',
          borderRadius: 8,
          backgroundColor: '#3a210c',
          backgroundImage: 'linear-gradient(#573c25, #3a210c)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 1px 1px rgba(255,255,255,.08)',
          color: '#ffffff',
          padding: '8px 16px',
        }}
      >
        {children}
      </span>
    </a>
  );
}

/** btn-ghost: the same 40px box as the primary (44px on phones), text centred, so the hover tint sits evenly around it. */
function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      className="btng"
      href={href}
      style={{
        ...label,
        display: 'inline-block',
        verticalAlign: 'top',
        textDecoration: 'none',
        borderRadius: 8,
        color: K.ink,
        padding: '10px 16px',
      }}
    >
      {children}
    </a>
  );
}

const css = `
body{margin:0;padding:0;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important;font-size:inherit!important;font-family:inherit!important;font-weight:inherit!important;line-height:inherit!important}
.btn:hover .face{background-image:linear-gradient(#634630,#442a14)!important}
.btng:hover{background:rgba(47,22,2,.05)!important}
@media (max-width:520px){
  .card{padding:32px 24px 0!important}
  .card.closed{padding-bottom:32px!important}
  .h1{font-size:26px!important;line-height:32px!important;letter-spacing:-0.9px!important}
  .logo-row{padding-left:24px!important}
  .btns a{display:block!important;margin:0 0 8px!important;text-align:center!important}
  .btns .face{font-size:16px!important;line-height:22px!important;padding:9px 18px!important}
  .btns .btng{font-size:16px!important;line-height:22px!important;padding:11px 18px!important}
  .lg-only{display:none!important}
  .sm-only{display:block!important;max-height:none!important}
  .sm-only.hz-dark{display:none!important}
}`;

/*
 * Dark mode lives in its own <style> block, so a client that rejects it keeps the layout CSS above.
 * Art swaps between .hz-light and .hz-dark (hidden inline, so Gmail and Outlook for Windows never show it).
 * [data-ogsc] is Outlook.com and the Outlook apps: they darken the page themselves, so we only swap the art.
 */
const darkCss = `
@media (prefers-color-scheme:dark){
  .hz-body,.hz-paper{background:${D.paper}!important}
  .hz-card{background:${D.card}!important}
  .h1,.hz-ink{color:${D.ink}!important}
  .hz-p{color:${D.body}!important}
  .hz-fine{color:${D.fine}!important}
  .btn{background:#BFAF9C!important;box-shadow:0 0 0 1px rgba(0,0,0,.5),0 3px 6px -1px rgba(0,0,0,.4)!important}
  .btn .face{background-color:#EDE4D6!important;background-image:linear-gradient(#FFFBF4,#EDE4D6)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)!important;color:${K.ink}!important}
  .btn:hover .face{background-image:linear-gradient(#FFFFFF,#F3ECE0)!important}
  .btng{color:${D.ink}!important}
  .btng:hover{background:rgba(243,236,224,.06)!important}
  .hz-light{display:none!important}
  .hz-dark{display:block!important;max-height:none!important}
  .hz-dark.sm-only{display:none!important}
}
@media (prefers-color-scheme:dark) and (max-width:520px){
  .hz-dark.lg-only{display:none!important}
  .hz-dark.sm-only{display:block!important}
}
[data-ogsc] .hz-light{display:none!important}
[data-ogsc] .hz-dark{display:block!important;max-height:none!important}`;

/** Hidden until dark mode shows it. */
const darkOnly: CSSProperties = { display: 'none', maxHeight: 0, overflow: 'hidden', msoHide: 'all' } as CSSProperties;

export interface HorizonEmailProps {
  preview: string;
  title: string;
  firstName: string;
  cta?: { label: string; href: string };
  /** Defaults to «Kontakt oss» → hei@sanna.co. Pass false to hide it. */
  secondary?: { label: string; href: string } | false;
  /**
   * 'transactional' (default): a message about the reader's own account or task. No glyph strip and
   * no footer, because decorative art and a newsletter-style footer push it into Gmail's Promotions tab.
   * 'marketing': news, campaigns and greetings, with the glyph strip and the full footer.
   */
  kind?: 'transactional' | 'marketing';
  children: ReactNode;
}

export function HorizonEmail({ preview, title, firstName, cta, secondary, kind = 'transactional', children }: HorizonEmailProps) {
  const marketing = kind === 'marketing';
  const second = secondary === false ? null : (secondary ?? { label: 'Kontakt oss', href: 'mailto:hei@sanna.co' });
  return (
    <Html lang="no">
      <Head>
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=swap" rel="stylesheet" />
        <style>{css}</style>
        <style>{darkCss}</style>
      </Head>
      <Body className="hz-body" style={{ margin: 0, backgroundColor: '#ffffff', fontFamily: FONT, color: K.ink }}>
        <Preview>{preview}</Preview>
        {/* The paper colour stops at the wordmark, so taller mail panes don't show empty paper below it. */}
        <div className="hz-paper" style={{ backgroundColor: K.paper }}>
          <Container style={{ maxWidth: 640, padding: '32px 20px 0' }}>
            <div className="logo-row" style={{ padding: '0 0 32px 48px' }}>
              <Img className="hz-light" src={`${ASSETS}/logo.png`} width="103" height="20" alt="Sanna" style={{ display: 'block' }} />
              <div className="hz-dark" style={darkOnly}>
                <Img src={`${ASSETS}/logo-dark.png`} width="103" height="20" alt="Sanna" style={{ display: 'block' }} />
              </div>
            </div>

            <Section className="hz-card" style={{ backgroundColor: K.card, borderRadius: 24, overflow: 'hidden' }}>
              {/* Without the strip the card closes on its own padding, as wide as its sides. */}
              <div className={marketing ? 'card' : 'card closed'} style={{ padding: marketing ? '48px 48px 0' : '48px' }}>
                <h1
                  className="h1"
                  style={{
                    fontFamily: FONT,
                    fontSize: 30,
                    lineHeight: '36px',
                    fontWeight: 500,
                    letterSpacing: '-1.1px',
                    color: K.ink,
                    margin: '0 0 28px',
                    textWrap: 'balance',
                  }}
                >
                  {tie(title)}
                </h1>

                <P>Hei {firstName},</P>
                {children}

                {/* No destination (an FYI email): «Kontakt oss» becomes the one button. */}
                {(cta || second) && (
                  <div className="btns" style={{ margin: '32px 0 0', fontSize: 0, lineHeight: 0 }}>
                    {cta ? (
                      <>
                        <PrimaryButton href={cta.href}>{cta.label}</PrimaryButton>
                        {second && <GhostButton href={second.href}>{second.label}</GhostButton>}
                      </>
                    ) : (
                      second && <PrimaryButton href={second.href}>{second.label}</PrimaryButton>
                    )}
                  </div>
                )}

                <P style={{ margin: '40px 0 0' }}>
                  Med vennlig hilsen,
                  <br />
                  <span className="hz-ink" style={{ color: K.ink, fontWeight: 500 }}>Sanna</span>
                </P>
              </div>

              {/* Marketing only: the glyph landscape closes the card. Phones get their own strip at the same cell size. */}
              {marketing && (
                <>
                  <Img className="lg-only hz-light" src={`${ASSETS}/strip-600.png`} width="600" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
                  <div className="sm-only hz-light" style={darkOnly}>
                    <Img src={`${ASSETS}/strip-336.png`} width="336" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
                  </div>
                  <div className="lg-only hz-dark" style={darkOnly}>
                    <Img src={`${ASSETS}/strip-600-dark.png`} width="600" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
                  </div>
                  <div className="sm-only hz-dark" style={darkOnly}>
                    <Img src={`${ASSETS}/strip-336-dark.png`} width="336" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
                  </div>
                </>
              )}
            </Section>
          </Container>

          {/* Marketing only: the footer. A transactional email ends on the sign-off and the wordmark. */}
          {marketing && (
            <Section style={{ padding: '40px 32px 32px', textAlign: 'center' }}>
              <p className="hz-fine" style={{ ...text, fontSize: 13, lineHeight: '20px', color: K.fine, margin: '0 auto 16px', maxWidth: 420 }}>
                Du får denne e-posten fordi du er kunde hos Sanna.
              </p>
              <p className="hz-fine" style={{ ...text, fontSize: 13, lineHeight: '20px', color: K.fine, margin: '0 auto', maxWidth: 'none' }}>
                <a href="https://www.sanna.no/privacy_policy" className="hz-fine" style={{ color: K.fine, textDecoration: 'none' }}>Personvern</a>
                {'\u00A0\u00A0·\u00A0\u00A0'}
                <a href="https://www.sanna.no/terms_of_agreement" className="hz-fine" style={{ color: K.fine, textDecoration: 'none' }}>Vilkår</a>
              </p>
              <p className="hz-fine" style={{ ...text, fontSize: 13, lineHeight: '20px', color: K.fine, margin: '8px auto 0', maxWidth: 'none' }}>
                Sanna Group AS{'\u00A0\u00A0·\u00A0\u00A0'}
                {/* Our own link, so mail apps don't auto-link the address in blue and underline it. */}
                <a href="https://maps.google.com/?q=M%C3%B8llerveien+4,+0182+Oslo" className="hz-fine" style={{ color: K.fine, textDecoration: 'none' }}>
                  Møllerveien 4, 0182 Oslo
                </a>
              </p>
            </Section>
          )}

          {/* SANNA, faded and trimmed: always the last thing, flush with the bottom edge. */}
          <Section style={{ padding: marketing ? '0 20px' : '40px 20px 0', textAlign: 'center' }}>
            <Img className="hz-light" src={`${ASSETS}/wordmark-600.png`} width="600" alt="" style={{ display: 'block', width: '100%', maxWidth: 600, height: 'auto', margin: '0 auto' }} />
            <div className="hz-dark" style={darkOnly}>
              <Img src={`${ASSETS}/wordmark-600-dark.png`} width="600" alt="" style={{ display: 'block', width: '100%', maxWidth: 600, height: 'auto', margin: '0 auto' }} />
            </div>
          </Section>
        </div>
      </Body>
    </Html>
  );
}
