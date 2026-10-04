-- One-time migration: Post.category goes from a Postgres enum to plain TEXT so categories
-- can be added/reordered in lib/categories.ts without touching the database.
-- Run ONCE, in the Supabase SQL editor, BEFORE deploying code that uses the String column.
-- Existing values (WRITING, MINDFULNESS, ...) are preserved as-is.
BEGIN;
ALTER TABLE "Post" ALTER COLUMN "category" DROP DEFAULT;
ALTER TABLE "Post" ALTER COLUMN "category" TYPE TEXT USING "category"::text;
ALTER TABLE "Post" ALTER COLUMN "category" SET DEFAULT 'WRITING';
DROP TYPE "Category";
COMMIT;
