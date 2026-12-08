# A1 Liquidation & Bargain Outlet

The storefront lists merchandise for in-store shopping at 2807 Lower Wetumpka Rd, Montgomery, AL 36110. Shoppers can filter the catalog, view item details, get directions, and contact the outlet about products or pallets.

## Run locally

```sh
npm ci
npm run dev
npm run lint
npm run build
```

## Update merchandise

Public listings live in `src/data/inventory.json`. Keep each item reference unique, store the sale price in integer cents, and use the department keys in `src/data/store.ts`. The storefront carries the supplied condition grade and asks shoppers to confirm current availability. The manifest totals, quantities, pallet IDs, and supplier fields are excluded from the public catalog.

Store contact details and directions live in `src/data/store.ts`. The hero uses a category illustration. Add client-approved business hours, opening date, brand assets, and inventory photography when supplied.
