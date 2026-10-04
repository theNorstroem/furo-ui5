import { css } from "lit";
// language=CSS
export default css`
  :root {
    /* Cozy sizes are defined here, compact is in line 51+ */

    /* Spacings: the spacing scale. Step names are the size in px at a 16px root.
       Use as var(--furo-ui5-space-8, 0.5rem) so components still work without the global sheet. */
    --furo-ui5-space-4: 0.25rem;
    --furo-ui5-space-6: 0.375rem;
    --furo-ui5-space-8: 0.5rem;
    --furo-ui5-space-10: 0.625rem;
    --furo-ui5-space-12: 0.75rem;
    --furo-ui5-space-16: 1rem;
    --furo-ui5-space-24: 1.5rem;
    --furo-ui5-space-32: 2rem;
    --furo-ui5-space-48: 3rem;

    /* Colors */
    color: var(--sapTextColor);
    /*font-size: 16px;*/
    /* Typography */
    font-family: var(--sapFontFamily, "72"), "72full", Arial, sans-serif;
    background-color: var(--sapBackgroundColor);

    /* Forms "cell padding" */
    --furo-ui5-responsive-layout-row-gap: var(--furo-ui5-space-16);
    --furo-ui5-responsive-layout-column-gap: var(--furo-ui5-space-16);

    /* Base sizes*/
    --FuroUi5Base_min_width: 2.5rem;
    --FuroUi5Icon_font_size: 1.375rem;
    --FuroUi5Base_padding: 0.5625rem;
    --FuroUi5GridGapSize: var(--furo-ui5-space-16);

    /* Table */
    --_ui5_load_more_text_height: 2.75rem;
    --_ui5_load_more_text_font_size: var(--sapFontMediumSize);
    --_ui5_load_more_desc_padding: 0.375rem 2rem 0.875rem 2rem;
    --ui5_table_header_row_height: 2.75rem;
    --ui5_table_row_height: 2.75rem;
    --ui5_table_focus_outline_offset: -0.125rem;
    --ui5_table_group_row_height: 2rem;

    /* form */
    --FuroUi5FormRowLabelPaddingTop: 0.8125rem;
  }

  .sapUiSizeCompact,
  .ui5-content-density-compact,
  [data-ui5-compact-size] {
    /* Base sizes*/
    --sapElement_Height: var(--sapElement_Compact_Height, 1.625rem);
    --sapElement_LineHeight: var(--sapElement_Compact_LineHeight, 2rem);
    --FuroUi5Base_min_width: 2rem;
    --FuroUi5Icon_font_size: 1rem;
    --FuroUi5Base_padding: 0.4375rem;

    /* Table */
    --_ui5_load_more_text_height: 2.625rem;
    --_ui5_load_more_text_font_size: var(--sapFontSize);
    --_ui5_load_more_desc_padding: 0 2rem 0.875rem 2rem;
    --ui5_table_header_row_height: 2rem;
    --ui5_table_row_height: 2rem;

    /* form */
    --FuroUi5FormRowLabelPaddingTop: 0.5rem;
  }

  body {
    margin: 0;
  }

  a {
    color: var(--sapLinkColor);
  }

  /* Reset */
  legend {
    font-family: var(--sapFontFamily, "72"), "72full", Arial, sans-serif;
    font-size: var(--sapFontSize, 0.875rem);
    font-weight: 700;
    padding-inline: 0;
  }

  fieldset {
    border: none;
    margin-inline: 0;
    padding-inline: 0;
  }

  /* Extra small devices (phones) */
  @media (max-width: 599px) {
    body {
      --MediaSizeIndentation: var(--furo-ui5-space-10) var(--furo-ui5-space-16) var(--furo-ui5-space-4) var(--furo-ui5-space-16);
      --MediaSizeIndentationTop: var(--furo-ui5-space-10);
      --MediaSizeIndentationEnd: var(--furo-ui5-space-16);
      --MediaSizeIndentationBottom: var(--furo-ui5-space-4);
      --MediaSizeIndentationStart: var(--furo-ui5-space-16);

      --furo-ui5-responsive-layout-row-gap: var(--furo-ui5-space-10);
      --furo-ui5-responsive-layout-column-gap: var(--furo-ui5-space-10);
      --furo-ui5-horizontal-flex-space: var(--furo-ui5-space-4);
    }
  }

  /* Small devices (portrait tablets and large phones) */
  @media (min-width: 600px) {
    body {
      --MediaSizeIndentation: var(--furo-ui5-space-10) var(--furo-ui5-space-32) var(--furo-ui5-space-4) var(--furo-ui5-space-32);
      --MediaSizeIndentationTop: var(--furo-ui5-space-10);
      --MediaSizeIndentationEnd: var(--furo-ui5-space-32);
      --MediaSizeIndentationBottom: var(--furo-ui5-space-4);
      --MediaSizeIndentationStart: var(--furo-ui5-space-32);
      --FuroUi5pocHeaderPanelPadding: var(--furo-ui5-space-10) var(--furo-ui5-space-16) 0 var(--furo-ui5-space-16);
      --furo-ui5-horizontal-flex-space: var(--furo-ui5-space-4);
    }
  }

  /* Medium devices (landscape tablets) */
  @media (min-width: 1024px) {
    body {
      --MediaSizeIndentation: var(--furo-ui5-space-16) var(--furo-ui5-space-32) var(--furo-ui5-space-8) var(--furo-ui5-space-32);
      --MediaSizeIndentationTop: var(--furo-ui5-space-16);
      --MediaSizeIndentationEnd: var(--furo-ui5-space-32);
      --MediaSizeIndentationBottom: var(--furo-ui5-space-8);
      --MediaSizeIndentationStart: var(--furo-ui5-space-32);
      --furo-ui5-horizontal-flex-space: var(--furo-ui5-space-6);
    }
  }

  /* Large devices (laptops/desktops) */
  @media (min-width: 1440px) {
    body {
      --MediaSizeIndentation: var(--furo-ui5-space-32) var(--furo-ui5-space-48) var(--furo-ui5-space-16) var(--furo-ui5-space-48);
      --MediaSizeIndentationTop: var(--furo-ui5-space-32);
      --MediaSizeIndentationEnd: var(--furo-ui5-space-48);
      --MediaSizeIndentationBottom: var(--furo-ui5-space-12);
      --MediaSizeIndentationStart: var(--furo-ui5-space-48);
      --furo-ui5-horizontal-flex-space: var(--furo-ui5-space-8);
    }
  }

  @media not print {
    .print {
      display: none;
    }
  }

  @media print {
    body {
      width: 1100px;
    }
  }

  @page {
    size: A4 portrait;
    /* you can also specify margins here: */
    margin: 25mm;
  }
`.cssText;
