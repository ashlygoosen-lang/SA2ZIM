import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "bundles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL
  );
  
  CREATE TABLE "bundles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"tagline" varchar,
  	"discount_percent" numeric DEFAULT 0,
  	"popular" boolean DEFAULT false,
  	"sort_order" numeric DEFAULT 0,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "bundles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_bundles_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bundles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_tagline" varchar,
  	"version_discount_percent" numeric DEFAULT 0,
  	"version_popular" boolean DEFAULT false,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_active" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_bundles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "subscribers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"source" varchar DEFAULT 'footer',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "subscribers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_subscribers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_email" varchar NOT NULL,
  	"version_source" varchar DEFAULT 'footer',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_subscribers_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "bundles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "subscribers_id" integer;
  ALTER TABLE "bundles_items" ADD CONSTRAINT "bundles_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bundles_items" ADD CONSTRAINT "bundles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bundles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bundles_rels" ADD CONSTRAINT "bundles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."bundles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bundles_rels" ADD CONSTRAINT "bundles_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bundles_rels" ADD CONSTRAINT "bundles_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bundles_v_version_items" ADD CONSTRAINT "_bundles_v_version_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bundles_v_version_items" ADD CONSTRAINT "_bundles_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bundles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bundles_v" ADD CONSTRAINT "_bundles_v_parent_id_bundles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."bundles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bundles_v_rels" ADD CONSTRAINT "_bundles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_bundles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bundles_v_rels" ADD CONSTRAINT "_bundles_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bundles_v_rels" ADD CONSTRAINT "_bundles_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subscribers_rels" ADD CONSTRAINT "subscribers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subscribers_rels" ADD CONSTRAINT "subscribers_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subscribers_rels" ADD CONSTRAINT "subscribers_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_subscribers_v" ADD CONSTRAINT "_subscribers_v_parent_id_subscribers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subscribers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_subscribers_v_rels" ADD CONSTRAINT "_subscribers_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_subscribers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_subscribers_v_rels" ADD CONSTRAINT "_subscribers_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_subscribers_v_rels" ADD CONSTRAINT "_subscribers_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "bundles_items_order_idx" ON "bundles_items" USING btree ("_order");
  CREATE INDEX "bundles_items_parent_id_idx" ON "bundles_items" USING btree ("_parent_id");
  CREATE INDEX "bundles_items_product_idx" ON "bundles_items" USING btree ("product_id");
  CREATE UNIQUE INDEX "bundles_slug_idx" ON "bundles" USING btree ("slug");
  CREATE INDEX "bundles_active_idx" ON "bundles" USING btree ("active");
  CREATE INDEX "bundles_updated_at_idx" ON "bundles" USING btree ("updated_at");
  CREATE INDEX "bundles_created_at_idx" ON "bundles" USING btree ("created_at");
  CREATE INDEX "bundles_rels_order_idx" ON "bundles_rels" USING btree ("order");
  CREATE INDEX "bundles_rels_parent_idx" ON "bundles_rels" USING btree ("parent_id");
  CREATE INDEX "bundles_rels_path_idx" ON "bundles_rels" USING btree ("path");
  CREATE INDEX "bundles_rels_admins_id_idx" ON "bundles_rels" USING btree ("admins_id");
  CREATE INDEX "bundles_rels_users_id_idx" ON "bundles_rels" USING btree ("users_id");
  CREATE INDEX "_bundles_v_version_items_order_idx" ON "_bundles_v_version_items" USING btree ("_order");
  CREATE INDEX "_bundles_v_version_items_parent_id_idx" ON "_bundles_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_bundles_v_version_items_product_idx" ON "_bundles_v_version_items" USING btree ("product_id");
  CREATE INDEX "_bundles_v_parent_idx" ON "_bundles_v" USING btree ("parent_id");
  CREATE INDEX "_bundles_v_version_version_slug_idx" ON "_bundles_v" USING btree ("version_slug");
  CREATE INDEX "_bundles_v_version_version_active_idx" ON "_bundles_v" USING btree ("version_active");
  CREATE INDEX "_bundles_v_version_version_updated_at_idx" ON "_bundles_v" USING btree ("version_updated_at");
  CREATE INDEX "_bundles_v_version_version_created_at_idx" ON "_bundles_v" USING btree ("version_created_at");
  CREATE INDEX "_bundles_v_created_at_idx" ON "_bundles_v" USING btree ("created_at");
  CREATE INDEX "_bundles_v_updated_at_idx" ON "_bundles_v" USING btree ("updated_at");
  CREATE INDEX "_bundles_v_rels_order_idx" ON "_bundles_v_rels" USING btree ("order");
  CREATE INDEX "_bundles_v_rels_parent_idx" ON "_bundles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_bundles_v_rels_path_idx" ON "_bundles_v_rels" USING btree ("path");
  CREATE INDEX "_bundles_v_rels_admins_id_idx" ON "_bundles_v_rels" USING btree ("admins_id");
  CREATE INDEX "_bundles_v_rels_users_id_idx" ON "_bundles_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "subscribers_email_idx" ON "subscribers" USING btree ("email");
  CREATE INDEX "subscribers_updated_at_idx" ON "subscribers" USING btree ("updated_at");
  CREATE INDEX "subscribers_created_at_idx" ON "subscribers" USING btree ("created_at");
  CREATE INDEX "subscribers_rels_order_idx" ON "subscribers_rels" USING btree ("order");
  CREATE INDEX "subscribers_rels_parent_idx" ON "subscribers_rels" USING btree ("parent_id");
  CREATE INDEX "subscribers_rels_path_idx" ON "subscribers_rels" USING btree ("path");
  CREATE INDEX "subscribers_rels_admins_id_idx" ON "subscribers_rels" USING btree ("admins_id");
  CREATE INDEX "subscribers_rels_users_id_idx" ON "subscribers_rels" USING btree ("users_id");
  CREATE INDEX "_subscribers_v_parent_idx" ON "_subscribers_v" USING btree ("parent_id");
  CREATE INDEX "_subscribers_v_version_version_email_idx" ON "_subscribers_v" USING btree ("version_email");
  CREATE INDEX "_subscribers_v_version_version_updated_at_idx" ON "_subscribers_v" USING btree ("version_updated_at");
  CREATE INDEX "_subscribers_v_version_version_created_at_idx" ON "_subscribers_v" USING btree ("version_created_at");
  CREATE INDEX "_subscribers_v_created_at_idx" ON "_subscribers_v" USING btree ("created_at");
  CREATE INDEX "_subscribers_v_updated_at_idx" ON "_subscribers_v" USING btree ("updated_at");
  CREATE INDEX "_subscribers_v_rels_order_idx" ON "_subscribers_v_rels" USING btree ("order");
  CREATE INDEX "_subscribers_v_rels_parent_idx" ON "_subscribers_v_rels" USING btree ("parent_id");
  CREATE INDEX "_subscribers_v_rels_path_idx" ON "_subscribers_v_rels" USING btree ("path");
  CREATE INDEX "_subscribers_v_rels_admins_id_idx" ON "_subscribers_v_rels" USING btree ("admins_id");
  CREATE INDEX "_subscribers_v_rels_users_id_idx" ON "_subscribers_v_rels" USING btree ("users_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_bundles_fk" FOREIGN KEY ("bundles_id") REFERENCES "public"."bundles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subscribers_fk" FOREIGN KEY ("subscribers_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_bundles_id_idx" ON "payload_locked_documents_rels" USING btree ("bundles_id");
  CREATE INDEX "payload_locked_documents_rels_subscribers_id_idx" ON "payload_locked_documents_rels" USING btree ("subscribers_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "bundles_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bundles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bundles_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bundles_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bundles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_bundles_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subscribers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subscribers_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_subscribers_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_subscribers_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "bundles_items" CASCADE;
  DROP TABLE "bundles" CASCADE;
  DROP TABLE "bundles_rels" CASCADE;
  DROP TABLE "_bundles_v_version_items" CASCADE;
  DROP TABLE "_bundles_v" CASCADE;
  DROP TABLE "_bundles_v_rels" CASCADE;
  DROP TABLE "subscribers" CASCADE;
  DROP TABLE "subscribers_rels" CASCADE;
  DROP TABLE "_subscribers_v" CASCADE;
  DROP TABLE "_subscribers_v_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_bundles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_subscribers_fk";
  
  DROP INDEX "payload_locked_documents_rels_bundles_id_idx";
  DROP INDEX "payload_locked_documents_rels_subscribers_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "bundles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "subscribers_id";`)
}
