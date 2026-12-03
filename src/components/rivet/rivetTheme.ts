// Greylan James theme for the Rivet signup widget (see rivetBase.ts for the
// token list). Values are the original EmailCapture / sign-up forms', as
// measured by the evaluation harness (client-sites/_rivet-eval, baseline/greylan*.json):
//   fields   50px, cream fill, 1px brown/50 border, square, acumin-pro-condensed
//            16px brown, brown/50 placeholders; focus 2px brown ring offset 2px
//            from the cream; error is a heavier 2px brown border (two-color palette)
//   layout   1 column, 2 from 768px (first+last, email+phone, zip+country), 12px gaps
//   button   full width, brown, cream knockout 20px uppercase, 0.025em, 56px,
//            90% opacity on hover
//   consent  brown/60 12px, underlined links, 16px under the button
//            (left on the home page, centered on /sign-up: see the wrappers)

const BROWN = "#2E2422";
const CREAM = "#E1DDCE";

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: var(--font-body, "acumin-pro-condensed"), sans-serif;
  --dw-font-display: var(--font-headline, "knockout"), sans-serif;

  --dw-cols: minmax(0, 1fr);
  --dw-gap-x: 12px;
  --dw-gap-y: 12px;

  --dw-field-height: 50px;
  --dw-field-bg: ${CREAM};
  --dw-field-border: rgb(46 36 34 / 0.5);
  --dw-field-border-width: 1px;
  --dw-field-radius: 0;
  --dw-field-pad-x: 16px;
  --dw-field-size: 16px;
  --dw-field-weight: 400;
  --dw-field-text: ${BROWN};
  --dw-placeholder: rgb(46 36 34 / 0.5);
  --dw-dial-color: rgb(46 36 34 / 0.5);
  --dw-focus-border: rgb(46 36 34 / 0.5);
  --dw-focus-ring: 0 0 0 2px ${CREAM}, 0 0 0 4px ${BROWN};
  --dw-focus-outline: ${BROWN};
  --dw-error: ${BROWN};
  --dw-error-size: 14px;

  --dw-actions-gap: 12px;
  --dw-btn-width: 100%;
  --dw-btn-height: 56px;
  --dw-btn-pad-x: 32px;
  --dw-btn-bg: ${BROWN};
  --dw-btn-fg: ${CREAM};
  --dw-btn-font: var(--dw-font-display);
  --dw-btn-size: 20px;
  --dw-btn-weight: 400;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.025em;
  --dw-btn-lh: 1.6;
  --dw-btn-hover-opacity: 0.9;

  --dw-fine-gap: 16px;
  --dw-fine-color: rgb(46 36 34 / 0.6);
  --dw-fine-size: 12px;
  --dw-fine-lh: 1.625;
  --dw-fine-align: left;
  --dw-fine-link: inherit;
  --dw-fine-link-hover: rgb(46 36 34 / 0.8);
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;
  --dw-branding-justify: flex-start;

  --dw-menu-bg: ${CREAM};
  --dw-menu-border: rgb(46 36 34 / 0.5);
  --dw-menu-text: ${BROWN};
  --dw-menu-hover-bg: rgb(46 36 34 / 0.08);

  --dw-subtitle-color: rgb(46 36 34 / 0.8);
  --dw-success-font: var(--dw-font-display);
  --dw-success-size: 32px;
  --dw-success-transform: uppercase;
  --dw-success-color: ${BROWN};
  --dw-success-sub-color: ${BROWN};
  --dw-success-sub-size: 18px;
}
@media (min-width: 768px) {
  :host { --dw-cols: repeat(2, minmax(0, 1fr)); }
}
/* errors read as a heavier brown border, not a second hue */
[data-dw=box]:has([aria-invalid=true]) { border-width: 2px !important; }
`;

/** Center the fine print and branding (the /sign-up page form). */
export const RIVET_CENTERED_CSS = ":host { --dw-fine-align: center; --dw-branding-justify: center; }";
