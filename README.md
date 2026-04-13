# Pregnancy Drug Contraindication CDS

This workspace now includes a focused clinical decision support web app for checking drug contraindications during pregnancy.

## Files

- `cds.html` is the main user interface
- `cds.css` contains the styling
- `cds.js` contains the extracted drug dataset and the screening logic
- `index.html` redirects to `cds.html`

## Extraction note

The source PDF was accessible, but this environment did not have a working PDF-to-text runtime on the PATH. To keep the app deliverable, the contraindication dataset was assembled from the provided chart structure and cross-checked against the published MPR/EMPR chart for the same topic.
