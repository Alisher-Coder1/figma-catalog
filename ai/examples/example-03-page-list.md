# Example 03 — Page Pattern: List

## Pattern name
List

## Components used
- Card
- Button
- Input
- Field

---

## HTML

`html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>List Pattern</title>

  <link rel="stylesheet" href="../../components/Button/Button.css" />
  <link rel="stylesheet" href="../../components/Input/Input.css" />
  <link rel="stylesheet" href="../../components/Card/Card.css" />
  <link rel="stylesheet" href="../../styles/global.css" />
  <link rel="stylesheet" href="../../styles/tokens.css" />
  <link rel="stylesheet" href="../../styles/layout.css" />
</head>

<body class="page">
  <main class="pattern-list">

    <header class="pattern-list__header">
      <h1 class="ui-card__title">List</h1>
      <button class="button" type="button">Add item</button>
    </header>

    <section class="pattern-list__filters">
      <div class="ui-field">
        <label class="ui-field__label" for="search">Search</label>
        <input
          id="search"
          class="ui-input"
          type="text"
          placeholder="Type to filter..."
        />
      </div>
    </section>

    <section class="pattern-list__grid">
      <div class="ui-card">
        <h2 class="ui-card__title">Item 1</h2>
        <p class="ui-card__text">List item description.</p>
        <button class="button" type="button">Open</button>
      </div>

      <div class="ui-card">
        <h2 class="ui-card__title">Item 2</h2>
        <p class="ui-card__text">List item description.</p>
        <button class="button" type="button">Open</button>
      </div>
    </section>

  </main>
</body>
</html>

## CSS (layout.css fragment)

.pattern-list {
  width: 100%;
  max-width: var(--container-md);
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.pattern-list__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-md);
}

.pattern-list__filters {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.pattern-list__grid {
  display: grid;
  gap: var(--space-md);
  grid-template-columns: 1fr;
}

@media (min-width: 48rem) {
  .pattern-list__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

## Notes

Mobile-first layout
1 column by default
2 columns at 48rem


## Validation

- No hardcoded values
- Only tokens used
- Existing components not modified
