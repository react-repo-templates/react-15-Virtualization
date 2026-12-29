# React Virtualized

Optimize a large user list and add search. The starter already renders every user at once. Your job is to virtualize that list with `react-virtualized` and scroll to a matching name.

## Getting started

Work in [`src/app/page.js`](./src/app/page.js). Load users with [`generateUsers`](./src/app/utils/data.js).

The starter calls `generateUsers(100000)`. You may change that number if you want.

Each user looks like this:

```js
{
  id: 1,
  name: "User 1",
  email: "user1@example.com",
}
```

Names continue as `User 2`, `User 3`, and so on.

## Page content

The page should show:

- the heading `"User List with Virtualization"`
- an input with the placeholder `"Search by name..."`
- a select with id `"perPage"` and the label `"Items per page:"`
- each visible user as a name and an email from `generateUsers`

## List

Render the users with `List` from `"react-virtualized"`.

- Do not put every user in the DOM.
- `rowCount` is the number of users in the list.
- `width` is `600`.
- `rowHeight` is `50`.
- `height` is `rowHeight * items per page`.

## Items per page

The default is **5** items per page.

When the select value changes, `List` should receive props that show at least that many items. For example, 5 items means `height={250}`, and 8 items means `height={400}`.

## Search

Keep the full list in `List` while searching. Do not shrink `rowCount`.

When the input is not empty:

1. Find the first user whose `name` includes the typed value.
2. Pass that index to `List` as `scrollToIndex`.
3. Pass `scrollToAlignment="center"` so the matching row is centered.
4. The matching name and email should be visible.

Example: typing `User 50` should scroll to that user. In a list that starts at `User 1`, this is index `49`.

## Tip

`react-virtualized` uses browser APIs. Load the component that renders `List` with [dynamic import and `ssr: false`](https://nextjs.org/docs/app/building-your-application/optimizing/lazy-loading#skipping-ssr).
