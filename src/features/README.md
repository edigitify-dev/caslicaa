# Features

Feature modules group everything related to one domain concept — components,
hooks, and server actions/queries specific to that feature — instead of
splitting them across the top-level `components`/`hooks` folders.

Suggested shape for a feature:

```
features/
  <feature-name>/
    components/   # components used only by this feature
    hooks/        # hooks used only by this feature
    actions.ts    # server actions
    queries.ts    # data fetching specific to this feature
    types.ts      # types specific to this feature
```

Only promote something to the top-level `components/`, `hooks/`, or `types/`
folders once it's shared by more than one feature.
