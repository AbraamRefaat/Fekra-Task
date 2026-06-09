# Challenge 2 — Database Query Optimization

## 1. SQL Query (PostgreSQL)

Fetch products priced between $50 and $200, ordered by price ascending, 10 per page.

```sql
SELECT id, name, category, price, quantity
FROM products
WHERE price BETWEEN 50 AND 200
ORDER BY price ASC
LIMIT 10 OFFSET ($1 - 1) * 10;  -- $1 = page number (1-based)
```

`OFFSET (page - 1) * 10` skips the previous pages; `LIMIT 10` returns one page.

## 2. NoSQL Query (MongoDB)

Retrieve products in a category, sorted by price descending, 5 per page.

```js
db.products
  .find({ category: "Electronics" })
  .sort({ price: -1 })
  .skip((page - 1) * 5)
  .limit(5);
```

Mongoose equivalent (matches the Product model in this repo):

```js
const PAGE_SIZE = 5;
Product.find({ category: "Electronics" })
  .sort({ price: -1 })
  .skip((page - 1) * PAGE_SIZE)
  .limit(PAGE_SIZE)
  .lean();
```

## 3. Optimizing for high-traffic scenarios

### Indexing
The biggest win. Without indexes, the database scans every row/document.

- **PostgreSQL** — index the columns used for filtering and sorting:
  ```sql
  CREATE INDEX idx_products_price ON products (price);
  ```
  Because the query filters *and* sorts on `price`, a single B-tree index on `price`
  serves both the `BETWEEN` range scan and the `ORDER BY`.

- **MongoDB** — a compound index that matches the query shape (equality field first,
  then the sort field):
  ```js
  db.products.createIndex({ category: 1, price: -1 });
  ```
  This lets Mongo filter by `category` and return results already in `price` order,
  avoiding an in-memory sort. (This repo declares both indexes in `Product.js`.)

> Rule of thumb (ESR): **E**quality fields, then **S**ort fields, then **R**ange fields
> when designing a compound index.

### Pagination cost
`OFFSET` / `skip` gets slower as the page number grows, because the DB still walks
and discards all skipped rows. For deep pagination, prefer **keyset (cursor) pagination**:

```sql
-- PostgreSQL, "next page after the last seen price"
SELECT * FROM products
WHERE price > $last_seen_price
ORDER BY price ASC
LIMIT 10;
```
```js
// MongoDB
db.products.find({ price: { $lt: lastSeenPrice } })
  .sort({ price: -1 })
  .limit(5);
```
This uses the index directly and stays fast regardless of depth.

### Caching
- Cache hot, read-heavy responses (e.g. first pages, popular categories) in **Redis**
  with a short TTL; invalidate on writes to that category.
- Use HTTP caching headers / a CDN for responses that rarely change.

### Other measures
- Select only needed columns/fields (avoid `SELECT *`); use `.lean()` in Mongoose to
  skip hydrating full Mongoose documents.
- Use connection pooling and read replicas to spread read load.
- Run `EXPLAIN ANALYZE` (PostgreSQL) / `.explain("executionStats")` (MongoDB) to
  confirm the query uses the index instead of a full scan.
