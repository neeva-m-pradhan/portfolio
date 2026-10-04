-- Run in the Supabase SQL editor when you EDIT or DELETE a category in lib/categories.ts.
-- (Adding or reordering categories needs no SQL.) Take a look at the counts first.

-- 0) How many posts use each category right now:
SELECT "category", COUNT(*) FROM "Post" GROUP BY "category" ORDER BY 2 DESC;

-- 1) RENAME a category key (e.g. PERSONAL -> REFLECTIONS). Do this together with the
--    key change in lib/categories.ts:
UPDATE "Post" SET "category" = 'REFLECTIONS' WHERE "category" = 'PERSONAL';

-- 2) DELETE a category: move its posts to another one first, then remove it from
--    lib/categories.ts. (e.g. CULTURE -> WRITING)
UPDATE "Post" SET "category" = 'WRITING' WHERE "category" = 'CULTURE';

-- 3) Sanity check — should return no rows once lib/categories.ts and the data agree
--    (list every current key):
SELECT "id", "title", "category" FROM "Post"
WHERE "category" NOT IN ('WRITING', 'MINDFULNESS', 'CULTURE', 'LEADERSHIP', 'PHILANTHROPY', 'PERSONAL');
