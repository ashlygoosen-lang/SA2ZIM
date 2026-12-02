import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en');
  CREATE TYPE "public"."enum_admins_role" AS ENUM('master-administrator', 'order-manager', 'inventory-manager', 'finance-manager', 'logistics-manager', 'customer-support');
  CREATE TYPE "public"."enum_users_account_type" AS ENUM('customer', 'wholesale', 'driver');
  CREATE TYPE "public"."enum_users_status" AS ENUM('pending-verification', 'active', 'suspended');
  CREATE TYPE "public"."enum__users_v_version_account_type" AS ENUM('customer', 'wholesale', 'driver');
  CREATE TYPE "public"."enum__users_v_version_status" AS ENUM('pending-verification', 'active', 'suspended');
  CREATE TYPE "public"."enum_products_stock_status" AS ENUM('available', 'low-stock', 'out-of-stock', 'supplier-purchase', 'discontinued');
  CREATE TYPE "public"."enum_products_fulfilment_model" AS ENUM('held-stock', 'supplier-purchase');
  CREATE TYPE "public"."enum_products_tax_classification" AS ENUM('standard', 'zero-rated', 'exempt');
  CREATE TYPE "public"."enum_products_import_eligibility" AS ENUM('eligible', 'restricted', 'prohibited', 'requires-review');
  CREATE TYPE "public"."enum__products_v_version_stock_status" AS ENUM('available', 'low-stock', 'out-of-stock', 'supplier-purchase', 'discontinued');
  CREATE TYPE "public"."enum__products_v_version_fulfilment_model" AS ENUM('held-stock', 'supplier-purchase');
  CREATE TYPE "public"."enum__products_v_version_tax_classification" AS ENUM('standard', 'zero-rated', 'exempt');
  CREATE TYPE "public"."enum__products_v_version_import_eligibility" AS ENUM('eligible', 'restricted', 'prohibited', 'requires-review');
  CREATE TYPE "public"."enum_baskets_status" AS ENUM('active', 'converted', 'abandoned');
  CREATE TYPE "public"."enum__baskets_v_version_status" AS ENUM('active', 'converted', 'abandoned');
  CREATE TYPE "public"."enum_orders_items_fulfilment_status" AS ENUM('pending', 'confirmed', 'unavailable', 'substituted', 'fulfilled');
  CREATE TYPE "public"."enum_orders_delivery_method" AS ENUM('home-delivery', 'collection-point', 'partner-courier', 'bulk-business');
  CREATE TYPE "public"."enum_orders_pricing_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'products-collected', 'products-checked', 'goods-packed', 'shipment-prepared', 'dispatched', 'customs-processing', 'arrived-zimbabwe', 'assigned-local-delivery', 'out-for-delivery', 'delivered', 'cancelled', 'returned', 'partially-fulfilled', 'awaiting-clarification');
  CREATE TYPE "public"."enum_orders_payment_status" AS ENUM('pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review');
  CREATE TYPE "public"."enum__orders_v_version_items_fulfilment_status" AS ENUM('pending', 'confirmed', 'unavailable', 'substituted', 'fulfilled');
  CREATE TYPE "public"."enum__orders_v_version_delivery_method" AS ENUM('home-delivery', 'collection-point', 'partner-courier', 'bulk-business');
  CREATE TYPE "public"."enum__orders_v_version_pricing_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum__orders_v_version_status" AS ENUM('order-received', 'payment-verified', 'confirmed', 'shopping-in-progress', 'products-collected', 'products-checked', 'goods-packed', 'shipment-prepared', 'dispatched', 'customs-processing', 'arrived-zimbabwe', 'assigned-local-delivery', 'out-for-delivery', 'delivered', 'cancelled', 'returned', 'partially-fulfilled', 'awaiting-clarification');
  CREATE TYPE "public"."enum__orders_v_version_payment_status" AS ENUM('pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review');
  CREATE TYPE "public"."enum_payments_provider" AS ENUM('payfast', 'peach-payments', 'paygate', 'ecocash', 'onemoney', 'innbucks', 'bank-transfer', 'unconfigured');
  CREATE TYPE "public"."enum_payments_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum_payments_status" AS ENUM('pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review');
  CREATE TYPE "public"."enum__payments_v_version_provider" AS ENUM('payfast', 'peach-payments', 'paygate', 'ecocash', 'onemoney', 'innbucks', 'bank-transfer', 'unconfigured');
  CREATE TYPE "public"."enum__payments_v_version_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum__payments_v_version_status" AS ENUM('pending', 'awaiting-payment', 'processing', 'paid', 'failed', 'cancelled', 'partially-refunded', 'refunded', 'under-review');
  CREATE TYPE "public"."enum_delivery_locations_methods" AS ENUM('home-delivery', 'collection-point', 'partner-courier', 'bulk-business');
  CREATE TYPE "public"."enum__delivery_locations_v_version_methods" AS ENUM('home-delivery', 'collection-point', 'partner-courier', 'bulk-business');
  CREATE TYPE "public"."enum_purchase_orders_status" AS ENUM('draft', 'confirmed', 'paid', 'partially-received', 'received', 'cancelled');
  CREATE TYPE "public"."enum__purchase_orders_v_version_status" AS ENUM('draft', 'confirmed', 'paid', 'partially-received', 'received', 'cancelled');
  CREATE TYPE "public"."enum_inventory_movements_type" AS ENUM('received', 'purchased', 'reserved', 'released', 'dispatched', 'damaged', 'returned', 'adjustment');
  CREATE TYPE "public"."enum_inventory_movements_stock_location" AS ENUM('south-africa', 'reserved', 'being-purchased', 'in-transit', 'zimbabwe', 'damaged', 'returned');
  CREATE TYPE "public"."enum__inventory_movements_v_version_type" AS ENUM('received', 'purchased', 'reserved', 'released', 'dispatched', 'damaged', 'returned', 'adjustment');
  CREATE TYPE "public"."enum__inventory_movements_v_version_stock_location" AS ENUM('south-africa', 'reserved', 'being-purchased', 'in-transit', 'zimbabwe', 'damaged', 'returned');
  CREATE TYPE "public"."enum_shipments_status" AS ENUM('preparing', 'dispatched', 'border-processing', 'customs-processing', 'arrived-zimbabwe', 'local-delivery', 'completed');
  CREATE TYPE "public"."enum__shipments_v_version_status" AS ENUM('preparing', 'dispatched', 'border-processing', 'customs-processing', 'arrived-zimbabwe', 'local-delivery', 'completed');
  CREATE TYPE "public"."enum_promotions_type" AS ENUM('percentage', 'fixed', 'free-delivery', 'bundle');
  CREATE TYPE "public"."enum__promotions_v_version_type" AS ENUM('percentage', 'fixed', 'free-delivery', 'bundle');
  CREATE TYPE "public"."enum_support_tickets_category" AS ENUM('order-enquiry', 'missing-product', 'damaged-product', 'delivery-delay', 'payment', 'return', 'other');
  CREATE TYPE "public"."enum_support_tickets_priority" AS ENUM('low', 'normal', 'high', 'urgent');
  CREATE TYPE "public"."enum_support_tickets_status" AS ENUM('open', 'in-progress', 'waiting-customer', 'resolved', 'closed');
  CREATE TYPE "public"."enum__support_tickets_v_version_category" AS ENUM('order-enquiry', 'missing-product', 'damaged-product', 'delivery-delay', 'payment', 'return', 'other');
  CREATE TYPE "public"."enum__support_tickets_v_version_priority" AS ENUM('low', 'normal', 'high', 'urgent');
  CREATE TYPE "public"."enum__support_tickets_v_version_status" AS ENUM('open', 'in-progress', 'waiting-customer', 'resolved', 'closed');
  CREATE TYPE "public"."enum_returns_reason" AS ENUM('damaged', 'incorrect', 'missing-parts', 'quality', 'other');
  CREATE TYPE "public"."enum_returns_status" AS ENUM('requested', 'under-review', 'approved', 'rejected', 'goods-received', 'refund-pending', 'refunded', 'closed');
  CREATE TYPE "public"."enum__returns_v_version_reason" AS ENUM('damaged', 'incorrect', 'missing-parts', 'quality', 'other');
  CREATE TYPE "public"."enum__returns_v_version_status" AS ENUM('requested', 'under-review', 'approved', 'rejected', 'goods-received', 'refund-pending', 'refunded', 'closed');
  CREATE TYPE "public"."enum_expenses_category" AS ENUM('fuel', 'transport', 'warehouse', 'customs-clearing', 'packaging', 'staff', 'marketing', 'other');
  CREATE TYPE "public"."enum_expenses_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum__expenses_v_version_category" AS ENUM('fuel', 'transport', 'warehouse', 'customs-clearing', 'packaging', 'staff', 'marketing', 'other');
  CREATE TYPE "public"."enum__expenses_v_version_currency" AS ENUM('ZAR', 'USD', 'ZWG');
  CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TABLE "admins_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"refresh_count" numeric,
  	"refreshed_at" timestamp(3) with time zone,
  	"label" varchar,
  	"type" varchar,
  	"metadata" jsonb
  );
  
  CREATE TABLE "admins" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_admins_role" DEFAULT 'master-administrator',
  	"two_factor_required" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "admins_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"refresh_count" numeric,
  	"refreshed_at" timestamp(3) with time zone,
  	"label" varchar,
  	"type" varchar,
  	"metadata" jsonb
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"account_type" "enum_users_account_type" DEFAULT 'customer',
  	"status" "enum_users_status" DEFAULT 'active',
  	"loyalty_points" numeric DEFAULT 0,
  	"two_factor_enabled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"_verified" boolean,
  	"_verificationtoken" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "users_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_users_v_version_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"refresh_count" numeric,
  	"refreshed_at" timestamp(3) with time zone,
  	"label" varchar,
  	"type" varchar,
  	"metadata" jsonb
  );
  
  CREATE TABLE "_users_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_full_name" varchar NOT NULL,
  	"version_phone" varchar NOT NULL,
  	"version_account_type" "enum__users_v_version_account_type" DEFAULT 'customer',
  	"version_status" "enum__users_v_version_status" DEFAULT 'active',
  	"version_loyalty_points" numeric DEFAULT 0,
  	"version_two_factor_enabled" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_email" varchar NOT NULL,
  	"version_reset_password_token" varchar,
  	"version_reset_password_expiration" timestamp(3) with time zone,
  	"version_salt" varchar,
  	"version_hash" varchar,
  	"version_reset_password_requested_at" timestamp(3) with time zone,
  	"version__verified" boolean,
  	"version__verificationtoken" varchar,
  	"version_login_attempts" numeric DEFAULT 0,
  	"version_lock_until" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_users_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"_h_folders_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"_stored" boolean,
  	"_transforms" jsonb,
  	"original_filename" varchar,
  	"original_url" varchar,
  	"original_mime_type" varchar,
  	"original_filesize" numeric,
  	"original_width" numeric,
  	"original_height" numeric,
  	"original_prefix" varchar,
  	"original__objectkey" varchar,
  	"original__stored" boolean,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_alt" varchar NOT NULL,
  	"version__h_folders_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version__stored" boolean,
  	"version__transforms" jsonb,
  	"version_original_filename" varchar,
  	"version_original_url" varchar,
  	"version_original_mime_type" varchar,
  	"version_original_filesize" numeric,
  	"version_original_width" numeric,
  	"version_original_height" numeric,
  	"version_original_prefix" varchar,
  	"version_original__objectkey" varchar,
  	"version_original__stored" boolean,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_media_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_folders_id" integer,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "folders_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_folders_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__h_folders_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_folders_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_h_tags_id" integer,
  	"name" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_tags_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__h_tags_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_tags_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"image_id" integer,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_description" varchar,
  	"version_image_id" integer,
  	"version_active" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_categories_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"sku" varchar NOT NULL,
  	"barcode" varchar,
  	"brand" varchar,
  	"category_id" integer NOT NULL,
  	"description" varchar NOT NULL,
  	"purchase_price" numeric,
  	"selling_price" numeric NOT NULL,
  	"compare_at_price" numeric,
  	"discount_percent" numeric,
  	"weight_kg" numeric,
  	"length_cm" numeric,
  	"width_cm" numeric,
  	"height_cm" numeric,
  	"available_quantity" numeric DEFAULT 0,
  	"reserved_quantity" numeric DEFAULT 0,
  	"stock_status" "enum_products_stock_status" DEFAULT 'available' NOT NULL,
  	"fulfilment_model" "enum_products_fulfilment_model" DEFAULT 'held-stock' NOT NULL,
  	"tax_classification" "enum_products_tax_classification" DEFAULT 'standard',
  	"import_eligibility" "enum_products_import_eligibility" DEFAULT 'requires-review',
  	"import_notes" varchar,
  	"popularity" numeric DEFAULT 0,
  	"featured" boolean DEFAULT false,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_slug" varchar NOT NULL,
  	"version_sku" varchar NOT NULL,
  	"version_barcode" varchar,
  	"version_brand" varchar,
  	"version_category_id" integer NOT NULL,
  	"version_description" varchar NOT NULL,
  	"version_purchase_price" numeric,
  	"version_selling_price" numeric NOT NULL,
  	"version_compare_at_price" numeric,
  	"version_discount_percent" numeric,
  	"version_weight_kg" numeric,
  	"version_length_cm" numeric,
  	"version_width_cm" numeric,
  	"version_height_cm" numeric,
  	"version_available_quantity" numeric DEFAULT 0,
  	"version_reserved_quantity" numeric DEFAULT 0,
  	"version_stock_status" "enum__products_v_version_stock_status" DEFAULT 'available' NOT NULL,
  	"version_fulfilment_model" "enum__products_v_version_fulfilment_model" DEFAULT 'held-stock' NOT NULL,
  	"version_tax_classification" "enum__products_v_version_tax_classification" DEFAULT 'standard',
  	"version_import_eligibility" "enum__products_v_version_import_eligibility" DEFAULT 'requires-review',
  	"version_import_notes" varchar,
  	"version_popularity" numeric DEFAULT 0,
  	"version_featured" boolean DEFAULT false,
  	"version_active" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_products_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "addresses" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer_id" integer NOT NULL,
  	"label" varchar NOT NULL,
  	"recipient_name" varchar NOT NULL,
  	"recipient_phone" varchar NOT NULL,
  	"province" varchar NOT NULL,
  	"city" varchar NOT NULL,
  	"address_line" varchar NOT NULL,
  	"collection_point" varchar,
  	"is_default" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "addresses_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_addresses_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_customer_id" integer NOT NULL,
  	"version_label" varchar NOT NULL,
  	"version_recipient_name" varchar NOT NULL,
  	"version_recipient_phone" varchar NOT NULL,
  	"version_province" varchar NOT NULL,
  	"version_city" varchar NOT NULL,
  	"version_address_line" varchar NOT NULL,
  	"version_collection_point" varchar,
  	"version_is_default" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_addresses_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "baskets_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric NOT NULL
  );
  
  CREATE TABLE "baskets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"customer_id" integer NOT NULL,
  	"status" "enum_baskets_status" DEFAULT 'active',
  	"discount_code" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "baskets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_baskets_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_baskets_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_customer_id" integer NOT NULL,
  	"version_status" "enum__baskets_v_version_status" DEFAULT 'active',
  	"version_discount_code" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_baskets_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"product_name" varchar NOT NULL,
  	"sku" varchar NOT NULL,
  	"unit_price" numeric NOT NULL,
  	"purchase_cost" numeric,
  	"quantity" numeric NOT NULL,
  	"fulfilment_status" "enum_orders_items_fulfilment_status" DEFAULT 'pending'
  );
  
  CREATE TABLE "orders_status_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"status" varchar NOT NULL,
  	"changed_at" timestamp(3) with time zone NOT NULL,
  	"changed_by_id" integer,
  	"note" varchar
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_number" varchar NOT NULL,
  	"customer_id" integer,
  	"customer_name" varchar NOT NULL,
  	"customer_email" varchar NOT NULL,
  	"customer_phone" varchar NOT NULL,
  	"recipient_name" varchar,
  	"recipient_phone" varchar,
  	"destination_city" varchar NOT NULL,
  	"delivery_address" varchar NOT NULL,
  	"delivery_method" "enum_orders_delivery_method" NOT NULL,
  	"pricing_currency" "enum_orders_pricing_currency" DEFAULT 'ZAR' NOT NULL,
  	"pricing_exchange_rate" numeric DEFAULT 1 NOT NULL,
  	"pricing_subtotal" numeric NOT NULL,
  	"pricing_service_fee" numeric NOT NULL,
  	"pricing_delivery_fee" numeric NOT NULL,
  	"pricing_insurance" numeric DEFAULT 0,
  	"pricing_taxes" numeric DEFAULT 0,
  	"pricing_customs_duties" numeric DEFAULT 0,
  	"pricing_discount" numeric DEFAULT 0,
  	"pricing_grand_total" numeric NOT NULL,
  	"grand_total" numeric NOT NULL,
  	"status" "enum_orders_status" DEFAULT 'order-received' NOT NULL,
  	"payment_status" "enum_orders_payment_status" DEFAULT 'awaiting-payment' NOT NULL,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "orders_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_orders_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"product_name" varchar NOT NULL,
  	"sku" varchar NOT NULL,
  	"unit_price" numeric NOT NULL,
  	"purchase_cost" numeric,
  	"quantity" numeric NOT NULL,
  	"fulfilment_status" "enum__orders_v_version_items_fulfilment_status" DEFAULT 'pending',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_orders_v_version_status_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" varchar NOT NULL,
  	"changed_at" timestamp(3) with time zone NOT NULL,
  	"changed_by_id" integer,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_orders_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_order_number" varchar NOT NULL,
  	"version_customer_id" integer,
  	"version_customer_name" varchar NOT NULL,
  	"version_customer_email" varchar NOT NULL,
  	"version_customer_phone" varchar NOT NULL,
  	"version_recipient_name" varchar,
  	"version_recipient_phone" varchar,
  	"version_destination_city" varchar NOT NULL,
  	"version_delivery_address" varchar NOT NULL,
  	"version_delivery_method" "enum__orders_v_version_delivery_method" NOT NULL,
  	"version_pricing_currency" "enum__orders_v_version_pricing_currency" DEFAULT 'ZAR' NOT NULL,
  	"version_pricing_exchange_rate" numeric DEFAULT 1 NOT NULL,
  	"version_pricing_subtotal" numeric NOT NULL,
  	"version_pricing_service_fee" numeric NOT NULL,
  	"version_pricing_delivery_fee" numeric NOT NULL,
  	"version_pricing_insurance" numeric DEFAULT 0,
  	"version_pricing_taxes" numeric DEFAULT 0,
  	"version_pricing_customs_duties" numeric DEFAULT 0,
  	"version_pricing_discount" numeric DEFAULT 0,
  	"version_pricing_grand_total" numeric NOT NULL,
  	"version_grand_total" numeric NOT NULL,
  	"version_status" "enum__orders_v_version_status" DEFAULT 'order-received' NOT NULL,
  	"version_payment_status" "enum__orders_v_version_payment_status" DEFAULT 'awaiting-payment' NOT NULL,
  	"version_internal_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_orders_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payments_processed_webhook_ids" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"webhook_id" varchar NOT NULL,
  	"processed_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "payments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"transaction_id" varchar NOT NULL,
  	"order_id" integer NOT NULL,
  	"provider" "enum_payments_provider" NOT NULL,
  	"currency" "enum_payments_currency" NOT NULL,
  	"amount" numeric NOT NULL,
  	"status" "enum_payments_status" DEFAULT 'pending' NOT NULL,
  	"gateway_reference" varchar,
  	"verification_result" jsonb,
  	"idempotency_key" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payments_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_payments_v_version_processed_webhook_ids" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"webhook_id" varchar NOT NULL,
  	"processed_at" timestamp(3) with time zone NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_payments_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_transaction_id" varchar NOT NULL,
  	"version_order_id" integer NOT NULL,
  	"version_provider" "enum__payments_v_version_provider" NOT NULL,
  	"version_currency" "enum__payments_v_version_currency" NOT NULL,
  	"version_amount" numeric NOT NULL,
  	"version_status" "enum__payments_v_version_status" DEFAULT 'pending' NOT NULL,
  	"version_gateway_reference" varchar,
  	"version_verification_result" jsonb,
  	"version_idempotency_key" varchar NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_payments_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "delivery_locations_methods" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_delivery_locations_methods",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "delivery_locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"province" varchar NOT NULL,
  	"delivery_fee_z_a_r" numeric NOT NULL,
  	"collection_point" varchar,
  	"estimated_days" numeric NOT NULL,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "delivery_locations_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_delivery_locations_v_version_methods" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__delivery_locations_v_version_methods",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_delivery_locations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_province" varchar NOT NULL,
  	"version_delivery_fee_z_a_r" numeric NOT NULL,
  	"version_collection_point" varchar,
  	"version_estimated_days" numeric NOT NULL,
  	"version_active" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_delivery_locations_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "suppliers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"business_name" varchar NOT NULL,
  	"contact_person" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"outstanding_balance" numeric DEFAULT 0,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "suppliers_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_suppliers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_business_name" varchar NOT NULL,
  	"version_contact_person" varchar,
  	"version_phone" varchar,
  	"version_email" varchar,
  	"version_address" varchar,
  	"version_outstanding_balance" numeric DEFAULT 0,
  	"version_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_suppliers_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "purchase_orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric NOT NULL,
  	"unit_price" numeric NOT NULL,
  	"received_quantity" numeric DEFAULT 0
  );
  
  CREATE TABLE "purchase_orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"purchase_order_number" varchar NOT NULL,
  	"supplier_id" integer NOT NULL,
  	"status" "enum_purchase_orders_status" DEFAULT 'draft' NOT NULL,
  	"total" numeric NOT NULL,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "purchase_orders_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_purchase_orders_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer NOT NULL,
  	"quantity" numeric NOT NULL,
  	"unit_price" numeric NOT NULL,
  	"received_quantity" numeric DEFAULT 0,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_purchase_orders_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_purchase_order_number" varchar NOT NULL,
  	"version_supplier_id" integer NOT NULL,
  	"version_status" "enum__purchase_orders_v_version_status" DEFAULT 'draft' NOT NULL,
  	"version_total" numeric NOT NULL,
  	"version_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_purchase_orders_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "inventory_movements" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar NOT NULL,
  	"product_id" integer NOT NULL,
  	"type" "enum_inventory_movements_type" NOT NULL,
  	"stock_location" "enum_inventory_movements_stock_location" NOT NULL,
  	"quantity" numeric NOT NULL,
  	"unit_cost" numeric,
  	"note" varchar,
  	"recorded_by_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "inventory_movements_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_inventory_movements_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_reference" varchar NOT NULL,
  	"version_product_id" integer NOT NULL,
  	"version_type" "enum__inventory_movements_v_version_type" NOT NULL,
  	"version_stock_location" "enum__inventory_movements_v_version_stock_location" NOT NULL,
  	"version_quantity" numeric NOT NULL,
  	"version_unit_cost" numeric,
  	"version_note" varchar,
  	"version_recorded_by_id" integer NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_inventory_movements_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "shipments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"shipment_number" varchar NOT NULL,
  	"transport_company" varchar NOT NULL,
  	"status" "enum_shipments_status" DEFAULT 'preparing' NOT NULL,
  	"dispatch_date" timestamp(3) with time zone,
  	"estimated_arrival" timestamp(3) with time zone,
  	"shipment_cost" numeric,
  	"insurance_cost" numeric,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "shipments_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"orders_id" integer,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_shipments_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_shipment_number" varchar NOT NULL,
  	"version_transport_company" varchar NOT NULL,
  	"version_status" "enum__shipments_v_version_status" DEFAULT 'preparing' NOT NULL,
  	"version_dispatch_date" timestamp(3) with time zone,
  	"version_estimated_arrival" timestamp(3) with time zone,
  	"version_shipment_cost" numeric,
  	"version_insurance_cost" numeric,
  	"version_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_shipments_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"orders_id" integer,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "promotions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"code" varchar NOT NULL,
  	"type" "enum_promotions_type" NOT NULL,
  	"value" numeric,
  	"minimum_order_value" numeric,
  	"starts_at" timestamp(3) with time zone NOT NULL,
  	"ends_at" timestamp(3) with time zone NOT NULL,
  	"active" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "promotions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_promotions_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar NOT NULL,
  	"version_code" varchar NOT NULL,
  	"version_type" "enum__promotions_v_version_type" NOT NULL,
  	"version_value" numeric,
  	"version_minimum_order_value" numeric,
  	"version_starts_at" timestamp(3) with time zone NOT NULL,
  	"version_ends_at" timestamp(3) with time zone NOT NULL,
  	"version_active" boolean DEFAULT true,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_promotions_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "support_tickets_responses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" varchar NOT NULL,
  	"responded_at" timestamp(3) with time zone NOT NULL,
  	"staff_id" integer
  );
  
  CREATE TABLE "support_tickets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"ticket_number" varchar NOT NULL,
  	"customer_id" integer NOT NULL,
  	"order_id" integer,
  	"category" "enum_support_tickets_category" NOT NULL,
  	"description" varchar NOT NULL,
  	"priority" "enum_support_tickets_priority" DEFAULT 'normal',
  	"status" "enum_support_tickets_status" DEFAULT 'open',
  	"assigned_to_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "support_tickets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_support_tickets_v_version_responses" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"message" varchar NOT NULL,
  	"responded_at" timestamp(3) with time zone NOT NULL,
  	"staff_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_support_tickets_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_ticket_number" varchar NOT NULL,
  	"version_customer_id" integer NOT NULL,
  	"version_order_id" integer,
  	"version_category" "enum__support_tickets_v_version_category" NOT NULL,
  	"version_description" varchar NOT NULL,
  	"version_priority" "enum__support_tickets_v_version_priority" DEFAULT 'normal',
  	"version_status" "enum__support_tickets_v_version_status" DEFAULT 'open',
  	"version_assigned_to_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_support_tickets_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "returns" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"return_number" varchar NOT NULL,
  	"customer_id" integer NOT NULL,
  	"order_id" integer NOT NULL,
  	"reason" "enum_returns_reason" NOT NULL,
  	"description" varchar NOT NULL,
  	"status" "enum_returns_status" DEFAULT 'requested' NOT NULL,
  	"refund_amount" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "returns_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_returns_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_return_number" varchar NOT NULL,
  	"version_customer_id" integer NOT NULL,
  	"version_order_id" integer NOT NULL,
  	"version_reason" "enum__returns_v_version_reason" NOT NULL,
  	"version_description" varchar NOT NULL,
  	"version_status" "enum__returns_v_version_status" DEFAULT 'requested' NOT NULL,
  	"version_refund_amount" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_returns_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "expenses" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reference" varchar NOT NULL,
  	"category" "enum_expenses_category" NOT NULL,
  	"date" timestamp(3) with time zone NOT NULL,
  	"currency" "enum_expenses_currency" NOT NULL,
  	"amount" numeric NOT NULL,
  	"exchange_rate" numeric DEFAULT 1 NOT NULL,
  	"payment_method" varchar,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "expenses_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_expenses_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_reference" varchar NOT NULL,
  	"version_category" "enum__expenses_v_version_category" NOT NULL,
  	"version_date" timestamp(3) with time zone NOT NULL,
  	"version_currency" "enum__expenses_v_version_currency" NOT NULL,
  	"version_amount" numeric NOT NULL,
  	"version_exchange_rate" numeric DEFAULT 1 NOT NULL,
  	"version_payment_method" varchar,
  	"version_notes" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_expenses_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "audit_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" varchar NOT NULL,
  	"collection_name" varchar NOT NULL,
  	"document_id" varchar NOT NULL,
  	"before" jsonb,
  	"after" jsonb,
  	"ip_address" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_logs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "_audit_logs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_action" varchar NOT NULL,
  	"version_collection_name" varchar NOT NULL,
  	"version_document_id" varchar NOT NULL,
  	"version_before" jsonb,
  	"version_after" jsonb,
  	"version_ip_address" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_audit_logs_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer,
  	"media_id" integer,
  	"folders_id" integer,
  	"tags_id" integer,
  	"categories_id" integer,
  	"products_id" integer,
  	"addresses_id" integer,
  	"baskets_id" integer,
  	"orders_id" integer,
  	"payments_id" integer,
  	"delivery_locations_id" integer,
  	"suppliers_id" integer,
  	"purchase_orders_id" integer,
  	"inventory_movements_id" integer,
  	"shipments_id" integer,
  	"promotions_id" integer,
  	"support_tickets_id" integer,
  	"returns_id" integer,
  	"expenses_id" integer,
  	"audit_logs_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"entity_slug" varchar NOT NULL,
  	"entity_type" "enum_payload_llm_instructions_entity_type" NOT NULL,
  	"additional_instructions" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"admins_id" integer,
  	"users_id" integer
  );
  
  ALTER TABLE "admins_sessions" ADD CONSTRAINT "admins_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "admins_rels" ADD CONSTRAINT "admins_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_version_sessions" ADD CONSTRAINT "_users_v_version_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_users_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v" ADD CONSTRAINT "_users_v_parent_id_users_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_users_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_users_v_rels" ADD CONSTRAINT "_users_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_media_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_v_rels" ADD CONSTRAINT "_media_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders" ADD CONSTRAINT "folders__h_folders_id_folders_id_fk" FOREIGN KEY ("_h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "folders_rels" ADD CONSTRAINT "folders_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_parent_id_folders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v" ADD CONSTRAINT "_folders_v_version__h_folders_id_folders_id_fk" FOREIGN KEY ("version__h_folders_id") REFERENCES "public"."folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_folders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_folders_v_rels" ADD CONSTRAINT "_folders_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags" ADD CONSTRAINT "tags__h_tags_id_tags_id_fk" FOREIGN KEY ("_h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_rels" ADD CONSTRAINT "tags_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_parent_id_tags_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v" ADD CONSTRAINT "_tags_v_version__h_tags_id_tags_id_fk" FOREIGN KEY ("version__h_tags_id") REFERENCES "public"."tags"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tags_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tags_v_rels" ADD CONSTRAINT "_tags_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_rels" ADD CONSTRAINT "categories_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_rels" ADD CONSTRAINT "categories_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_rels" ADD CONSTRAINT "categories_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v" ADD CONSTRAINT "_categories_v_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_categories_v" ADD CONSTRAINT "_categories_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_categories_v_rels" ADD CONSTRAINT "_categories_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_rels" ADD CONSTRAINT "_categories_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_rels" ADD CONSTRAINT "_categories_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "addresses" ADD CONSTRAINT "addresses_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "addresses_rels" ADD CONSTRAINT "addresses_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."addresses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "addresses_rels" ADD CONSTRAINT "addresses_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "addresses_rels" ADD CONSTRAINT "addresses_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_addresses_v" ADD CONSTRAINT "_addresses_v_parent_id_addresses_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."addresses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_addresses_v" ADD CONSTRAINT "_addresses_v_version_customer_id_users_id_fk" FOREIGN KEY ("version_customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_addresses_v_rels" ADD CONSTRAINT "_addresses_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_addresses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_addresses_v_rels" ADD CONSTRAINT "_addresses_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_addresses_v_rels" ADD CONSTRAINT "_addresses_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baskets_items" ADD CONSTRAINT "baskets_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baskets_items" ADD CONSTRAINT "baskets_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."baskets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baskets" ADD CONSTRAINT "baskets_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "baskets_rels" ADD CONSTRAINT "baskets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."baskets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baskets_rels" ADD CONSTRAINT "baskets_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "baskets_rels" ADD CONSTRAINT "baskets_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_baskets_v_version_items" ADD CONSTRAINT "_baskets_v_version_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_baskets_v_version_items" ADD CONSTRAINT "_baskets_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_baskets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_baskets_v" ADD CONSTRAINT "_baskets_v_parent_id_baskets_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."baskets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_baskets_v" ADD CONSTRAINT "_baskets_v_version_customer_id_users_id_fk" FOREIGN KEY ("version_customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_baskets_v_rels" ADD CONSTRAINT "_baskets_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_baskets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_baskets_v_rels" ADD CONSTRAINT "_baskets_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_baskets_v_rels" ADD CONSTRAINT "_baskets_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_status_history" ADD CONSTRAINT "orders_status_history_changed_by_id_admins_id_fk" FOREIGN KEY ("changed_by_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_status_history" ADD CONSTRAINT "orders_status_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_rels" ADD CONSTRAINT "orders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_rels" ADD CONSTRAINT "orders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders_rels" ADD CONSTRAINT "orders_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_orders_v_version_items" ADD CONSTRAINT "_orders_v_version_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_orders_v_version_items" ADD CONSTRAINT "_orders_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_orders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_orders_v_version_status_history" ADD CONSTRAINT "_orders_v_version_status_history_changed_by_id_admins_id_fk" FOREIGN KEY ("changed_by_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_orders_v_version_status_history" ADD CONSTRAINT "_orders_v_version_status_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_orders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_orders_v" ADD CONSTRAINT "_orders_v_parent_id_orders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_orders_v" ADD CONSTRAINT "_orders_v_version_customer_id_users_id_fk" FOREIGN KEY ("version_customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_orders_v_rels" ADD CONSTRAINT "_orders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_orders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_orders_v_rels" ADD CONSTRAINT "_orders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_orders_v_rels" ADD CONSTRAINT "_orders_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payments_processed_webhook_ids" ADD CONSTRAINT "payments_processed_webhook_ids_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payments" ADD CONSTRAINT "payments_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payments_rels" ADD CONSTRAINT "payments_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payments_rels" ADD CONSTRAINT "payments_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payments_rels" ADD CONSTRAINT "payments_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_payments_v_version_processed_webhook_ids" ADD CONSTRAINT "_payments_v_version_processed_webhook_ids_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_payments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_payments_v" ADD CONSTRAINT "_payments_v_parent_id_payments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_payments_v" ADD CONSTRAINT "_payments_v_version_order_id_orders_id_fk" FOREIGN KEY ("version_order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_payments_v_rels" ADD CONSTRAINT "_payments_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_payments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_payments_v_rels" ADD CONSTRAINT "_payments_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_payments_v_rels" ADD CONSTRAINT "_payments_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "delivery_locations_methods" ADD CONSTRAINT "delivery_locations_methods_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."delivery_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "delivery_locations_rels" ADD CONSTRAINT "delivery_locations_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."delivery_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "delivery_locations_rels" ADD CONSTRAINT "delivery_locations_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "delivery_locations_rels" ADD CONSTRAINT "delivery_locations_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_delivery_locations_v_version_methods" ADD CONSTRAINT "_delivery_locations_v_version_methods_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_delivery_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_delivery_locations_v" ADD CONSTRAINT "_delivery_locations_v_parent_id_delivery_locations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."delivery_locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_delivery_locations_v_rels" ADD CONSTRAINT "_delivery_locations_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_delivery_locations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_delivery_locations_v_rels" ADD CONSTRAINT "_delivery_locations_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_delivery_locations_v_rels" ADD CONSTRAINT "_delivery_locations_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "suppliers_rels" ADD CONSTRAINT "suppliers_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."suppliers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "suppliers_rels" ADD CONSTRAINT "suppliers_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "suppliers_rels" ADD CONSTRAINT "suppliers_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "suppliers_rels" ADD CONSTRAINT "suppliers_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_suppliers_v" ADD CONSTRAINT "_suppliers_v_parent_id_suppliers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."suppliers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_suppliers_v_rels" ADD CONSTRAINT "_suppliers_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_suppliers_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_suppliers_v_rels" ADD CONSTRAINT "_suppliers_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_suppliers_v_rels" ADD CONSTRAINT "_suppliers_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_suppliers_v_rels" ADD CONSTRAINT "_suppliers_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "purchase_orders_items" ADD CONSTRAINT "purchase_orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "purchase_orders_items" ADD CONSTRAINT "purchase_orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."purchase_orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "purchase_orders" ADD CONSTRAINT "purchase_orders_supplier_id_suppliers_id_fk" FOREIGN KEY ("supplier_id") REFERENCES "public"."suppliers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "purchase_orders_rels" ADD CONSTRAINT "purchase_orders_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."purchase_orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "purchase_orders_rels" ADD CONSTRAINT "purchase_orders_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "purchase_orders_rels" ADD CONSTRAINT "purchase_orders_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v_version_items" ADD CONSTRAINT "_purchase_orders_v_version_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v_version_items" ADD CONSTRAINT "_purchase_orders_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_purchase_orders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v" ADD CONSTRAINT "_purchase_orders_v_parent_id_purchase_orders_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."purchase_orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v" ADD CONSTRAINT "_purchase_orders_v_version_supplier_id_suppliers_id_fk" FOREIGN KEY ("version_supplier_id") REFERENCES "public"."suppliers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v_rels" ADD CONSTRAINT "_purchase_orders_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_purchase_orders_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v_rels" ADD CONSTRAINT "_purchase_orders_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_purchase_orders_v_rels" ADD CONSTRAINT "_purchase_orders_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inventory_movements" ADD CONSTRAINT "inventory_movements_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_movements" ADD CONSTRAINT "inventory_movements_recorded_by_id_admins_id_fk" FOREIGN KEY ("recorded_by_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "inventory_movements_rels" ADD CONSTRAINT "inventory_movements_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."inventory_movements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inventory_movements_rels" ADD CONSTRAINT "inventory_movements_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "inventory_movements_rels" ADD CONSTRAINT "inventory_movements_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v" ADD CONSTRAINT "_inventory_movements_v_parent_id_inventory_movements_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."inventory_movements"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v" ADD CONSTRAINT "_inventory_movements_v_version_product_id_products_id_fk" FOREIGN KEY ("version_product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v" ADD CONSTRAINT "_inventory_movements_v_version_recorded_by_id_admins_id_fk" FOREIGN KEY ("version_recorded_by_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v_rels" ADD CONSTRAINT "_inventory_movements_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_inventory_movements_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v_rels" ADD CONSTRAINT "_inventory_movements_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_inventory_movements_v_rels" ADD CONSTRAINT "_inventory_movements_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shipments_rels" ADD CONSTRAINT "shipments_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."shipments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shipments_rels" ADD CONSTRAINT "shipments_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shipments_rels" ADD CONSTRAINT "shipments_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shipments_rels" ADD CONSTRAINT "shipments_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "shipments_rels" ADD CONSTRAINT "shipments_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shipments_v" ADD CONSTRAINT "_shipments_v_parent_id_shipments_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."shipments"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_shipments_v_rels" ADD CONSTRAINT "_shipments_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_shipments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shipments_v_rels" ADD CONSTRAINT "_shipments_v_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shipments_v_rels" ADD CONSTRAINT "_shipments_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shipments_v_rels" ADD CONSTRAINT "_shipments_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_shipments_v_rels" ADD CONSTRAINT "_shipments_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "promotions_rels" ADD CONSTRAINT "promotions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v" ADD CONSTRAINT "_promotions_v_parent_id_promotions_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."promotions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_promotions_v_rels" ADD CONSTRAINT "_promotions_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_promotions_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_rels" ADD CONSTRAINT "_promotions_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_rels" ADD CONSTRAINT "_promotions_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_promotions_v_rels" ADD CONSTRAINT "_promotions_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_tickets_responses" ADD CONSTRAINT "support_tickets_responses_staff_id_admins_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets_responses" ADD CONSTRAINT "support_tickets_responses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."support_tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets" ADD CONSTRAINT "support_tickets_assigned_to_id_admins_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "support_tickets_rels" ADD CONSTRAINT "support_tickets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."support_tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_tickets_rels" ADD CONSTRAINT "support_tickets_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_tickets_rels" ADD CONSTRAINT "support_tickets_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "support_tickets_rels" ADD CONSTRAINT "support_tickets_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_version_responses" ADD CONSTRAINT "_support_tickets_v_version_responses_staff_id_admins_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_version_responses" ADD CONSTRAINT "_support_tickets_v_version_responses_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_support_tickets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_support_tickets_v" ADD CONSTRAINT "_support_tickets_v_parent_id_support_tickets_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."support_tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tickets_v" ADD CONSTRAINT "_support_tickets_v_version_customer_id_users_id_fk" FOREIGN KEY ("version_customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tickets_v" ADD CONSTRAINT "_support_tickets_v_version_order_id_orders_id_fk" FOREIGN KEY ("version_order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tickets_v" ADD CONSTRAINT "_support_tickets_v_version_assigned_to_id_admins_id_fk" FOREIGN KEY ("version_assigned_to_id") REFERENCES "public"."admins"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_rels" ADD CONSTRAINT "_support_tickets_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_support_tickets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_rels" ADD CONSTRAINT "_support_tickets_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_rels" ADD CONSTRAINT "_support_tickets_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_support_tickets_v_rels" ADD CONSTRAINT "_support_tickets_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "returns" ADD CONSTRAINT "returns_customer_id_users_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "returns" ADD CONSTRAINT "returns_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "returns_rels" ADD CONSTRAINT "returns_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."returns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "returns_rels" ADD CONSTRAINT "returns_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "returns_rels" ADD CONSTRAINT "returns_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "returns_rels" ADD CONSTRAINT "returns_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_returns_v" ADD CONSTRAINT "_returns_v_parent_id_returns_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."returns"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_returns_v" ADD CONSTRAINT "_returns_v_version_customer_id_users_id_fk" FOREIGN KEY ("version_customer_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_returns_v" ADD CONSTRAINT "_returns_v_version_order_id_orders_id_fk" FOREIGN KEY ("version_order_id") REFERENCES "public"."orders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_returns_v_rels" ADD CONSTRAINT "_returns_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_returns_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_returns_v_rels" ADD CONSTRAINT "_returns_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_returns_v_rels" ADD CONSTRAINT "_returns_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_returns_v_rels" ADD CONSTRAINT "_returns_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "expenses_rels" ADD CONSTRAINT "expenses_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."expenses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "expenses_rels" ADD CONSTRAINT "expenses_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "expenses_rels" ADD CONSTRAINT "expenses_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "expenses_rels" ADD CONSTRAINT "expenses_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_expenses_v" ADD CONSTRAINT "_expenses_v_parent_id_expenses_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."expenses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_expenses_v_rels" ADD CONSTRAINT "_expenses_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_expenses_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_expenses_v_rels" ADD CONSTRAINT "_expenses_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_expenses_v_rels" ADD CONSTRAINT "_expenses_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_expenses_v_rels" ADD CONSTRAINT "_expenses_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs_rels" ADD CONSTRAINT "audit_logs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs_rels" ADD CONSTRAINT "audit_logs_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs_rels" ADD CONSTRAINT "audit_logs_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_audit_logs_v" ADD CONSTRAINT "_audit_logs_v_parent_id_audit_logs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."audit_logs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_audit_logs_v_rels" ADD CONSTRAINT "_audit_logs_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_audit_logs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_audit_logs_v_rels" ADD CONSTRAINT "_audit_logs_v_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_audit_logs_v_rels" ADD CONSTRAINT "_audit_logs_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_folders_fk" FOREIGN KEY ("folders_id") REFERENCES "public"."folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_addresses_fk" FOREIGN KEY ("addresses_id") REFERENCES "public"."addresses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_baskets_fk" FOREIGN KEY ("baskets_id") REFERENCES "public"."baskets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payments_fk" FOREIGN KEY ("payments_id") REFERENCES "public"."payments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_delivery_locations_fk" FOREIGN KEY ("delivery_locations_id") REFERENCES "public"."delivery_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_suppliers_fk" FOREIGN KEY ("suppliers_id") REFERENCES "public"."suppliers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_purchase_orders_fk" FOREIGN KEY ("purchase_orders_id") REFERENCES "public"."purchase_orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inventory_movements_fk" FOREIGN KEY ("inventory_movements_id") REFERENCES "public"."inventory_movements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_shipments_fk" FOREIGN KEY ("shipments_id") REFERENCES "public"."shipments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_promotions_fk" FOREIGN KEY ("promotions_id") REFERENCES "public"."promotions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_support_tickets_fk" FOREIGN KEY ("support_tickets_id") REFERENCES "public"."support_tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_returns_fk" FOREIGN KEY ("returns_id") REFERENCES "public"."returns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_expenses_fk" FOREIGN KEY ("expenses_id") REFERENCES "public"."expenses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_logs_fk" FOREIGN KEY ("audit_logs_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_admins_fk" FOREIGN KEY ("admins_id") REFERENCES "public"."admins"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "admins_sessions_order_idx" ON "admins_sessions" USING btree ("_order");
  CREATE INDEX "admins_sessions_parent_id_idx" ON "admins_sessions" USING btree ("_parent_id");
  CREATE INDEX "admins_updated_at_idx" ON "admins" USING btree ("updated_at");
  CREATE INDEX "admins_created_at_idx" ON "admins" USING btree ("created_at");
  CREATE UNIQUE INDEX "admins_email_idx" ON "admins" USING btree ("email");
  CREATE INDEX "admins_rels_order_idx" ON "admins_rels" USING btree ("order");
  CREATE INDEX "admins_rels_parent_idx" ON "admins_rels" USING btree ("parent_id");
  CREATE INDEX "admins_rels_path_idx" ON "admins_rels" USING btree ("path");
  CREATE INDEX "admins_rels_admins_id_idx" ON "admins_rels" USING btree ("admins_id");
  CREATE INDEX "admins_rels_users_id_idx" ON "admins_rels" USING btree ("users_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "users_rels_order_idx" ON "users_rels" USING btree ("order");
  CREATE INDEX "users_rels_parent_idx" ON "users_rels" USING btree ("parent_id");
  CREATE INDEX "users_rels_path_idx" ON "users_rels" USING btree ("path");
  CREATE INDEX "users_rels_admins_id_idx" ON "users_rels" USING btree ("admins_id");
  CREATE INDEX "users_rels_users_id_idx" ON "users_rels" USING btree ("users_id");
  CREATE INDEX "_users_v_version_sessions_order_idx" ON "_users_v_version_sessions" USING btree ("_order");
  CREATE INDEX "_users_v_version_sessions_parent_id_idx" ON "_users_v_version_sessions" USING btree ("_parent_id");
  CREATE INDEX "_users_v_parent_idx" ON "_users_v" USING btree ("parent_id");
  CREATE INDEX "_users_v_version_version_updated_at_idx" ON "_users_v" USING btree ("version_updated_at");
  CREATE INDEX "_users_v_version_version_created_at_idx" ON "_users_v" USING btree ("version_created_at");
  CREATE INDEX "_users_v_version_version_email_idx" ON "_users_v" USING btree ("version_email");
  CREATE INDEX "_users_v_created_at_idx" ON "_users_v" USING btree ("created_at");
  CREATE INDEX "_users_v_updated_at_idx" ON "_users_v" USING btree ("updated_at");
  CREATE INDEX "_users_v_rels_order_idx" ON "_users_v_rels" USING btree ("order");
  CREATE INDEX "_users_v_rels_parent_idx" ON "_users_v_rels" USING btree ("parent_id");
  CREATE INDEX "_users_v_rels_path_idx" ON "_users_v_rels" USING btree ("path");
  CREATE INDEX "_users_v_rels_admins_id_idx" ON "_users_v_rels" USING btree ("admins_id");
  CREATE INDEX "_users_v_rels_users_id_idx" ON "_users_v_rels" USING btree ("users_id");
  CREATE INDEX "media__h_folders_idx" ON "media" USING btree ("_h_folders_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_original_original_filename_idx" ON "media" USING btree ("original_filename");
  CREATE INDEX "media_rels_order_idx" ON "media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "media_rels" USING btree ("path");
  CREATE INDEX "media_rels_tags_id_idx" ON "media_rels" USING btree ("tags_id");
  CREATE INDEX "media_rels_admins_id_idx" ON "media_rels" USING btree ("admins_id");
  CREATE INDEX "media_rels_users_id_idx" ON "media_rels" USING btree ("users_id");
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version__h_folders_idx" ON "_media_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_version_original_version_original_filename_idx" ON "_media_v" USING btree ("version_original_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_rels_order_idx" ON "_media_v_rels" USING btree ("order");
  CREATE INDEX "_media_v_rels_parent_idx" ON "_media_v_rels" USING btree ("parent_id");
  CREATE INDEX "_media_v_rels_path_idx" ON "_media_v_rels" USING btree ("path");
  CREATE INDEX "_media_v_rels_tags_id_idx" ON "_media_v_rels" USING btree ("tags_id");
  CREATE INDEX "_media_v_rels_admins_id_idx" ON "_media_v_rels" USING btree ("admins_id");
  CREATE INDEX "_media_v_rels_users_id_idx" ON "_media_v_rels" USING btree ("users_id");
  CREATE INDEX "folders__h_folders_idx" ON "folders" USING btree ("_h_folders_id");
  CREATE INDEX "folders_updated_at_idx" ON "folders" USING btree ("updated_at");
  CREATE INDEX "folders_created_at_idx" ON "folders" USING btree ("created_at");
  CREATE INDEX "folders_rels_order_idx" ON "folders_rels" USING btree ("order");
  CREATE INDEX "folders_rels_parent_idx" ON "folders_rels" USING btree ("parent_id");
  CREATE INDEX "folders_rels_path_idx" ON "folders_rels" USING btree ("path");
  CREATE INDEX "folders_rels_admins_id_idx" ON "folders_rels" USING btree ("admins_id");
  CREATE INDEX "folders_rels_users_id_idx" ON "folders_rels" USING btree ("users_id");
  CREATE INDEX "_folders_v_parent_idx" ON "_folders_v" USING btree ("parent_id");
  CREATE INDEX "_folders_v_version_version__h_folders_idx" ON "_folders_v" USING btree ("version__h_folders_id");
  CREATE INDEX "_folders_v_version_version_updated_at_idx" ON "_folders_v" USING btree ("version_updated_at");
  CREATE INDEX "_folders_v_version_version_created_at_idx" ON "_folders_v" USING btree ("version_created_at");
  CREATE INDEX "_folders_v_created_at_idx" ON "_folders_v" USING btree ("created_at");
  CREATE INDEX "_folders_v_updated_at_idx" ON "_folders_v" USING btree ("updated_at");
  CREATE INDEX "_folders_v_rels_order_idx" ON "_folders_v_rels" USING btree ("order");
  CREATE INDEX "_folders_v_rels_parent_idx" ON "_folders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_folders_v_rels_path_idx" ON "_folders_v_rels" USING btree ("path");
  CREATE INDEX "_folders_v_rels_admins_id_idx" ON "_folders_v_rels" USING btree ("admins_id");
  CREATE INDEX "_folders_v_rels_users_id_idx" ON "_folders_v_rels" USING btree ("users_id");
  CREATE INDEX "tags__h_tags_idx" ON "tags" USING btree ("_h_tags_id");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE INDEX "tags_rels_order_idx" ON "tags_rels" USING btree ("order");
  CREATE INDEX "tags_rels_parent_idx" ON "tags_rels" USING btree ("parent_id");
  CREATE INDEX "tags_rels_path_idx" ON "tags_rels" USING btree ("path");
  CREATE INDEX "tags_rels_admins_id_idx" ON "tags_rels" USING btree ("admins_id");
  CREATE INDEX "tags_rels_users_id_idx" ON "tags_rels" USING btree ("users_id");
  CREATE INDEX "_tags_v_parent_idx" ON "_tags_v" USING btree ("parent_id");
  CREATE INDEX "_tags_v_version_version__h_tags_idx" ON "_tags_v" USING btree ("version__h_tags_id");
  CREATE INDEX "_tags_v_version_version_updated_at_idx" ON "_tags_v" USING btree ("version_updated_at");
  CREATE INDEX "_tags_v_version_version_created_at_idx" ON "_tags_v" USING btree ("version_created_at");
  CREATE INDEX "_tags_v_created_at_idx" ON "_tags_v" USING btree ("created_at");
  CREATE INDEX "_tags_v_updated_at_idx" ON "_tags_v" USING btree ("updated_at");
  CREATE INDEX "_tags_v_rels_order_idx" ON "_tags_v_rels" USING btree ("order");
  CREATE INDEX "_tags_v_rels_parent_idx" ON "_tags_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tags_v_rels_path_idx" ON "_tags_v_rels" USING btree ("path");
  CREATE INDEX "_tags_v_rels_admins_id_idx" ON "_tags_v_rels" USING btree ("admins_id");
  CREATE INDEX "_tags_v_rels_users_id_idx" ON "_tags_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_active_idx" ON "categories" USING btree ("active");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "categories_rels_order_idx" ON "categories_rels" USING btree ("order");
  CREATE INDEX "categories_rels_parent_idx" ON "categories_rels" USING btree ("parent_id");
  CREATE INDEX "categories_rels_path_idx" ON "categories_rels" USING btree ("path");
  CREATE INDEX "categories_rels_admins_id_idx" ON "categories_rels" USING btree ("admins_id");
  CREATE INDEX "categories_rels_users_id_idx" ON "categories_rels" USING btree ("users_id");
  CREATE INDEX "_categories_v_parent_idx" ON "_categories_v" USING btree ("parent_id");
  CREATE INDEX "_categories_v_version_version_slug_idx" ON "_categories_v" USING btree ("version_slug");
  CREATE INDEX "_categories_v_version_version_image_idx" ON "_categories_v" USING btree ("version_image_id");
  CREATE INDEX "_categories_v_version_version_active_idx" ON "_categories_v" USING btree ("version_active");
  CREATE INDEX "_categories_v_version_version_updated_at_idx" ON "_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_categories_v_version_version_created_at_idx" ON "_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_categories_v_created_at_idx" ON "_categories_v" USING btree ("created_at");
  CREATE INDEX "_categories_v_updated_at_idx" ON "_categories_v" USING btree ("updated_at");
  CREATE INDEX "_categories_v_rels_order_idx" ON "_categories_v_rels" USING btree ("order");
  CREATE INDEX "_categories_v_rels_parent_idx" ON "_categories_v_rels" USING btree ("parent_id");
  CREATE INDEX "_categories_v_rels_path_idx" ON "_categories_v_rels" USING btree ("path");
  CREATE INDEX "_categories_v_rels_admins_id_idx" ON "_categories_v_rels" USING btree ("admins_id");
  CREATE INDEX "_categories_v_rels_users_id_idx" ON "_categories_v_rels" USING btree ("users_id");
  CREATE INDEX "products_name_idx" ON "products" USING btree ("name");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE UNIQUE INDEX "products_sku_idx" ON "products" USING btree ("sku");
  CREATE INDEX "products_barcode_idx" ON "products" USING btree ("barcode");
  CREATE INDEX "products_brand_idx" ON "products" USING btree ("brand");
  CREATE INDEX "products_category_idx" ON "products" USING btree ("category_id");
  CREATE INDEX "products_available_quantity_idx" ON "products" USING btree ("available_quantity");
  CREATE INDEX "products_stock_status_idx" ON "products" USING btree ("stock_status");
  CREATE INDEX "products_featured_idx" ON "products" USING btree ("featured");
  CREATE INDEX "products_active_idx" ON "products" USING btree ("active");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_media_id_idx" ON "products_rels" USING btree ("media_id");
  CREATE INDEX "products_rels_admins_id_idx" ON "products_rels" USING btree ("admins_id");
  CREATE INDEX "products_rels_users_id_idx" ON "products_rels" USING btree ("users_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version_name_idx" ON "_products_v" USING btree ("version_name");
  CREATE INDEX "_products_v_version_version_slug_idx" ON "_products_v" USING btree ("version_slug");
  CREATE INDEX "_products_v_version_version_sku_idx" ON "_products_v" USING btree ("version_sku");
  CREATE INDEX "_products_v_version_version_barcode_idx" ON "_products_v" USING btree ("version_barcode");
  CREATE INDEX "_products_v_version_version_brand_idx" ON "_products_v" USING btree ("version_brand");
  CREATE INDEX "_products_v_version_version_category_idx" ON "_products_v" USING btree ("version_category_id");
  CREATE INDEX "_products_v_version_version_available_quantity_idx" ON "_products_v" USING btree ("version_available_quantity");
  CREATE INDEX "_products_v_version_version_stock_status_idx" ON "_products_v" USING btree ("version_stock_status");
  CREATE INDEX "_products_v_version_version_featured_idx" ON "_products_v" USING btree ("version_featured");
  CREATE INDEX "_products_v_version_version_active_idx" ON "_products_v" USING btree ("version_active");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_rels_order_idx" ON "_products_v_rels" USING btree ("order");
  CREATE INDEX "_products_v_rels_parent_idx" ON "_products_v_rels" USING btree ("parent_id");
  CREATE INDEX "_products_v_rels_path_idx" ON "_products_v_rels" USING btree ("path");
  CREATE INDEX "_products_v_rels_media_id_idx" ON "_products_v_rels" USING btree ("media_id");
  CREATE INDEX "_products_v_rels_admins_id_idx" ON "_products_v_rels" USING btree ("admins_id");
  CREATE INDEX "_products_v_rels_users_id_idx" ON "_products_v_rels" USING btree ("users_id");
  CREATE INDEX "addresses_customer_idx" ON "addresses" USING btree ("customer_id");
  CREATE INDEX "addresses_city_idx" ON "addresses" USING btree ("city");
  CREATE INDEX "addresses_updated_at_idx" ON "addresses" USING btree ("updated_at");
  CREATE INDEX "addresses_created_at_idx" ON "addresses" USING btree ("created_at");
  CREATE INDEX "addresses_rels_order_idx" ON "addresses_rels" USING btree ("order");
  CREATE INDEX "addresses_rels_parent_idx" ON "addresses_rels" USING btree ("parent_id");
  CREATE INDEX "addresses_rels_path_idx" ON "addresses_rels" USING btree ("path");
  CREATE INDEX "addresses_rels_admins_id_idx" ON "addresses_rels" USING btree ("admins_id");
  CREATE INDEX "addresses_rels_users_id_idx" ON "addresses_rels" USING btree ("users_id");
  CREATE INDEX "_addresses_v_parent_idx" ON "_addresses_v" USING btree ("parent_id");
  CREATE INDEX "_addresses_v_version_version_customer_idx" ON "_addresses_v" USING btree ("version_customer_id");
  CREATE INDEX "_addresses_v_version_version_city_idx" ON "_addresses_v" USING btree ("version_city");
  CREATE INDEX "_addresses_v_version_version_updated_at_idx" ON "_addresses_v" USING btree ("version_updated_at");
  CREATE INDEX "_addresses_v_version_version_created_at_idx" ON "_addresses_v" USING btree ("version_created_at");
  CREATE INDEX "_addresses_v_created_at_idx" ON "_addresses_v" USING btree ("created_at");
  CREATE INDEX "_addresses_v_updated_at_idx" ON "_addresses_v" USING btree ("updated_at");
  CREATE INDEX "_addresses_v_rels_order_idx" ON "_addresses_v_rels" USING btree ("order");
  CREATE INDEX "_addresses_v_rels_parent_idx" ON "_addresses_v_rels" USING btree ("parent_id");
  CREATE INDEX "_addresses_v_rels_path_idx" ON "_addresses_v_rels" USING btree ("path");
  CREATE INDEX "_addresses_v_rels_admins_id_idx" ON "_addresses_v_rels" USING btree ("admins_id");
  CREATE INDEX "_addresses_v_rels_users_id_idx" ON "_addresses_v_rels" USING btree ("users_id");
  CREATE INDEX "baskets_items_order_idx" ON "baskets_items" USING btree ("_order");
  CREATE INDEX "baskets_items_parent_id_idx" ON "baskets_items" USING btree ("_parent_id");
  CREATE INDEX "baskets_items_product_idx" ON "baskets_items" USING btree ("product_id");
  CREATE INDEX "baskets_customer_idx" ON "baskets" USING btree ("customer_id");
  CREATE INDEX "baskets_status_idx" ON "baskets" USING btree ("status");
  CREATE INDEX "baskets_updated_at_idx" ON "baskets" USING btree ("updated_at");
  CREATE INDEX "baskets_created_at_idx" ON "baskets" USING btree ("created_at");
  CREATE INDEX "baskets_rels_order_idx" ON "baskets_rels" USING btree ("order");
  CREATE INDEX "baskets_rels_parent_idx" ON "baskets_rels" USING btree ("parent_id");
  CREATE INDEX "baskets_rels_path_idx" ON "baskets_rels" USING btree ("path");
  CREATE INDEX "baskets_rels_admins_id_idx" ON "baskets_rels" USING btree ("admins_id");
  CREATE INDEX "baskets_rels_users_id_idx" ON "baskets_rels" USING btree ("users_id");
  CREATE INDEX "_baskets_v_version_items_order_idx" ON "_baskets_v_version_items" USING btree ("_order");
  CREATE INDEX "_baskets_v_version_items_parent_id_idx" ON "_baskets_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_baskets_v_version_items_product_idx" ON "_baskets_v_version_items" USING btree ("product_id");
  CREATE INDEX "_baskets_v_parent_idx" ON "_baskets_v" USING btree ("parent_id");
  CREATE INDEX "_baskets_v_version_version_customer_idx" ON "_baskets_v" USING btree ("version_customer_id");
  CREATE INDEX "_baskets_v_version_version_status_idx" ON "_baskets_v" USING btree ("version_status");
  CREATE INDEX "_baskets_v_version_version_updated_at_idx" ON "_baskets_v" USING btree ("version_updated_at");
  CREATE INDEX "_baskets_v_version_version_created_at_idx" ON "_baskets_v" USING btree ("version_created_at");
  CREATE INDEX "_baskets_v_created_at_idx" ON "_baskets_v" USING btree ("created_at");
  CREATE INDEX "_baskets_v_updated_at_idx" ON "_baskets_v" USING btree ("updated_at");
  CREATE INDEX "_baskets_v_rels_order_idx" ON "_baskets_v_rels" USING btree ("order");
  CREATE INDEX "_baskets_v_rels_parent_idx" ON "_baskets_v_rels" USING btree ("parent_id");
  CREATE INDEX "_baskets_v_rels_path_idx" ON "_baskets_v_rels" USING btree ("path");
  CREATE INDEX "_baskets_v_rels_admins_id_idx" ON "_baskets_v_rels" USING btree ("admins_id");
  CREATE INDEX "_baskets_v_rels_users_id_idx" ON "_baskets_v_rels" USING btree ("users_id");
  CREATE INDEX "orders_items_order_idx" ON "orders_items" USING btree ("_order");
  CREATE INDEX "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
  CREATE INDEX "orders_items_product_idx" ON "orders_items" USING btree ("product_id");
  CREATE INDEX "orders_status_history_order_idx" ON "orders_status_history" USING btree ("_order");
  CREATE INDEX "orders_status_history_parent_id_idx" ON "orders_status_history" USING btree ("_parent_id");
  CREATE INDEX "orders_status_history_changed_by_idx" ON "orders_status_history" USING btree ("changed_by_id");
  CREATE UNIQUE INDEX "orders_order_number_idx" ON "orders" USING btree ("order_number");
  CREATE INDEX "orders_customer_idx" ON "orders" USING btree ("customer_id");
  CREATE INDEX "orders_destination_city_idx" ON "orders" USING btree ("destination_city");
  CREATE INDEX "orders_grand_total_idx" ON "orders" USING btree ("grand_total");
  CREATE INDEX "orders_status_idx" ON "orders" USING btree ("status");
  CREATE INDEX "orders_payment_status_idx" ON "orders" USING btree ("payment_status");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE INDEX "orders_rels_order_idx" ON "orders_rels" USING btree ("order");
  CREATE INDEX "orders_rels_parent_idx" ON "orders_rels" USING btree ("parent_id");
  CREATE INDEX "orders_rels_path_idx" ON "orders_rels" USING btree ("path");
  CREATE INDEX "orders_rels_admins_id_idx" ON "orders_rels" USING btree ("admins_id");
  CREATE INDEX "orders_rels_users_id_idx" ON "orders_rels" USING btree ("users_id");
  CREATE INDEX "_orders_v_version_items_order_idx" ON "_orders_v_version_items" USING btree ("_order");
  CREATE INDEX "_orders_v_version_items_parent_id_idx" ON "_orders_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_orders_v_version_items_product_idx" ON "_orders_v_version_items" USING btree ("product_id");
  CREATE INDEX "_orders_v_version_status_history_order_idx" ON "_orders_v_version_status_history" USING btree ("_order");
  CREATE INDEX "_orders_v_version_status_history_parent_id_idx" ON "_orders_v_version_status_history" USING btree ("_parent_id");
  CREATE INDEX "_orders_v_version_status_history_changed_by_idx" ON "_orders_v_version_status_history" USING btree ("changed_by_id");
  CREATE INDEX "_orders_v_parent_idx" ON "_orders_v" USING btree ("parent_id");
  CREATE INDEX "_orders_v_version_version_order_number_idx" ON "_orders_v" USING btree ("version_order_number");
  CREATE INDEX "_orders_v_version_version_customer_idx" ON "_orders_v" USING btree ("version_customer_id");
  CREATE INDEX "_orders_v_version_version_destination_city_idx" ON "_orders_v" USING btree ("version_destination_city");
  CREATE INDEX "_orders_v_version_version_grand_total_idx" ON "_orders_v" USING btree ("version_grand_total");
  CREATE INDEX "_orders_v_version_version_status_idx" ON "_orders_v" USING btree ("version_status");
  CREATE INDEX "_orders_v_version_version_payment_status_idx" ON "_orders_v" USING btree ("version_payment_status");
  CREATE INDEX "_orders_v_version_version_updated_at_idx" ON "_orders_v" USING btree ("version_updated_at");
  CREATE INDEX "_orders_v_version_version_created_at_idx" ON "_orders_v" USING btree ("version_created_at");
  CREATE INDEX "_orders_v_created_at_idx" ON "_orders_v" USING btree ("created_at");
  CREATE INDEX "_orders_v_updated_at_idx" ON "_orders_v" USING btree ("updated_at");
  CREATE INDEX "_orders_v_rels_order_idx" ON "_orders_v_rels" USING btree ("order");
  CREATE INDEX "_orders_v_rels_parent_idx" ON "_orders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_orders_v_rels_path_idx" ON "_orders_v_rels" USING btree ("path");
  CREATE INDEX "_orders_v_rels_admins_id_idx" ON "_orders_v_rels" USING btree ("admins_id");
  CREATE INDEX "_orders_v_rels_users_id_idx" ON "_orders_v_rels" USING btree ("users_id");
  CREATE INDEX "payments_processed_webhook_ids_order_idx" ON "payments_processed_webhook_ids" USING btree ("_order");
  CREATE INDEX "payments_processed_webhook_ids_parent_id_idx" ON "payments_processed_webhook_ids" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "payments_transaction_id_idx" ON "payments" USING btree ("transaction_id");
  CREATE INDEX "payments_order_idx" ON "payments" USING btree ("order_id");
  CREATE INDEX "payments_status_idx" ON "payments" USING btree ("status");
  CREATE INDEX "payments_gateway_reference_idx" ON "payments" USING btree ("gateway_reference");
  CREATE UNIQUE INDEX "payments_idempotency_key_idx" ON "payments" USING btree ("idempotency_key");
  CREATE INDEX "payments_updated_at_idx" ON "payments" USING btree ("updated_at");
  CREATE INDEX "payments_created_at_idx" ON "payments" USING btree ("created_at");
  CREATE INDEX "payments_rels_order_idx" ON "payments_rels" USING btree ("order");
  CREATE INDEX "payments_rels_parent_idx" ON "payments_rels" USING btree ("parent_id");
  CREATE INDEX "payments_rels_path_idx" ON "payments_rels" USING btree ("path");
  CREATE INDEX "payments_rels_admins_id_idx" ON "payments_rels" USING btree ("admins_id");
  CREATE INDEX "payments_rels_users_id_idx" ON "payments_rels" USING btree ("users_id");
  CREATE INDEX "_payments_v_version_processed_webhook_ids_order_idx" ON "_payments_v_version_processed_webhook_ids" USING btree ("_order");
  CREATE INDEX "_payments_v_version_processed_webhook_ids_parent_id_idx" ON "_payments_v_version_processed_webhook_ids" USING btree ("_parent_id");
  CREATE INDEX "_payments_v_parent_idx" ON "_payments_v" USING btree ("parent_id");
  CREATE INDEX "_payments_v_version_version_transaction_id_idx" ON "_payments_v" USING btree ("version_transaction_id");
  CREATE INDEX "_payments_v_version_version_order_idx" ON "_payments_v" USING btree ("version_order_id");
  CREATE INDEX "_payments_v_version_version_status_idx" ON "_payments_v" USING btree ("version_status");
  CREATE INDEX "_payments_v_version_version_gateway_reference_idx" ON "_payments_v" USING btree ("version_gateway_reference");
  CREATE INDEX "_payments_v_version_version_idempotency_key_idx" ON "_payments_v" USING btree ("version_idempotency_key");
  CREATE INDEX "_payments_v_version_version_updated_at_idx" ON "_payments_v" USING btree ("version_updated_at");
  CREATE INDEX "_payments_v_version_version_created_at_idx" ON "_payments_v" USING btree ("version_created_at");
  CREATE INDEX "_payments_v_created_at_idx" ON "_payments_v" USING btree ("created_at");
  CREATE INDEX "_payments_v_updated_at_idx" ON "_payments_v" USING btree ("updated_at");
  CREATE INDEX "_payments_v_rels_order_idx" ON "_payments_v_rels" USING btree ("order");
  CREATE INDEX "_payments_v_rels_parent_idx" ON "_payments_v_rels" USING btree ("parent_id");
  CREATE INDEX "_payments_v_rels_path_idx" ON "_payments_v_rels" USING btree ("path");
  CREATE INDEX "_payments_v_rels_admins_id_idx" ON "_payments_v_rels" USING btree ("admins_id");
  CREATE INDEX "_payments_v_rels_users_id_idx" ON "_payments_v_rels" USING btree ("users_id");
  CREATE INDEX "delivery_locations_methods_order_idx" ON "delivery_locations_methods" USING btree ("order");
  CREATE INDEX "delivery_locations_methods_parent_idx" ON "delivery_locations_methods" USING btree ("parent_id");
  CREATE UNIQUE INDEX "delivery_locations_name_idx" ON "delivery_locations" USING btree ("name");
  CREATE INDEX "delivery_locations_active_idx" ON "delivery_locations" USING btree ("active");
  CREATE INDEX "delivery_locations_updated_at_idx" ON "delivery_locations" USING btree ("updated_at");
  CREATE INDEX "delivery_locations_created_at_idx" ON "delivery_locations" USING btree ("created_at");
  CREATE INDEX "delivery_locations_rels_order_idx" ON "delivery_locations_rels" USING btree ("order");
  CREATE INDEX "delivery_locations_rels_parent_idx" ON "delivery_locations_rels" USING btree ("parent_id");
  CREATE INDEX "delivery_locations_rels_path_idx" ON "delivery_locations_rels" USING btree ("path");
  CREATE INDEX "delivery_locations_rels_admins_id_idx" ON "delivery_locations_rels" USING btree ("admins_id");
  CREATE INDEX "delivery_locations_rels_users_id_idx" ON "delivery_locations_rels" USING btree ("users_id");
  CREATE INDEX "_delivery_locations_v_version_methods_order_idx" ON "_delivery_locations_v_version_methods" USING btree ("order");
  CREATE INDEX "_delivery_locations_v_version_methods_parent_idx" ON "_delivery_locations_v_version_methods" USING btree ("parent_id");
  CREATE INDEX "_delivery_locations_v_parent_idx" ON "_delivery_locations_v" USING btree ("parent_id");
  CREATE INDEX "_delivery_locations_v_version_version_name_idx" ON "_delivery_locations_v" USING btree ("version_name");
  CREATE INDEX "_delivery_locations_v_version_version_active_idx" ON "_delivery_locations_v" USING btree ("version_active");
  CREATE INDEX "_delivery_locations_v_version_version_updated_at_idx" ON "_delivery_locations_v" USING btree ("version_updated_at");
  CREATE INDEX "_delivery_locations_v_version_version_created_at_idx" ON "_delivery_locations_v" USING btree ("version_created_at");
  CREATE INDEX "_delivery_locations_v_created_at_idx" ON "_delivery_locations_v" USING btree ("created_at");
  CREATE INDEX "_delivery_locations_v_updated_at_idx" ON "_delivery_locations_v" USING btree ("updated_at");
  CREATE INDEX "_delivery_locations_v_rels_order_idx" ON "_delivery_locations_v_rels" USING btree ("order");
  CREATE INDEX "_delivery_locations_v_rels_parent_idx" ON "_delivery_locations_v_rels" USING btree ("parent_id");
  CREATE INDEX "_delivery_locations_v_rels_path_idx" ON "_delivery_locations_v_rels" USING btree ("path");
  CREATE INDEX "_delivery_locations_v_rels_admins_id_idx" ON "_delivery_locations_v_rels" USING btree ("admins_id");
  CREATE INDEX "_delivery_locations_v_rels_users_id_idx" ON "_delivery_locations_v_rels" USING btree ("users_id");
  CREATE INDEX "suppliers_updated_at_idx" ON "suppliers" USING btree ("updated_at");
  CREATE INDEX "suppliers_created_at_idx" ON "suppliers" USING btree ("created_at");
  CREATE INDEX "suppliers_rels_order_idx" ON "suppliers_rels" USING btree ("order");
  CREATE INDEX "suppliers_rels_parent_idx" ON "suppliers_rels" USING btree ("parent_id");
  CREATE INDEX "suppliers_rels_path_idx" ON "suppliers_rels" USING btree ("path");
  CREATE INDEX "suppliers_rels_products_id_idx" ON "suppliers_rels" USING btree ("products_id");
  CREATE INDEX "suppliers_rels_admins_id_idx" ON "suppliers_rels" USING btree ("admins_id");
  CREATE INDEX "suppliers_rels_users_id_idx" ON "suppliers_rels" USING btree ("users_id");
  CREATE INDEX "_suppliers_v_parent_idx" ON "_suppliers_v" USING btree ("parent_id");
  CREATE INDEX "_suppliers_v_version_version_updated_at_idx" ON "_suppliers_v" USING btree ("version_updated_at");
  CREATE INDEX "_suppliers_v_version_version_created_at_idx" ON "_suppliers_v" USING btree ("version_created_at");
  CREATE INDEX "_suppliers_v_created_at_idx" ON "_suppliers_v" USING btree ("created_at");
  CREATE INDEX "_suppliers_v_updated_at_idx" ON "_suppliers_v" USING btree ("updated_at");
  CREATE INDEX "_suppliers_v_rels_order_idx" ON "_suppliers_v_rels" USING btree ("order");
  CREATE INDEX "_suppliers_v_rels_parent_idx" ON "_suppliers_v_rels" USING btree ("parent_id");
  CREATE INDEX "_suppliers_v_rels_path_idx" ON "_suppliers_v_rels" USING btree ("path");
  CREATE INDEX "_suppliers_v_rels_products_id_idx" ON "_suppliers_v_rels" USING btree ("products_id");
  CREATE INDEX "_suppliers_v_rels_admins_id_idx" ON "_suppliers_v_rels" USING btree ("admins_id");
  CREATE INDEX "_suppliers_v_rels_users_id_idx" ON "_suppliers_v_rels" USING btree ("users_id");
  CREATE INDEX "purchase_orders_items_order_idx" ON "purchase_orders_items" USING btree ("_order");
  CREATE INDEX "purchase_orders_items_parent_id_idx" ON "purchase_orders_items" USING btree ("_parent_id");
  CREATE INDEX "purchase_orders_items_product_idx" ON "purchase_orders_items" USING btree ("product_id");
  CREATE UNIQUE INDEX "purchase_orders_purchase_order_number_idx" ON "purchase_orders" USING btree ("purchase_order_number");
  CREATE INDEX "purchase_orders_supplier_idx" ON "purchase_orders" USING btree ("supplier_id");
  CREATE INDEX "purchase_orders_updated_at_idx" ON "purchase_orders" USING btree ("updated_at");
  CREATE INDEX "purchase_orders_created_at_idx" ON "purchase_orders" USING btree ("created_at");
  CREATE INDEX "purchase_orders_rels_order_idx" ON "purchase_orders_rels" USING btree ("order");
  CREATE INDEX "purchase_orders_rels_parent_idx" ON "purchase_orders_rels" USING btree ("parent_id");
  CREATE INDEX "purchase_orders_rels_path_idx" ON "purchase_orders_rels" USING btree ("path");
  CREATE INDEX "purchase_orders_rels_admins_id_idx" ON "purchase_orders_rels" USING btree ("admins_id");
  CREATE INDEX "purchase_orders_rels_users_id_idx" ON "purchase_orders_rels" USING btree ("users_id");
  CREATE INDEX "_purchase_orders_v_version_items_order_idx" ON "_purchase_orders_v_version_items" USING btree ("_order");
  CREATE INDEX "_purchase_orders_v_version_items_parent_id_idx" ON "_purchase_orders_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_purchase_orders_v_version_items_product_idx" ON "_purchase_orders_v_version_items" USING btree ("product_id");
  CREATE INDEX "_purchase_orders_v_parent_idx" ON "_purchase_orders_v" USING btree ("parent_id");
  CREATE INDEX "_purchase_orders_v_version_version_purchase_order_number_idx" ON "_purchase_orders_v" USING btree ("version_purchase_order_number");
  CREATE INDEX "_purchase_orders_v_version_version_supplier_idx" ON "_purchase_orders_v" USING btree ("version_supplier_id");
  CREATE INDEX "_purchase_orders_v_version_version_updated_at_idx" ON "_purchase_orders_v" USING btree ("version_updated_at");
  CREATE INDEX "_purchase_orders_v_version_version_created_at_idx" ON "_purchase_orders_v" USING btree ("version_created_at");
  CREATE INDEX "_purchase_orders_v_created_at_idx" ON "_purchase_orders_v" USING btree ("created_at");
  CREATE INDEX "_purchase_orders_v_updated_at_idx" ON "_purchase_orders_v" USING btree ("updated_at");
  CREATE INDEX "_purchase_orders_v_rels_order_idx" ON "_purchase_orders_v_rels" USING btree ("order");
  CREATE INDEX "_purchase_orders_v_rels_parent_idx" ON "_purchase_orders_v_rels" USING btree ("parent_id");
  CREATE INDEX "_purchase_orders_v_rels_path_idx" ON "_purchase_orders_v_rels" USING btree ("path");
  CREATE INDEX "_purchase_orders_v_rels_admins_id_idx" ON "_purchase_orders_v_rels" USING btree ("admins_id");
  CREATE INDEX "_purchase_orders_v_rels_users_id_idx" ON "_purchase_orders_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "inventory_movements_reference_idx" ON "inventory_movements" USING btree ("reference");
  CREATE INDEX "inventory_movements_product_idx" ON "inventory_movements" USING btree ("product_id");
  CREATE INDEX "inventory_movements_recorded_by_idx" ON "inventory_movements" USING btree ("recorded_by_id");
  CREATE INDEX "inventory_movements_updated_at_idx" ON "inventory_movements" USING btree ("updated_at");
  CREATE INDEX "inventory_movements_created_at_idx" ON "inventory_movements" USING btree ("created_at");
  CREATE INDEX "inventory_movements_rels_order_idx" ON "inventory_movements_rels" USING btree ("order");
  CREATE INDEX "inventory_movements_rels_parent_idx" ON "inventory_movements_rels" USING btree ("parent_id");
  CREATE INDEX "inventory_movements_rels_path_idx" ON "inventory_movements_rels" USING btree ("path");
  CREATE INDEX "inventory_movements_rels_admins_id_idx" ON "inventory_movements_rels" USING btree ("admins_id");
  CREATE INDEX "inventory_movements_rels_users_id_idx" ON "inventory_movements_rels" USING btree ("users_id");
  CREATE INDEX "_inventory_movements_v_parent_idx" ON "_inventory_movements_v" USING btree ("parent_id");
  CREATE INDEX "_inventory_movements_v_version_version_reference_idx" ON "_inventory_movements_v" USING btree ("version_reference");
  CREATE INDEX "_inventory_movements_v_version_version_product_idx" ON "_inventory_movements_v" USING btree ("version_product_id");
  CREATE INDEX "_inventory_movements_v_version_version_recorded_by_idx" ON "_inventory_movements_v" USING btree ("version_recorded_by_id");
  CREATE INDEX "_inventory_movements_v_version_version_updated_at_idx" ON "_inventory_movements_v" USING btree ("version_updated_at");
  CREATE INDEX "_inventory_movements_v_version_version_created_at_idx" ON "_inventory_movements_v" USING btree ("version_created_at");
  CREATE INDEX "_inventory_movements_v_created_at_idx" ON "_inventory_movements_v" USING btree ("created_at");
  CREATE INDEX "_inventory_movements_v_updated_at_idx" ON "_inventory_movements_v" USING btree ("updated_at");
  CREATE INDEX "_inventory_movements_v_rels_order_idx" ON "_inventory_movements_v_rels" USING btree ("order");
  CREATE INDEX "_inventory_movements_v_rels_parent_idx" ON "_inventory_movements_v_rels" USING btree ("parent_id");
  CREATE INDEX "_inventory_movements_v_rels_path_idx" ON "_inventory_movements_v_rels" USING btree ("path");
  CREATE INDEX "_inventory_movements_v_rels_admins_id_idx" ON "_inventory_movements_v_rels" USING btree ("admins_id");
  CREATE INDEX "_inventory_movements_v_rels_users_id_idx" ON "_inventory_movements_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "shipments_shipment_number_idx" ON "shipments" USING btree ("shipment_number");
  CREATE INDEX "shipments_status_idx" ON "shipments" USING btree ("status");
  CREATE INDEX "shipments_updated_at_idx" ON "shipments" USING btree ("updated_at");
  CREATE INDEX "shipments_created_at_idx" ON "shipments" USING btree ("created_at");
  CREATE INDEX "shipments_rels_order_idx" ON "shipments_rels" USING btree ("order");
  CREATE INDEX "shipments_rels_parent_idx" ON "shipments_rels" USING btree ("parent_id");
  CREATE INDEX "shipments_rels_path_idx" ON "shipments_rels" USING btree ("path");
  CREATE INDEX "shipments_rels_orders_id_idx" ON "shipments_rels" USING btree ("orders_id");
  CREATE INDEX "shipments_rels_media_id_idx" ON "shipments_rels" USING btree ("media_id");
  CREATE INDEX "shipments_rels_admins_id_idx" ON "shipments_rels" USING btree ("admins_id");
  CREATE INDEX "shipments_rels_users_id_idx" ON "shipments_rels" USING btree ("users_id");
  CREATE INDEX "_shipments_v_parent_idx" ON "_shipments_v" USING btree ("parent_id");
  CREATE INDEX "_shipments_v_version_version_shipment_number_idx" ON "_shipments_v" USING btree ("version_shipment_number");
  CREATE INDEX "_shipments_v_version_version_status_idx" ON "_shipments_v" USING btree ("version_status");
  CREATE INDEX "_shipments_v_version_version_updated_at_idx" ON "_shipments_v" USING btree ("version_updated_at");
  CREATE INDEX "_shipments_v_version_version_created_at_idx" ON "_shipments_v" USING btree ("version_created_at");
  CREATE INDEX "_shipments_v_created_at_idx" ON "_shipments_v" USING btree ("created_at");
  CREATE INDEX "_shipments_v_updated_at_idx" ON "_shipments_v" USING btree ("updated_at");
  CREATE INDEX "_shipments_v_rels_order_idx" ON "_shipments_v_rels" USING btree ("order");
  CREATE INDEX "_shipments_v_rels_parent_idx" ON "_shipments_v_rels" USING btree ("parent_id");
  CREATE INDEX "_shipments_v_rels_path_idx" ON "_shipments_v_rels" USING btree ("path");
  CREATE INDEX "_shipments_v_rels_orders_id_idx" ON "_shipments_v_rels" USING btree ("orders_id");
  CREATE INDEX "_shipments_v_rels_media_id_idx" ON "_shipments_v_rels" USING btree ("media_id");
  CREATE INDEX "_shipments_v_rels_admins_id_idx" ON "_shipments_v_rels" USING btree ("admins_id");
  CREATE INDEX "_shipments_v_rels_users_id_idx" ON "_shipments_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "promotions_code_idx" ON "promotions" USING btree ("code");
  CREATE INDEX "promotions_active_idx" ON "promotions" USING btree ("active");
  CREATE INDEX "promotions_updated_at_idx" ON "promotions" USING btree ("updated_at");
  CREATE INDEX "promotions_created_at_idx" ON "promotions" USING btree ("created_at");
  CREATE INDEX "promotions_rels_order_idx" ON "promotions_rels" USING btree ("order");
  CREATE INDEX "promotions_rels_parent_idx" ON "promotions_rels" USING btree ("parent_id");
  CREATE INDEX "promotions_rels_path_idx" ON "promotions_rels" USING btree ("path");
  CREATE INDEX "promotions_rels_categories_id_idx" ON "promotions_rels" USING btree ("categories_id");
  CREATE INDEX "promotions_rels_admins_id_idx" ON "promotions_rels" USING btree ("admins_id");
  CREATE INDEX "promotions_rels_users_id_idx" ON "promotions_rels" USING btree ("users_id");
  CREATE INDEX "_promotions_v_parent_idx" ON "_promotions_v" USING btree ("parent_id");
  CREATE INDEX "_promotions_v_version_version_code_idx" ON "_promotions_v" USING btree ("version_code");
  CREATE INDEX "_promotions_v_version_version_active_idx" ON "_promotions_v" USING btree ("version_active");
  CREATE INDEX "_promotions_v_version_version_updated_at_idx" ON "_promotions_v" USING btree ("version_updated_at");
  CREATE INDEX "_promotions_v_version_version_created_at_idx" ON "_promotions_v" USING btree ("version_created_at");
  CREATE INDEX "_promotions_v_created_at_idx" ON "_promotions_v" USING btree ("created_at");
  CREATE INDEX "_promotions_v_updated_at_idx" ON "_promotions_v" USING btree ("updated_at");
  CREATE INDEX "_promotions_v_rels_order_idx" ON "_promotions_v_rels" USING btree ("order");
  CREATE INDEX "_promotions_v_rels_parent_idx" ON "_promotions_v_rels" USING btree ("parent_id");
  CREATE INDEX "_promotions_v_rels_path_idx" ON "_promotions_v_rels" USING btree ("path");
  CREATE INDEX "_promotions_v_rels_categories_id_idx" ON "_promotions_v_rels" USING btree ("categories_id");
  CREATE INDEX "_promotions_v_rels_admins_id_idx" ON "_promotions_v_rels" USING btree ("admins_id");
  CREATE INDEX "_promotions_v_rels_users_id_idx" ON "_promotions_v_rels" USING btree ("users_id");
  CREATE INDEX "support_tickets_responses_order_idx" ON "support_tickets_responses" USING btree ("_order");
  CREATE INDEX "support_tickets_responses_parent_id_idx" ON "support_tickets_responses" USING btree ("_parent_id");
  CREATE INDEX "support_tickets_responses_staff_idx" ON "support_tickets_responses" USING btree ("staff_id");
  CREATE UNIQUE INDEX "support_tickets_ticket_number_idx" ON "support_tickets" USING btree ("ticket_number");
  CREATE INDEX "support_tickets_customer_idx" ON "support_tickets" USING btree ("customer_id");
  CREATE INDEX "support_tickets_order_idx" ON "support_tickets" USING btree ("order_id");
  CREATE INDEX "support_tickets_status_idx" ON "support_tickets" USING btree ("status");
  CREATE INDEX "support_tickets_assigned_to_idx" ON "support_tickets" USING btree ("assigned_to_id");
  CREATE INDEX "support_tickets_updated_at_idx" ON "support_tickets" USING btree ("updated_at");
  CREATE INDEX "support_tickets_created_at_idx" ON "support_tickets" USING btree ("created_at");
  CREATE INDEX "support_tickets_rels_order_idx" ON "support_tickets_rels" USING btree ("order");
  CREATE INDEX "support_tickets_rels_parent_idx" ON "support_tickets_rels" USING btree ("parent_id");
  CREATE INDEX "support_tickets_rels_path_idx" ON "support_tickets_rels" USING btree ("path");
  CREATE INDEX "support_tickets_rels_media_id_idx" ON "support_tickets_rels" USING btree ("media_id");
  CREATE INDEX "support_tickets_rels_admins_id_idx" ON "support_tickets_rels" USING btree ("admins_id");
  CREATE INDEX "support_tickets_rels_users_id_idx" ON "support_tickets_rels" USING btree ("users_id");
  CREATE INDEX "_support_tickets_v_version_responses_order_idx" ON "_support_tickets_v_version_responses" USING btree ("_order");
  CREATE INDEX "_support_tickets_v_version_responses_parent_id_idx" ON "_support_tickets_v_version_responses" USING btree ("_parent_id");
  CREATE INDEX "_support_tickets_v_version_responses_staff_idx" ON "_support_tickets_v_version_responses" USING btree ("staff_id");
  CREATE INDEX "_support_tickets_v_parent_idx" ON "_support_tickets_v" USING btree ("parent_id");
  CREATE INDEX "_support_tickets_v_version_version_ticket_number_idx" ON "_support_tickets_v" USING btree ("version_ticket_number");
  CREATE INDEX "_support_tickets_v_version_version_customer_idx" ON "_support_tickets_v" USING btree ("version_customer_id");
  CREATE INDEX "_support_tickets_v_version_version_order_idx" ON "_support_tickets_v" USING btree ("version_order_id");
  CREATE INDEX "_support_tickets_v_version_version_status_idx" ON "_support_tickets_v" USING btree ("version_status");
  CREATE INDEX "_support_tickets_v_version_version_assigned_to_idx" ON "_support_tickets_v" USING btree ("version_assigned_to_id");
  CREATE INDEX "_support_tickets_v_version_version_updated_at_idx" ON "_support_tickets_v" USING btree ("version_updated_at");
  CREATE INDEX "_support_tickets_v_version_version_created_at_idx" ON "_support_tickets_v" USING btree ("version_created_at");
  CREATE INDEX "_support_tickets_v_created_at_idx" ON "_support_tickets_v" USING btree ("created_at");
  CREATE INDEX "_support_tickets_v_updated_at_idx" ON "_support_tickets_v" USING btree ("updated_at");
  CREATE INDEX "_support_tickets_v_rels_order_idx" ON "_support_tickets_v_rels" USING btree ("order");
  CREATE INDEX "_support_tickets_v_rels_parent_idx" ON "_support_tickets_v_rels" USING btree ("parent_id");
  CREATE INDEX "_support_tickets_v_rels_path_idx" ON "_support_tickets_v_rels" USING btree ("path");
  CREATE INDEX "_support_tickets_v_rels_media_id_idx" ON "_support_tickets_v_rels" USING btree ("media_id");
  CREATE INDEX "_support_tickets_v_rels_admins_id_idx" ON "_support_tickets_v_rels" USING btree ("admins_id");
  CREATE INDEX "_support_tickets_v_rels_users_id_idx" ON "_support_tickets_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "returns_return_number_idx" ON "returns" USING btree ("return_number");
  CREATE INDEX "returns_customer_idx" ON "returns" USING btree ("customer_id");
  CREATE INDEX "returns_order_idx" ON "returns" USING btree ("order_id");
  CREATE INDEX "returns_status_idx" ON "returns" USING btree ("status");
  CREATE INDEX "returns_updated_at_idx" ON "returns" USING btree ("updated_at");
  CREATE INDEX "returns_created_at_idx" ON "returns" USING btree ("created_at");
  CREATE INDEX "returns_rels_order_idx" ON "returns_rels" USING btree ("order");
  CREATE INDEX "returns_rels_parent_idx" ON "returns_rels" USING btree ("parent_id");
  CREATE INDEX "returns_rels_path_idx" ON "returns_rels" USING btree ("path");
  CREATE INDEX "returns_rels_media_id_idx" ON "returns_rels" USING btree ("media_id");
  CREATE INDEX "returns_rels_admins_id_idx" ON "returns_rels" USING btree ("admins_id");
  CREATE INDEX "returns_rels_users_id_idx" ON "returns_rels" USING btree ("users_id");
  CREATE INDEX "_returns_v_parent_idx" ON "_returns_v" USING btree ("parent_id");
  CREATE INDEX "_returns_v_version_version_return_number_idx" ON "_returns_v" USING btree ("version_return_number");
  CREATE INDEX "_returns_v_version_version_customer_idx" ON "_returns_v" USING btree ("version_customer_id");
  CREATE INDEX "_returns_v_version_version_order_idx" ON "_returns_v" USING btree ("version_order_id");
  CREATE INDEX "_returns_v_version_version_status_idx" ON "_returns_v" USING btree ("version_status");
  CREATE INDEX "_returns_v_version_version_updated_at_idx" ON "_returns_v" USING btree ("version_updated_at");
  CREATE INDEX "_returns_v_version_version_created_at_idx" ON "_returns_v" USING btree ("version_created_at");
  CREATE INDEX "_returns_v_created_at_idx" ON "_returns_v" USING btree ("created_at");
  CREATE INDEX "_returns_v_updated_at_idx" ON "_returns_v" USING btree ("updated_at");
  CREATE INDEX "_returns_v_rels_order_idx" ON "_returns_v_rels" USING btree ("order");
  CREATE INDEX "_returns_v_rels_parent_idx" ON "_returns_v_rels" USING btree ("parent_id");
  CREATE INDEX "_returns_v_rels_path_idx" ON "_returns_v_rels" USING btree ("path");
  CREATE INDEX "_returns_v_rels_media_id_idx" ON "_returns_v_rels" USING btree ("media_id");
  CREATE INDEX "_returns_v_rels_admins_id_idx" ON "_returns_v_rels" USING btree ("admins_id");
  CREATE INDEX "_returns_v_rels_users_id_idx" ON "_returns_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "expenses_reference_idx" ON "expenses" USING btree ("reference");
  CREATE INDEX "expenses_date_idx" ON "expenses" USING btree ("date");
  CREATE INDEX "expenses_updated_at_idx" ON "expenses" USING btree ("updated_at");
  CREATE INDEX "expenses_created_at_idx" ON "expenses" USING btree ("created_at");
  CREATE INDEX "expenses_rels_order_idx" ON "expenses_rels" USING btree ("order");
  CREATE INDEX "expenses_rels_parent_idx" ON "expenses_rels" USING btree ("parent_id");
  CREATE INDEX "expenses_rels_path_idx" ON "expenses_rels" USING btree ("path");
  CREATE INDEX "expenses_rels_media_id_idx" ON "expenses_rels" USING btree ("media_id");
  CREATE INDEX "expenses_rels_admins_id_idx" ON "expenses_rels" USING btree ("admins_id");
  CREATE INDEX "expenses_rels_users_id_idx" ON "expenses_rels" USING btree ("users_id");
  CREATE INDEX "_expenses_v_parent_idx" ON "_expenses_v" USING btree ("parent_id");
  CREATE INDEX "_expenses_v_version_version_reference_idx" ON "_expenses_v" USING btree ("version_reference");
  CREATE INDEX "_expenses_v_version_version_date_idx" ON "_expenses_v" USING btree ("version_date");
  CREATE INDEX "_expenses_v_version_version_updated_at_idx" ON "_expenses_v" USING btree ("version_updated_at");
  CREATE INDEX "_expenses_v_version_version_created_at_idx" ON "_expenses_v" USING btree ("version_created_at");
  CREATE INDEX "_expenses_v_created_at_idx" ON "_expenses_v" USING btree ("created_at");
  CREATE INDEX "_expenses_v_updated_at_idx" ON "_expenses_v" USING btree ("updated_at");
  CREATE INDEX "_expenses_v_rels_order_idx" ON "_expenses_v_rels" USING btree ("order");
  CREATE INDEX "_expenses_v_rels_parent_idx" ON "_expenses_v_rels" USING btree ("parent_id");
  CREATE INDEX "_expenses_v_rels_path_idx" ON "_expenses_v_rels" USING btree ("path");
  CREATE INDEX "_expenses_v_rels_media_id_idx" ON "_expenses_v_rels" USING btree ("media_id");
  CREATE INDEX "_expenses_v_rels_admins_id_idx" ON "_expenses_v_rels" USING btree ("admins_id");
  CREATE INDEX "_expenses_v_rels_users_id_idx" ON "_expenses_v_rels" USING btree ("users_id");
  CREATE INDEX "audit_logs_action_idx" ON "audit_logs" USING btree ("action");
  CREATE INDEX "audit_logs_collection_name_idx" ON "audit_logs" USING btree ("collection_name");
  CREATE INDEX "audit_logs_document_id_idx" ON "audit_logs" USING btree ("document_id");
  CREATE INDEX "audit_logs_updated_at_idx" ON "audit_logs" USING btree ("updated_at");
  CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING btree ("created_at");
  CREATE INDEX "audit_logs_rels_order_idx" ON "audit_logs_rels" USING btree ("order");
  CREATE INDEX "audit_logs_rels_parent_idx" ON "audit_logs_rels" USING btree ("parent_id");
  CREATE INDEX "audit_logs_rels_path_idx" ON "audit_logs_rels" USING btree ("path");
  CREATE INDEX "audit_logs_rels_admins_id_idx" ON "audit_logs_rels" USING btree ("admins_id");
  CREATE INDEX "audit_logs_rels_users_id_idx" ON "audit_logs_rels" USING btree ("users_id");
  CREATE INDEX "_audit_logs_v_parent_idx" ON "_audit_logs_v" USING btree ("parent_id");
  CREATE INDEX "_audit_logs_v_version_version_action_idx" ON "_audit_logs_v" USING btree ("version_action");
  CREATE INDEX "_audit_logs_v_version_version_collection_name_idx" ON "_audit_logs_v" USING btree ("version_collection_name");
  CREATE INDEX "_audit_logs_v_version_version_document_id_idx" ON "_audit_logs_v" USING btree ("version_document_id");
  CREATE INDEX "_audit_logs_v_version_version_updated_at_idx" ON "_audit_logs_v" USING btree ("version_updated_at");
  CREATE INDEX "_audit_logs_v_version_version_created_at_idx" ON "_audit_logs_v" USING btree ("version_created_at");
  CREATE INDEX "_audit_logs_v_created_at_idx" ON "_audit_logs_v" USING btree ("created_at");
  CREATE INDEX "_audit_logs_v_updated_at_idx" ON "_audit_logs_v" USING btree ("updated_at");
  CREATE INDEX "_audit_logs_v_rels_order_idx" ON "_audit_logs_v_rels" USING btree ("order");
  CREATE INDEX "_audit_logs_v_rels_parent_idx" ON "_audit_logs_v_rels" USING btree ("parent_id");
  CREATE INDEX "_audit_logs_v_rels_path_idx" ON "_audit_logs_v_rels" USING btree ("path");
  CREATE INDEX "_audit_logs_v_rels_admins_id_idx" ON "_audit_logs_v_rels" USING btree ("admins_id");
  CREATE INDEX "_audit_logs_v_rels_users_id_idx" ON "_audit_logs_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_admins_id_idx" ON "payload_locked_documents_rels" USING btree ("admins_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("folders_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_addresses_id_idx" ON "payload_locked_documents_rels" USING btree ("addresses_id");
  CREATE INDEX "payload_locked_documents_rels_baskets_id_idx" ON "payload_locked_documents_rels" USING btree ("baskets_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_payments_id_idx" ON "payload_locked_documents_rels" USING btree ("payments_id");
  CREATE INDEX "payload_locked_documents_rels_delivery_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("delivery_locations_id");
  CREATE INDEX "payload_locked_documents_rels_suppliers_id_idx" ON "payload_locked_documents_rels" USING btree ("suppliers_id");
  CREATE INDEX "payload_locked_documents_rels_purchase_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("purchase_orders_id");
  CREATE INDEX "payload_locked_documents_rels_inventory_movements_id_idx" ON "payload_locked_documents_rels" USING btree ("inventory_movements_id");
  CREATE INDEX "payload_locked_documents_rels_shipments_id_idx" ON "payload_locked_documents_rels" USING btree ("shipments_id");
  CREATE INDEX "payload_locked_documents_rels_promotions_id_idx" ON "payload_locked_documents_rels" USING btree ("promotions_id");
  CREATE INDEX "payload_locked_documents_rels_support_tickets_id_idx" ON "payload_locked_documents_rels" USING btree ("support_tickets_id");
  CREATE INDEX "payload_locked_documents_rels_returns_id_idx" ON "payload_locked_documents_rels" USING btree ("returns_id");
  CREATE INDEX "payload_locked_documents_rels_expenses_id_idx" ON "payload_locked_documents_rels" USING btree ("expenses_id");
  CREATE INDEX "payload_locked_documents_rels_audit_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_logs_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_admins_id_idx" ON "payload_preferences_rels" USING btree ("admins_id");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_admins_id_idx" ON "payload_llm_instructions_rels" USING btree ("admins_id");
  CREATE INDEX "payload_llm_instructions_rels_users_id_idx" ON "payload_llm_instructions_rels" USING btree ("users_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "admins_sessions" CASCADE;
  DROP TABLE "admins" CASCADE;
  DROP TABLE "admins_rels" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "users_rels" CASCADE;
  DROP TABLE "_users_v_version_sessions" CASCADE;
  DROP TABLE "_users_v" CASCADE;
  DROP TABLE "_users_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_rels" CASCADE;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "_media_v_rels" CASCADE;
  DROP TABLE "folders" CASCADE;
  DROP TABLE "folders_rels" CASCADE;
  DROP TABLE "_folders_v" CASCADE;
  DROP TABLE "_folders_v_rels" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_rels" CASCADE;
  DROP TABLE "_tags_v" CASCADE;
  DROP TABLE "_tags_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_rels" CASCADE;
  DROP TABLE "_categories_v" CASCADE;
  DROP TABLE "_categories_v_rels" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "_products_v_rels" CASCADE;
  DROP TABLE "addresses" CASCADE;
  DROP TABLE "addresses_rels" CASCADE;
  DROP TABLE "_addresses_v" CASCADE;
  DROP TABLE "_addresses_v_rels" CASCADE;
  DROP TABLE "baskets_items" CASCADE;
  DROP TABLE "baskets" CASCADE;
  DROP TABLE "baskets_rels" CASCADE;
  DROP TABLE "_baskets_v_version_items" CASCADE;
  DROP TABLE "_baskets_v" CASCADE;
  DROP TABLE "_baskets_v_rels" CASCADE;
  DROP TABLE "orders_items" CASCADE;
  DROP TABLE "orders_status_history" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "orders_rels" CASCADE;
  DROP TABLE "_orders_v_version_items" CASCADE;
  DROP TABLE "_orders_v_version_status_history" CASCADE;
  DROP TABLE "_orders_v" CASCADE;
  DROP TABLE "_orders_v_rels" CASCADE;
  DROP TABLE "payments_processed_webhook_ids" CASCADE;
  DROP TABLE "payments" CASCADE;
  DROP TABLE "payments_rels" CASCADE;
  DROP TABLE "_payments_v_version_processed_webhook_ids" CASCADE;
  DROP TABLE "_payments_v" CASCADE;
  DROP TABLE "_payments_v_rels" CASCADE;
  DROP TABLE "delivery_locations_methods" CASCADE;
  DROP TABLE "delivery_locations" CASCADE;
  DROP TABLE "delivery_locations_rels" CASCADE;
  DROP TABLE "_delivery_locations_v_version_methods" CASCADE;
  DROP TABLE "_delivery_locations_v" CASCADE;
  DROP TABLE "_delivery_locations_v_rels" CASCADE;
  DROP TABLE "suppliers" CASCADE;
  DROP TABLE "suppliers_rels" CASCADE;
  DROP TABLE "_suppliers_v" CASCADE;
  DROP TABLE "_suppliers_v_rels" CASCADE;
  DROP TABLE "purchase_orders_items" CASCADE;
  DROP TABLE "purchase_orders" CASCADE;
  DROP TABLE "purchase_orders_rels" CASCADE;
  DROP TABLE "_purchase_orders_v_version_items" CASCADE;
  DROP TABLE "_purchase_orders_v" CASCADE;
  DROP TABLE "_purchase_orders_v_rels" CASCADE;
  DROP TABLE "inventory_movements" CASCADE;
  DROP TABLE "inventory_movements_rels" CASCADE;
  DROP TABLE "_inventory_movements_v" CASCADE;
  DROP TABLE "_inventory_movements_v_rels" CASCADE;
  DROP TABLE "shipments" CASCADE;
  DROP TABLE "shipments_rels" CASCADE;
  DROP TABLE "_shipments_v" CASCADE;
  DROP TABLE "_shipments_v_rels" CASCADE;
  DROP TABLE "promotions" CASCADE;
  DROP TABLE "promotions_rels" CASCADE;
  DROP TABLE "_promotions_v" CASCADE;
  DROP TABLE "_promotions_v_rels" CASCADE;
  DROP TABLE "support_tickets_responses" CASCADE;
  DROP TABLE "support_tickets" CASCADE;
  DROP TABLE "support_tickets_rels" CASCADE;
  DROP TABLE "_support_tickets_v_version_responses" CASCADE;
  DROP TABLE "_support_tickets_v" CASCADE;
  DROP TABLE "_support_tickets_v_rels" CASCADE;
  DROP TABLE "returns" CASCADE;
  DROP TABLE "returns_rels" CASCADE;
  DROP TABLE "_returns_v" CASCADE;
  DROP TABLE "_returns_v_rels" CASCADE;
  DROP TABLE "expenses" CASCADE;
  DROP TABLE "expenses_rels" CASCADE;
  DROP TABLE "_expenses_v" CASCADE;
  DROP TABLE "_expenses_v_rels" CASCADE;
  DROP TABLE "audit_logs" CASCADE;
  DROP TABLE "audit_logs_rels" CASCADE;
  DROP TABLE "_audit_logs_v" CASCADE;
  DROP TABLE "_audit_logs_v_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "payload_llm_instructions" CASCADE;
  DROP TABLE "payload_llm_instructions_rels" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_admins_role";
  DROP TYPE "public"."enum_users_account_type";
  DROP TYPE "public"."enum_users_status";
  DROP TYPE "public"."enum__users_v_version_account_type";
  DROP TYPE "public"."enum__users_v_version_status";
  DROP TYPE "public"."enum_products_stock_status";
  DROP TYPE "public"."enum_products_fulfilment_model";
  DROP TYPE "public"."enum_products_tax_classification";
  DROP TYPE "public"."enum_products_import_eligibility";
  DROP TYPE "public"."enum__products_v_version_stock_status";
  DROP TYPE "public"."enum__products_v_version_fulfilment_model";
  DROP TYPE "public"."enum__products_v_version_tax_classification";
  DROP TYPE "public"."enum__products_v_version_import_eligibility";
  DROP TYPE "public"."enum_baskets_status";
  DROP TYPE "public"."enum__baskets_v_version_status";
  DROP TYPE "public"."enum_orders_items_fulfilment_status";
  DROP TYPE "public"."enum_orders_delivery_method";
  DROP TYPE "public"."enum_orders_pricing_currency";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_orders_payment_status";
  DROP TYPE "public"."enum__orders_v_version_items_fulfilment_status";
  DROP TYPE "public"."enum__orders_v_version_delivery_method";
  DROP TYPE "public"."enum__orders_v_version_pricing_currency";
  DROP TYPE "public"."enum__orders_v_version_status";
  DROP TYPE "public"."enum__orders_v_version_payment_status";
  DROP TYPE "public"."enum_payments_provider";
  DROP TYPE "public"."enum_payments_currency";
  DROP TYPE "public"."enum_payments_status";
  DROP TYPE "public"."enum__payments_v_version_provider";
  DROP TYPE "public"."enum__payments_v_version_currency";
  DROP TYPE "public"."enum__payments_v_version_status";
  DROP TYPE "public"."enum_delivery_locations_methods";
  DROP TYPE "public"."enum__delivery_locations_v_version_methods";
  DROP TYPE "public"."enum_purchase_orders_status";
  DROP TYPE "public"."enum__purchase_orders_v_version_status";
  DROP TYPE "public"."enum_inventory_movements_type";
  DROP TYPE "public"."enum_inventory_movements_stock_location";
  DROP TYPE "public"."enum__inventory_movements_v_version_type";
  DROP TYPE "public"."enum__inventory_movements_v_version_stock_location";
  DROP TYPE "public"."enum_shipments_status";
  DROP TYPE "public"."enum__shipments_v_version_status";
  DROP TYPE "public"."enum_promotions_type";
  DROP TYPE "public"."enum__promotions_v_version_type";
  DROP TYPE "public"."enum_support_tickets_category";
  DROP TYPE "public"."enum_support_tickets_priority";
  DROP TYPE "public"."enum_support_tickets_status";
  DROP TYPE "public"."enum__support_tickets_v_version_category";
  DROP TYPE "public"."enum__support_tickets_v_version_priority";
  DROP TYPE "public"."enum__support_tickets_v_version_status";
  DROP TYPE "public"."enum_returns_reason";
  DROP TYPE "public"."enum_returns_status";
  DROP TYPE "public"."enum__returns_v_version_reason";
  DROP TYPE "public"."enum__returns_v_version_status";
  DROP TYPE "public"."enum_expenses_category";
  DROP TYPE "public"."enum_expenses_currency";
  DROP TYPE "public"."enum__expenses_v_version_category";
  DROP TYPE "public"."enum__expenses_v_version_currency";
  DROP TYPE "public"."enum_payload_llm_instructions_entity_type";`)
}
