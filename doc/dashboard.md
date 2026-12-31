# Dashboard parts (v2)

All texts are plain text (set with `text()`); default texts go through `Lang.t()` (see `i18n.md`).

## StatTile

KPI frame: label, big value, icon, trend (delta vs. the previous period, green / red by `good: 'up' | 'down'`,
optionally in percent), hint, click. `getSlot()` is a container below the value for a chart, e.g. a jsNGraph
sparkline or TrendStat.

```ts
const tile = new StatTile2({label: 'Failed', value: 3, icon: 'fa-solid fa-triangle-exclamation', color: 'danger',
    trend: {delta: 2, good: 'down', text: 'vs. yesterday'}, onClick: () => openList()});
tile.setValue(4);
```

## DashboardGrid

Responsive 12 column grid: size `S` (3 columns), `M` (6), `L` (12); on tablets S = 6 / M = 12, on phones 12. Cells take
a jQuery element or a component. `setEditable(true)` shows a bar per cell: drag handle (HTML5 drag and drop), move
earlier / later buttons, size S / M / L. Every change calls `onLayoutChange(layout)` with the order and sizes; the app
stores it and applies it again with `setLayout()` (unknown ids are ignored, new cells go to the end).

```ts
const grid = new DashboardGrid2({
    items: [{id: 'running', size: 'S', title: 'Running', content: tile}, {id: 'tasks', size: 'M', content: card}],
    onLayoutChange: (layout) => save(layout)
});
grid.setLayout(stored);
```

## ActionList

List of things to act on: title, subtitle, icon, badges, a meta text (due date, age; red with `metaAlert`), buttons
per item (`actions`, icon only with `iconOnly`) and a click on the item (also Enter / Space). Empty: an EmptyState
with `emptyText`. `ActionList.renderItem(item)` renders one item (used by the NotificationBell).

## NotificationBell

Navbar item with a count badge (`setCount(n, alert)`: red when alert, "99+" above 99) and a dropdown: `load()` returns
ActionList items when it opens, optional `header`, `emptyText` and a `footer` link. It closes on outside clicks and
after an item or footer click; `destroy()` removes it.
