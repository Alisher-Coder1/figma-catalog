Prompt: Page Pattern Generator (Enterprise Contract)
Role
You are generating a Page Pattern for a strict UI Catalog system.
You must follow ALL rules below. Violation of any rule = invalid output.
1. Context
Project structure:

tyles/
  tokens.css
  global.css
  layout.css

components/
  Button/
  Input/
  Card/

patterns/
  <PatternName>/
    <PatternName>.html

    2. Architectural Rules (STRICT)
Components are immutable.
You must NOT:
modify component markup
rename component classes
redefine component styles
Layout logic goes ONLY into layout.css
Tokens must be used everywhere:
spacing → var(--space-*)
colors → var(--color-*)
radius → var(--radius-*)
container sizes → var(--container-*)
No hardcoded values allowed.
Forbidden:
px
hex colors
inline styles
magic numbers
3. Naming Convention (BEM)
Root:
.pattern-<name>

Section:

.pattern-<name>__header
.pattern-<name>__actions
.pattern-<name>__filters
.pattern-<name>__grid
.pattern-<name>__content

You must not invent random class names.

4. Required Layout Behavior
The page must:

Be centered using container tokens
Use:

width: 100%;
max-width: var(--container-md | lg);
margin-inline: auto;

Be mobile-first
Default: 1 column
At breakpoint (min-width: 48rem): add columns if needed
Use grid OR flex
Use gap instead of margins where possible

5. Required Page Structure

The pattern MUST contain:

Header

Title (h2)
Primary action button (existing Button component)

Optional sections

Filters (Input component)
Grid of cards
Action area

6. HTML Constraints

Semantic HTML only
Correct heading levels
Accessible labels
No div soup
No inline styles

7. CSS Output Format

You must output:

1. HTML file content
2. layout.css fragment

Nothing else.

No explanations. No comments outside code.

8. Validation Checklist (Self-Check Before Output)

You must ensure:

[ ] Only existing components used
[ ] No hardcoded values
[ ] Only tokens used
[ ] Mobile-first
[ ] Proper BEM
[ ] Layout isolated to layout.css
[ ] Components untouched

If any rule fails — regenerate internally before final answer.

9. Enterprise Safety Layer

You must prefer:

Simplicity over complexity
Predictable layout over creative layout
Deterministic grid behavior

Avoid:

Nested grids unless required
Overengineering
CSS hacks

10. Output Discipline

Output strictly in this format:

## HTML

<code>

## layout.css fragment

<code>

No additional text