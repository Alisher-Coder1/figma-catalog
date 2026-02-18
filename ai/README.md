AI Integration (Stage C1)
Purpose
This folder defines how AI generates UI components and page patterns for the project without breaking architecture, tokens, or conventions.
AI is an assistant — not an architect. All generated code must follow project rules strictly.

## Folder Structure

ai/
├── README.md
├── prompts/
│   ├── prompt_component.md
│   └── prompt_page_pattern.md
└── examples/
    ├── example-01-card.md
    ├── example-02-field.md
    └── example-03-page-list.md

AI Generation Rules (MANDATORY)
1. Architecture Rules
No hardcoded values
Tokens only (var(--...))
Existing component classes must not be renamed
BEM naming for pattern sections:
.pattern-<name>
.pattern-<name>__section    

2. CSS Rules

Mobile-first
Layout changes only inside layout.css
Components are NOT modified by page patterns
Use gap instead of margins where possible
Use grid or flex — no absolute positioning for layout

3. HTML Rules

Semantic HTML required
Accessible labels required
Proper heading hierarchy
Stylesheets linked in correct order
Validation Checklist (Before Accepting AI Output)
AI output is accepted only if:
[ ] No hardcoded px/rem colors, spacing, font-sizes
[ ] Only existing component classes are used
[ ] Tokens used everywhere (var(--...))
[ ] Layout follows mobile-first
[ ] Grid/flex used properly
[ ] No inline styles
[ ] No renaming of components
[ ] No duplicate styles
Workflow
Choose prompt:
Component → prompt_component.md
Page pattern → prompt_page_pattern.md
Generate output
Validate using:
checklist above
manual visual test
lint/style check
If invalid → regenerate with stricter instruction
Responsibility Model
AI generates. Developer validates. Architecture wins over AI suggestion.
Exit Criteria for Stage C1
Stage C1 is complete when:
Prompts are defined
3 examples exist
AI output passes checklist
No architecture violations