# Example 02 — Component: Field (Label + Input)

## Component name
Field + Input

## Purpose
Standard labeled input block used in filters/forms.
Must keep existing component classes intact.

## Tokens rules
- Use only var(--...)
- No hardcoded px/rem/colors
- Spacing via gap and tokens

---

## HTML

`html
<div class="ui-field">
  <span class="ui-field__label">Label</span>
  <input class="ui-input" type="text" placeholder="Type here..." />
</div>

## Notes
Use .ui-field as the wrapper — do not rename
Label text uses .ui-field__label (keep it a real text node)
Input uses .ui-input (do not replace with another class)
Placeholder text is allowed and should be short
No inline styles
This block must look correct inside page patterns (List/Dashboard/Form)

## Validation

- No hardcoded values
- Only tokens used
- Existing components not modified