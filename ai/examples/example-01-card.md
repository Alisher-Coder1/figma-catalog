# Example 01 — Component: Card

## Component name
Card

## Purpose
Reusable content container for sections, list items, and dashboard blocks.
Must keep existing component classes intact.

## Tokens rules
- Use only var(--...)
- No hardcoded px/rem/colors
- Spacing via gap and tokens

---

## HTML

`html
<div class="ui-card">
  <h3 class="ui-card__title">Card title</h3>
  <p class="ui-card__text">Card supporting text. Short and readable.</p>

  <div class="ui-card__actions">
    <button class="button" type="button">Primary</button>
    <button class="button button--secondary" type="button">Secondary</button>
  </div>
</div>

## Notes
Use .ui-card as the root — do not rename
Title uses .ui-card__title
Text uses .ui-card__text
Actions wrapper is optional, but if actions exist, wrap with .ui-card__actions
Card must work inside grids and flex containers without extra wrappers
No inline styles

## Validation

- No hardcoded values
- Only tokens used
- Existing components not modified