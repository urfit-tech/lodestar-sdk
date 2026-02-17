-- -------------------------------------------------------------
-- TablePlus 6.7.4(642)
--
-- https://tableplus.com/
--
-- Database: postgres
-- Generation Time: 2026-02-13 17:59:02.2630
-- -------------------------------------------------------------




























































































































































































































































































































































-- Table Definition
CREATE TABLE "public"."member_announcement_status" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "announcement_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "read_at" timestamptz,
    "remind_at" timestamptz,
    "is_dismissed" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."lead_status_category" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "member_id" text NOT NULL,
    "category_id" text NOT NULL,
    "status" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."lead_status_category"."member_id" IS '業務會員id';

-- Table Definition
CREATE TABLE "public"."announcement" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "title" text NOT NULL,
    "content" text,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "published_at" timestamptz,
    "is_universal_display" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    "remind_period_amount" numeric,
    "remind_period_type" text,
    "creator_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."mail_verification_code" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "code" text NOT NULL,
    "app_id" text NOT NULL,
    "email" text NOT NULL,
    "type" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "expired_at" timestamptz NOT NULL,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."mail_verification_code"."type" IS 'login-device-limit,';

-- Table Definition
CREATE TABLE "public"."temporally_exclusive_resource" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "type" text NOT NULL,
    "target" text NOT NULL,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_layout_template_config" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "module_data" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "program_id" uuid NOT NULL,
    "program_layout_template_id" uuid NOT NULL,
    "is_active" bool NOT NULL DEFAULT true,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."announcement_page" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "announcement_id" uuid NOT NULL,
    "path" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."event" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "source_target" uuid,
    "metadata" jsonb,
    "started_at" timestamptz NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "deleted_at" timestamptz,
    "source_type" text,
    "ended_at" timestamptz NOT NULL,
    "rrule" text,
    "until" timestamptz,
    "title" text,
    "description" text,
    "is_all_day" bool NOT NULL DEFAULT false,
    "app_id" text NOT NULL,
    "location" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_layout_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" varchar(255) NOT NULL,
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "module_name" jsonb,
    "variant" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."physical_space" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "capacity_amount" numeric NOT NULL,
    "capacity_type" text NOT NULL,
    "name" text NOT NULL,
    "metadata" jsonb,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."event_temporally_exclusive_resource" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "temporally_exclusive_resource_id" uuid NOT NULL,
    "metadata" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    "role" text,
    "event_id" uuid NOT NULL,
    "is_exclusive" bool NOT NULL DEFAULT true,
    "is_attending" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."schedule_template" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "app_id" text NOT NULL,
    "member_id" text NOT NULL,
    "name" text NOT NULL,
    "language" text NOT NULL,
    "rrule" text,
    "course_rows" jsonb NOT NULL DEFAULT '[]'::jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."coin_log_audit_log" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "member_id" text NOT NULL,
    "action" text NOT NULL,
    "target" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."reviewable" (
    "path" text NOT NULL,
    "app_id" text NOT NULL,
    "is_writable" bool,
    "is_item_viewable" bool,
    "is_score_viewable" bool,
    PRIMARY KEY ("path","app_id")
);

-- Table Definition
CREATE TABLE "public"."runner_config" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "runner_name" text NOT NULL,
    "batch_size" int4 NOT NULL DEFAULT 20,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "interval_ms" int4 NOT NULL DEFAULT 300000,
    "backend_project" text NOT NULL DEFAULT 'lodestar_server'::text CHECK (backend_project = ANY (ARRAY['lodestar_server'::text, 'kolable_server'::text, 'lodestar-app-backend'::text])),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."classroom" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "app_id" text NOT NULL,
    "campus_id" uuid,
    "name" text NOT NULL,
    "capacity" int4 NOT NULL DEFAULT 10,
    "system_name" text,
    "is_active" bool NOT NULL DEFAULT true,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_rating" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "manager_id" text NOT NULL,
    "member_id" text NOT NULL,
    "rating" numeric NOT NULL DEFAULT 0 CHECK ((rating >= (0)::numeric) AND (rating <= (5)::numeric)),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."permission_group_audit_log" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "member_id" text NOT NULL,
    "action" text NOT NULL CHECK (action = ANY (ARRAY['INSERT'::text, 'UPDATE'::text, 'DELETE'::text])),
    "old" jsonb NOT NULL DEFAULT '{}'::jsonb,
    "new" jsonb NOT NULL DEFAULT '{}'::jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "target" uuid NOT NULL,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."invoice_log" (
    "merchant_order_no" text NOT NULL,
    "status" text NOT NULL,
    "message" text NOT NULL,
    "app_invoice_gateway_id" uuid NOT NULL,
    "order_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "invoice_number" text,
    "invoice_trans_no" text,
    "invoice_random_number" text,
    "options" jsonb,
    PRIMARY KEY ("merchant_order_no")
);

-- Column Comment
COMMENT ON COLUMN "public"."invoice_log"."merchant_order_no" IS '自訂編號';

-- Table Definition
CREATE TABLE "public"."appointment_plan_category" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "appointment_plan_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."schedule_validity_rule" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "app_id" text NOT NULL,
    "type" text NOT NULL,
    "language" text NOT NULL,
    "class_count" int4 NOT NULL CHECK (class_count > 0),
    "valid_days" int4 NOT NULL CHECK (valid_days > 0),
    "status" text NOT NULL DEFAULT 'ACTIVE'::text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "updated_by" text NOT NULL,
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."activity_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "activity_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."activity" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "description" text,
    "is_participants_visible" bool NOT NULL DEFAULT false,
    "cover_url" text,
    "organizer_id" text NOT NULL,
    "app_id" text NOT NULL,
    "published_at" timestamptz,
    "position" int4,
    "support_locales" jsonb,
    "deleted_at" timestamptz,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "is_private" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_learned_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "period" timestamptz NOT NULL,
    "duration" numeric DEFAULT '0'::numeric,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."activity_session_ticket" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "activity_session_id" uuid NOT NULL,
    "activity_ticket_id" uuid NOT NULL,
    "activity_session_type" text NOT NULL DEFAULT 'offline'::text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."activity_session_ticket"."activity_session_type" IS 'offline | online';

-- Table Definition
CREATE TABLE "public"."activity_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "activity_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "title" text NOT NULL,
    "abstract" text,
    "description" text,
    "cover_url" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "is_subscription" bool NOT NULL DEFAULT false,
    "sold_at" timestamptz,
    "list_price" numeric,
    "sale_price" numeric,
    "position" int4,
    "in_advance" bool NOT NULL DEFAULT false,
    "cover_video_url" text,
    "is_sold_out" bool,
    "support_locales" jsonb,
    "is_deleted" bool NOT NULL DEFAULT false,
    "is_private" bool NOT NULL DEFAULT false,
    "updated_at" timestamptz DEFAULT now(),
    "is_issues_open" bool NOT NULL DEFAULT true,
    "is_countdown_timer_visible" bool NOT NULL DEFAULT false,
    "is_introduction_section_visible" bool NOT NULL DEFAULT true,
    "meta_tag" jsonb,
    "is_enrolled_count_visible" bool NOT NULL DEFAULT true,
    "cover_mobile_url" text,
    "cover_thumbnail_url" text,
    "metadata" jsonb,
    "views" numeric NOT NULL DEFAULT '0'::numeric,
    "display_header" bool NOT NULL DEFAULT true,
    "display_footer" bool NOT NULL DEFAULT true,
    "cover_type" text NOT NULL DEFAULT 'image'::text,
    "mobile_cover_type" text NOT NULL DEFAULT 'image'::text,
    "activated_layout_template_config_id" uuid,
    "label" text,
    "label_color_type" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program"."label_color_type" IS 'Record the program label color combination number, and search for the corresponding combination in app_setting under program_label_color.config.';

-- Table Definition
CREATE TABLE "public"."activity_session" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "started_at" timestamptz NOT NULL,
    "ended_at" timestamptz NOT NULL,
    "location" text,
    "activity_id" uuid NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "threshold" numeric,
    "online_link" text,
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_setting" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "key" text NOT NULL,
    "value" text NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."order_log" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "discount_type" int4 NOT NULL DEFAULT 0,
    "discount_point" numeric NOT NULL DEFAULT 0,
    "discount_coupon_id" uuid,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "invoice_options" jsonb NOT NULL,
    "discount_price" numeric NOT NULL DEFAULT 0,
    "updated_at" timestamptz,
    "message" text,
    "payment_model" jsonb,
    "delivered_at" timestamptz,
    "deliver_message" text,
    "shipping" jsonb,
    "retried_at" timestamptz,
    "expired_at" timestamptz DEFAULT (now() + '3 days'::interval),
    "auto_renewed_at" timestamptz,
    "status" text NOT NULL DEFAULT 'UNKNOWN'::text,
    "last_paid_at" timestamptz,
    "is_deleted" bool NOT NULL DEFAULT false,
    "parent_order_id" text,
    "transferred_at" timestamptz,
    "options" jsonb,
    "custom_id" text,
    "invoice_issued_at" timestamptz,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."order_log"."discount_type" IS 'abandoned';
COMMENT ON COLUMN "public"."order_log"."discount_point" IS 'abandoned';
COMMENT ON COLUMN "public"."order_log"."discount_coupon_id" IS 'abandoned';
COMMENT ON COLUMN "public"."order_log"."invoice_options" IS 'name | email | phone | address | postCode | buyerPhone | uniformTitle | uniformNumber | status | invoiceNumber | invoiceTransNo';
COMMENT ON COLUMN "public"."order_log"."discount_price" IS 'abandoned';
COMMENT ON COLUMN "public"."order_log"."payment_model" IS '{type: "perpetual" | "subscription" | "groupBuying", gateway: "spgateway" | "parenting" | "tappay", method: "credit" | "vacc" | "cvs" | "instflag" | "unionpay" | "webatm" | "barcode" }';
COMMENT ON COLUMN "public"."order_log"."delivered_at" IS 'merchandise shipping advice';
COMMENT ON COLUMN "public"."order_log"."retried_at" IS 'the time failed order retry next time';
COMMENT ON COLUMN "public"."order_log"."expired_at" IS 'expired order cannot be paid';
COMMENT ON COLUMN "public"."order_log"."status" IS 'SUCCESS, MATCHING, REFUND, PARTIAL_REFUND, PARTIAL_EXPIRED, PARTIAL_PAID, EXPIRED, UNPAID';

-- Table Definition
CREATE TABLE "public"."product" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "type" text NOT NULL,
    "target" text NOT NULL,
    "sku" text,
    "coin_back" numeric NOT NULL DEFAULT 0,
    "coin_period_amount" int4,
    "coin_period_type" text,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "level" numeric NOT NULL DEFAULT '0'::numeric,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."product"."id" IS '{type}_{target}, ex: Program_123-456, ProgramPlan_123-456';
COMMENT ON COLUMN "public"."product"."type" IS 'ProgramPlan / ProgramContent / ProgramPackagePlan / ActivityTicket / Card / Merchandise / MerchandiseSpec / ProjectPlan / PodcastProgram / PodcastPlan / AppointmentServicePlan / VoucherPlan';

-- Table Definition
CREATE TABLE "public"."order_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "order_id" text NOT NULL,
    "product_id" text NOT NULL,
    "name" text NOT NULL,
    "description" text,
    "price" numeric NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "auto_renewed" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "accumulated_errors" int4 DEFAULT 0,
    "deliverables" jsonb,
    "options" jsonb,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    "updated_at" timestamptz DEFAULT now(),
    "delivered_at" timestamp,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."activity_ticket" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "started_at" timestamptz NOT NULL,
    "ended_at" timestamptz NOT NULL,
    "price" numeric NOT NULL,
    "count" int4 NOT NULL,
    "description" text,
    "is_published" bool NOT NULL,
    "title" text NOT NULL,
    "activity_id" uuid NOT NULL,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."activity_ticket"."count" IS 'unlimited as 99999999';

-- Table Definition
CREATE TABLE "public"."member" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "roles_deprecated" jsonb,
    "name" text NOT NULL DEFAULT '未命名使用者'::text,
    "email" text NOT NULL,
    "picture_url" text,
    "metadata" jsonb NOT NULL DEFAULT jsonb_build_object(),
    "description" text,
    "created_at" timestamptz DEFAULT now(),
    "logined_at" timestamptz,
    "username" text NOT NULL,
    "passhash" text,
    "facebook_user_id" text,
    "google_user_id" text,
    "abstract" text,
    "title" text,
    "role" text NOT NULL CHECK ((role = 'app-owner'::text) OR (role = 'content-creator'::text) OR (role = 'general-member'::text)),
    "refresh_token" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "zoom_user_id_deprecate" text,
    "youtube_channel_ids" jsonb,
    "manager_id" text,
    "assigned_at" timestamptz,
    "star" numeric DEFAULT '0'::numeric,
    "line_user_id" text,
    "commonhealth_user_id" text,
    "last_member_note_created" timestamptz,
    "status" text NOT NULL DEFAULT 'verified'::text CHECK (status = ANY (ARRAY['invited'::text, 'verified'::text, 'activated'::text, 'engaged'::text])),
    "verified_emails" jsonb NOT NULL DEFAULT jsonb_build_array(),
    "is_business" bool NOT NULL DEFAULT false,
    "last_member_note_answered" timestamptz,
    "last_member_note_called" timestamptz,
    "followed_at" timestamptz,
    "closed_at" timestamptz,
    "completed_at" timestamptz,
    "recycled_at" timestamptz,
    "excluded_at" timestamptz,
    "last_manager_assigned_at" timestamptz,
    "lead_status_category_id" uuid,
    "callbacked_at" timestamptz,
    "code" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member"."roles_deprecated" IS '["admin", "creator", "member"]';
COMMENT ON COLUMN "public"."member"."role" IS 'app-owner / content-creator / general-member';
COMMENT ON COLUMN "public"."member"."youtube_channel_ids" IS 'array of youtube channel ids';
COMMENT ON COLUMN "public"."member"."status" IS 'invited | verified | activated | engaged';

-- Table Definition
CREATE TABLE "public"."category" (
    "name" text NOT NULL,
    "class" text NOT NULL,
    "position" int4 NOT NULL,
    "app_id" text NOT NULL,
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "filterable" bool NOT NULL DEFAULT true,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."category"."class" IS 'program | podcastProgram | activity | post | merchandise | creator';

-- Table Definition
CREATE TABLE "public"."program_package_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_package_id" uuid NOT NULL,
    "is_subscription" bool NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "period_amount" numeric,
    "period_type" text,
    "list_price" numeric NOT NULL,
    "sale_price" numeric,
    "sold_at" timestamptz,
    "discount_down_price" numeric,
    "position" numeric NOT NULL,
    "is_tempo_delivery" bool NOT NULL DEFAULT false,
    "is_participants_visible" bool NOT NULL DEFAULT true,
    "remind_period_amount" int4,
    "remind_period_type" text,
    "is_countdown_timer_visible" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_package_plan"."period_type" IS 'Y / M / W / D';

-- Table Definition
CREATE TABLE "public"."coupon_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "type" int4 NOT NULL DEFAULT 1,
    "constraint" numeric,
    "amount" numeric NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "scope" jsonb,
    "updated_at" timestamptz DEFAULT now(),
    "created_at" timestamptz DEFAULT now(),
    "editor_id" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."coupon_plan"."type" IS '1 - cash / 2 - percent';

-- Table Definition
CREATE TABLE "public"."coupon" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "coupon_code_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_package_program" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_package_id" uuid NOT NULL,
    "program_id" uuid NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "type" int4 NOT NULL DEFAULT 1,
    "program_id" uuid NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "gains" jsonb,
    "sale_price" numeric,
    "list_price" numeric NOT NULL,
    "sold_at" timestamptz,
    "period_type" text,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "discount_down_price" numeric NOT NULL DEFAULT 0,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    "period_amount" numeric DEFAULT 1,
    "auto_renewed" bool NOT NULL DEFAULT false,
    "is_participants_visible" bool NOT NULL DEFAULT false,
    "published_at" timestamptz,
    "is_countdown_timer_visible" bool NOT NULL DEFAULT false,
    "group_buying_people" numeric,
    "remind_period_amount" int4,
    "remind_period_type" text,
    "is_primary" bool NOT NULL DEFAULT false,
    "is_deleted" bool NOT NULL DEFAULT false,
    "card_id" uuid,
    "position" int4 NOT NULL DEFAULT 0,
    "sale_price_prefix" text,
    "sale_price_suffix" text,
    "list_price_prefix" text,
    "list_price_suffix" text,
    "price_description" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_plan"."type" IS '1 - subscribe all / 2 - subscribe from now / 3 - all';

-- Table Definition
CREATE TABLE "public"."program_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_section" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "position" int4 NOT NULL,
    "collapsed_status" bool NOT NULL DEFAULT true,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_progress" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "progress" numeric NOT NULL DEFAULT 0,
    "last_progress" numeric NOT NULL DEFAULT 0,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "content_section_id" uuid NOT NULL,
    "title" text NOT NULL,
    "abstract" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "position" int4 NOT NULL,
    "list_price" numeric,
    "content_body_id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "sale_price" numeric,
    "sold_at" timestamptz,
    "metadata" jsonb,
    "duration" numeric,
    "content_type" text,
    "is_notify_update" bool NOT NULL DEFAULT false,
    "notified_at" timestamptz,
    "display_mode" text NOT NULL,
    "pinned_status" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_content"."duration" IS 'sec';
COMMENT ON COLUMN "public"."program_content"."display_mode" IS 'conceal, trial, loginToTrail, payToWatch';

-- Table Definition
CREATE TABLE "public"."coupon_code" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "coupon_plan_id" uuid NOT NULL,
    "code" text NOT NULL,
    "count" int4 NOT NULL,
    "app_id" text NOT NULL CHECK (remaining >= 0),
    "remaining" int4 NOT NULL CHECK (remaining >= 0),
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."order_discount" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "order_id" text NOT NULL,
    "name" text NOT NULL,
    "description" text,
    "price" numeric NOT NULL,
    "type" text NOT NULL,
    "target" text NOT NULL,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."order_discount"."type" IS 'Coupon / Voucher / Card / DownPrice';

-- Table Definition
CREATE TABLE "public"."payment_log" (
    "order_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "no" text NOT NULL,
    "status" text,
    "price" numeric,
    "gateway" text,
    "options" jsonb DEFAULT jsonb_build_object(),
    "payment_due_at" timestamptz,
    "updated_at" timestamptz,
    "paid_at" timestamptz,
    "method" text,
    "custom_no" text,
    "invoice_issued_at" timestamptz,
    "invoice_options" jsonb NOT NULL DEFAULT jsonb_build_object(),
    "invoice_gateway_id" uuid,
    "source_payment_log_id" text,
    PRIMARY KEY ("no")
);

-- Column Comment
COMMENT ON COLUMN "public"."payment_log"."created_at" IS 'merchant order number ';
COMMENT ON COLUMN "public"."payment_log"."gateway" IS 'spgateway, tappay, ezfund,paypal';
COMMENT ON COLUMN "public"."payment_log"."method" IS 'arise from order_log payment_model';
COMMENT ON COLUMN "public"."payment_log"."invoice_options" IS 'name | email | phone | address | postCode | buyerPhone | uniformTitle | uniformNumber | status | invoiceNumber | invoiceTransNo';

-- Table Definition
CREATE TABLE "public"."member_oauth" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "provider" text NOT NULL CHECK (provider = ANY (ARRAY['facebook'::text, 'google'::text, 'line'::text, 'line-notify'::text, 'parenting'::text, 'commonhealth'::text, 'cw'::text, 'nschool'::text])),
    "provider_user_id" text NOT NULL,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_package" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "cover_url" text,
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "app_id" text NOT NULL,
    "creator_id" text,
    "meta_tag" jsonb,
    "is_private" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_package_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_package_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_role" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_role"."name" IS 'instructor / assistant ';

-- Sequence and defined type
CREATE SEQUENCE IF NOT EXISTS program_package_category_position_seq;

-- Table Definition
CREATE TABLE "public"."program_package_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_package_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT nextval('program_package_category_position_seq'::regclass),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "type" text NOT NULL,
    "title" text NOT NULL,
    "abstract" text,
    "description" text,
    "target_amount" numeric,
    "introduction" text,
    "updates" jsonb,
    "comments" jsonb,
    "contents" jsonb,
    "cover_type" text NOT NULL DEFAULT 'image'::text,
    "cover_url" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "expired_at" timestamptz,
    "template" text,
    "app_id" text NOT NULL,
    "is_participants_visible" bool NOT NULL DEFAULT false,
    "is_countdown_timer_visible" bool NOT NULL DEFAULT false,
    "preview_url" text,
    "position" int4 NOT NULL DEFAULT '-1'::integer,
    "creator_id" text,
    "target_unit" text NOT NULL DEFAULT 'funds'::text,
    "introduction_desktop" text,
    "views" numeric NOT NULL DEFAULT '0'::numeric,
    "meta_tag" jsonb,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."project"."type" IS 'funding / pre-order / on-sale / modular / portfolio';
COMMENT ON COLUMN "public"."project"."cover_type" IS 'image / video';
COMMENT ON COLUMN "public"."project"."target_unit" IS 'funds / participants';

-- Table Definition
CREATE TABLE "public"."post" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "cover_url" text,
    "video_url" text,
    "published_at" timestamptz,
    "abstract" text,
    "description" text,
    "views" int4 NOT NULL DEFAULT 0,
    "position" int4 NOT NULL DEFAULT '-1'::integer,
    "is_deleted" bool NOT NULL DEFAULT false,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "app_id" text NOT NULL,
    "code_name" text,
    "source" text,
    "meta_tag" jsonb,
    "pinned_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_id" uuid NOT NULL,
    "cover_url" text,
    "title" text NOT NULL,
    "description" text,
    "list_price" numeric,
    "sale_price" numeric,
    "sold_at" timestamptz,
    "discount_down_price" numeric NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "is_subscription" bool NOT NULL DEFAULT false,
    "period_amount" numeric,
    "period_type" text,
    "position" int4,
    "deliverables" text,
    "is_participants_visible" bool NOT NULL DEFAULT false,
    "is_physical" bool NOT NULL DEFAULT false,
    "is_limited" bool NOT NULL DEFAULT false,
    "published_at" timestamptz,
    "auto_renewed" bool NOT NULL DEFAULT false,
    "options" jsonb,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."project_plan"."period_type" IS 'Y / M / W / D';

-- Table Definition
CREATE TABLE "public"."voucher_code" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "voucher_plan_id" uuid NOT NULL,
    "code" text NOT NULL,
    "count" int4 NOT NULL,
    "remaining" int4 NOT NULL CHECK (remaining >= 0),
    "deleted_at" timestamptz CHECK (remaining >= 0),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."voucher" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "voucher_code_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamp,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_plan_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_plan_id" uuid NOT NULL,
    "product_id" text NOT NULL,
    "options" jsonb NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."voucher_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "description" text,
    "app_id" text NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "product_quantity_limit" int4 NOT NULL DEFAULT 1,
    "is_transferable" bool NOT NULL DEFAULT false,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "sale_price" numeric,
    "sale_amount" int4,
    "editor_id" text,
    "pin_code" text,
    "bonus_coins" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."activity_attendance" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "order_product_id" uuid NOT NULL,
    "activity_session_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_achievement" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "countable" bool NOT NULL DEFAULT false,
    "is_public" bool NOT NULL DEFAULT false,
    "position" numeric NOT NULL DEFAULT 0,
    "template_id" uuid,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."achievement_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "picture_url" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_admin" (
    "host" text NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "position" int4,
    "api_host" text,
    PRIMARY KEY ("host")
);

-- Table Definition
CREATE TABLE "public"."app_host" (
    "host" text NOT NULL,
    "app_id" text NOT NULL,
    "priority" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("host")
);

-- Table Definition
CREATE TABLE "public"."app_default_permission" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "permission_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_channel" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "name" text NOT NULL,
    "code" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."app_channel"."code" IS '通路代號';

-- Table Definition
CREATE TABLE "public"."app_email_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "catalog" text NOT NULL CHECK (catalog = ANY (ARRAY['general-template'::text, 'reset-password'::text, 'deliver-physical-product'::text, 'charge-subscribed-order_product-failed'::text, 'cancel-appointment'::text, 'product-delivered'::text, 'product-expiring'::text, 'activity-ticket-delivered'::text, 'project-portfolio-participant'::text, 'e-book-product-delivered'::text, 'contract-link'::text, 'temporary-password'::text, 'payment-link'::text, 'order-zh-tw'::text, 'order-en'::text, 'order-jp'::text, 'login-device-alert'::text, 'bind-device-limit'::text])),
    "email_template_id" uuid NOT NULL,
    "subject" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."attachment" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "data" jsonb,
    "type" text,
    "target" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "options" jsonb,
    "app_id" text NOT NULL,
    "is_deleted" bool NOT NULL DEFAULT false,
    "content_type" text,
    "name" text,
    "size" numeric NOT NULL DEFAULT '-1'::integer,
    "author_id" text,
    "thumbnail_url" text,
    "filename" text,
    "duration" numeric,
    "status" text NOT NULL DEFAULT 'READY'::text,
    "family" text,
    "file_id" uuid,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."attachment"."type" IS 'OrderProduct / MerchandiseSpec / Material/Practice/ProgramContent';
COMMENT ON COLUMN "public"."attachment"."target" IS 'id';
COMMENT ON COLUMN "public"."attachment"."content_type" IS 'MIME format';

-- Table Definition
CREATE TABLE "public"."app" (
    "id" text NOT NULL,
    "name" text,
    "title" text,
    "description" text,
    "point_exchange_rate" numeric DEFAULT 1,
    "point_discount_ratio" numeric DEFAULT 0.8,
    "point_validity_period" numeric DEFAULT 7776000,
    "vimeo_project_id" text,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "symbol" text NOT NULL CHECK ((length(symbol) >= 2) AND (length(symbol) <= 3) AND (upper(symbol) = symbol)),
    "app_plan_id" text NOT NULL DEFAULT 'lite'::text,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "org_id" text,
    "options" jsonb DEFAULT jsonb_build_object(),
    "member_count" int4 DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_page" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "path" text,
    "app_id" text NOT NULL,
    "options" jsonb,
    "title" text,
    "craft_data" jsonb,
    "editor_id" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "is_deleted" bool NOT NULL DEFAULT false,
    "meta_tag" jsonb,
    "language" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_page_section" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "type" text NOT NULL,
    "options" jsonb,
    "position" numeric,
    "app_page_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_invoice_gateway" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "gateway_id" uuid NOT NULL,
    "options" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_page_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "root_node_id" text NOT NULL,
    "data" jsonb NOT NULL,
    "author_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "name" text NOT NULL DEFAULT now(),
    "cover_url" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_nav" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "block" text NOT NULL,
    "position" int4 NOT NULL,
    "label" text NOT NULL,
    "icon" text,
    "href" text NOT NULL,
    "external" bool NOT NULL DEFAULT false,
    "locale" text NOT NULL DEFAULT 'zh-tw'::text,
    "tag" text,
    "parent_id" uuid,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_plan" (
    "id" text NOT NULL,
    "name" text NOT NULL,
    "description" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "video_duration" numeric NOT NULL DEFAULT '-1'::numeric,
    "watched_seconds" numeric NOT NULL DEFAULT '-1'::numeric,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "playback_rate" numeric NOT NULL,
    "started_at" numeric NOT NULL,
    "ended_at" numeric NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_payment_gateway_method" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_gateway_id" uuid NOT NULL,
    "method_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "status" text NOT NULL DEFAULT 'disabled'::text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_plan_module" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_plan_id" text NOT NULL,
    "module_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_payment_gateway" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "gateway_id" uuid NOT NULL,
    "options" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_language" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "language" text NOT NULL,
    "data" jsonb NOT NULL DEFAULT jsonb_build_object(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_extended_module" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "module_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."appointment_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "description" text,
    "duration" numeric NOT NULL,
    "price" numeric NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "creator_id" text,
    "published_at" timestamptz,
    "phone" text,
    "support_locales" jsonb,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    "is_private" bool NOT NULL DEFAULT false,
    "reservation_amount" numeric NOT NULL DEFAULT 0,
    "reservation_type" text,
    "capacity" int4 NOT NULL DEFAULT 1,
    "meet_generation_method" text NOT NULL DEFAULT 'auto'::text,
    "default_meet_gateway" text NOT NULL DEFAULT 'jitsi'::text,
    "reschedule_amount" int4 NOT NULL DEFAULT '-1'::integer,
    "reschedule_type" text,
    "options" jsonb,
    "app_id" text,
    "meeting_link_url" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."appointment_plan"."duration" IS 'minutes';
COMMENT ON COLUMN "public"."appointment_plan"."reservation_type" IS 'hour / day';
COMMENT ON COLUMN "public"."appointment_plan"."capacity" IS '-1 represents no limit';
COMMENT ON COLUMN "public"."appointment_plan"."default_meet_gateway" IS 'jitsi, zoom';
COMMENT ON COLUMN "public"."appointment_plan"."reschedule_amount" IS '-1 represents no limit';
COMMENT ON COLUMN "public"."appointment_plan"."reschedule_type" IS 'hour / day';

-- Table Definition
CREATE TABLE "public"."appointment_schedule" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "appointment_plan_id" uuid NOT NULL,
    "started_at" timestamptz NOT NULL,
    "interval_type" text,
    "interval_amount" int4,
    "excludes" jsonb NOT NULL DEFAULT jsonb_build_array(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."appointment_schedule"."interval_type" IS 'Y / M / W / D';
COMMENT ON COLUMN "public"."appointment_schedule"."excludes" IS 'ISO8601[], ex: ["2019-01-01T12:34:56+0800"]';

-- Table Definition
CREATE TABLE "public"."search_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    "app_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_id" uuid,
    "title" text NOT NULL,
    "sold_at" timestamptz,
    "published_at" timestamptz,
    "abstract" text,
    "cover_url" text,
    "content_type" text,
    "creator_id" text NOT NULL,
    "list_price" numeric NOT NULL DEFAULT 0,
    "sale_price" numeric,
    "updated_at" timestamptz,
    "duration" numeric NOT NULL DEFAULT 0,
    "support_locales" jsonb,
    "filename" text,
    "duration_second" numeric NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "is_individually_sale" bool NOT NULL DEFAULT true,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."podcast_program"."podcast_id" IS 'we will use this in the future!!!';

-- Table Definition
CREATE TABLE "public"."podcast_program_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_program_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."merchandise_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "merchandise_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."post_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "post_id" uuid NOT NULL,
    "tag_name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_webhook" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "event" text NOT NULL,
    "url" text NOT NULL,
    "enabled" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_usage" (
    "app_id" text NOT NULL,
    "date_hour" text NOT NULL,
    "video_duration" numeric NOT NULL DEFAULT '-1'::numeric,
    "watched_seconds" numeric NOT NULL DEFAULT 0,
    PRIMARY KEY ("app_id","date_hour")
);

-- Table Definition
CREATE TABLE "public"."merchandise" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "list_price" numeric NOT NULL DEFAULT 0,
    "abstract" text,
    "description" text,
    "link" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "position" int4 NOT NULL DEFAULT '-1'::integer,
    "is_deleted" bool NOT NULL DEFAULT false,
    "app_id" text NOT NULL,
    "meta" text,
    "member_id" text NOT NULL,
    "member_shop_id" uuid,
    "sale_price" numeric,
    "sold_at" timestamptz,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "is_physical" bool NOT NULL DEFAULT true,
    "is_limited" bool NOT NULL DEFAULT true,
    "is_customized" bool NOT NULL DEFAULT false,
    "is_countdown_timer_visible" bool NOT NULL DEFAULT false,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_tag" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "tag_name" text NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."app_secret" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "key" text NOT NULL,
    "value" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."certificate_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "template" text NOT NULL,
    "background_image" text NOT NULL,
    "author_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    "title" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."certificate" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "description" text,
    "certificate_template_id" uuid,
    "qualification" text,
    "period_type" text,
    "period_amount" numeric,
    "author_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "deleted_at" timestamptz,
    "code" text,
    "app_id" text NOT NULL,
    "meta_tag" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."auth_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "action" text NOT NULL,
    "target" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "metadata" jsonb NOT NULL DEFAULT jsonb_build_object(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."attend" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "started_at" timestamptz NOT NULL DEFAULT now(),
    "ended_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."card_discount" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "card_id" uuid NOT NULL,
    "product_id" text NOT NULL,
    "amount" numeric NOT NULL,
    "type" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."card_discount"."type" IS 'cash / percentage';

-- Table Definition
CREATE TABLE "public"."cart_item" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "fingerprint" text NOT NULL,
    "class" text NOT NULL,
    "target" jsonb NOT NULL,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."card_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "card_id" uuid NOT NULL,
    "product_type" text NOT NULL,
    "target" uuid NOT NULL,
    "is_deleted" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."card_product"."product_type" IS 'ProgramPlan';

-- Table Definition
CREATE TABLE "public"."cart_product" (
    "member_id" text NOT NULL,
    "product_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."bundle" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "salePrice" numeric NOT NULL,
    "listPrice" numeric NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "sold_at" timestamptz,
    "type" int4 NOT NULL DEFAULT 1,
    "period_type" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "description" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."bundle"."type" IS '1 - perpetual / 2 - subscribe from now / 3 - subscribe all';

-- Table Definition
CREATE TABLE "public"."card" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "title" text NOT NULL,
    "description" text,
    "template" text,
    "creator_id" text,
    "sku" text,
    "fixed_start_date" timestamptz,
    "relative_period_type" bpchar,
    "relative_period_amount" int4,
    "expiry_type" bpchar DEFAULT 'fixed'::bpchar CHECK (expiry_type = ANY (ARRAY['fixed'::bpchar, 'relative'::bpchar])),
    "fixed_end_date" timestamptz,
    "deleted_at" timestamptz,
    "created_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."card"."expiry_type" IS 'Type of expiry date: fixed or relative';

-- Table Definition
CREATE TABLE "public"."coin_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "old" jsonb,
    "new" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text,
    "type" text,
    "target" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."audit_log"."type" IS 'MemberManager';

-- Table Definition
CREATE TABLE "public"."bundle_item" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "bundle_id" uuid NOT NULL,
    "class" text NOT NULL,
    "target" jsonb NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."estimator" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "list_price" numeric NOT NULL,
    "sale_price" numeric,
    "sold_at" timestamptz,
    "published_at" timestamptz,
    "source_url" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."coupon_plan_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "coupon_plan_id" uuid NOT NULL,
    "product_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."comment_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "comment_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."comment_reply" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "comment_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "content" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."comment_reply_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "comment_reply_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."comment" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "thread_id" text NOT NULL,
    "member_id" text NOT NULL,
    "content" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."creator_display" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "block_id" text NOT NULL DEFAULT 'default'::text,
    "member_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT '-1'::integer,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."coin_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "member_id" text NOT NULL,
    "title" text NOT NULL,
    "description" text NOT NULL,
    "note" text,
    "amount" numeric NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "options" jsonb,
    "claimed_at" timestamptz DEFAULT now(),
    "claim_started_at" timestamptz,
    "claim_ended_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."email_template" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "description" text NOT NULL,
    "content" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."creator_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "creator_id" text NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT '-1'::integer,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."contract" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "description" text NOT NULL,
    "deliverables" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "template" text NOT NULL DEFAULT '<div></div>'::text,
    "revocation" text,
    "published_at" timestamptz,
    "options" jsonb,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."exam" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "abstract" text,
    "point" numeric NOT NULL,
    "passing_score" numeric NOT NULL,
    "applicable_plan_id" uuid,
    "examinable_unit" text,
    "examinable_amount" numeric,
    "examinable_started_at" timestamptz,
    "examinable_ended_at" timestamptz,
    "time_limit_unit" text,
    "time_limit_amount" numeric,
    "is_available_to_retry" bool NOT NULL DEFAULT false,
    "is_available_to_go_back" bool NOT NULL DEFAULT false,
    "is_available_announce_score" bool NOT NULL DEFAULT true,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."exam"."examinable_unit" IS 'd, h, m';

-- Table Definition
CREATE TABLE "public"."currency" (
    "id" text NOT NULL,
    "label" text NOT NULL,
    "unit" text NOT NULL,
    "name" text NOT NULL,
    "minor_units" int4 DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."invoice_gateway" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."exam_question_group" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "exam_id" uuid NOT NULL,
    "question_group_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."exercise" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "answer" jsonb,
    "exam_id" uuid,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."file" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "excerpt" text NOT NULL,
    "uri" text NOT NULL,
    "size" numeric NOT NULL,
    "status" text NOT NULL CHECK (status = ANY (ARRAY['SUCCESS'::text, 'FAILED'::text, 'DELETED'::text, 'QUEUED'::text, 'PROCESSING'::text])),
    "checksum" text NOT NULL,
    "mime_type" text NOT NULL,
    "metadata" jsonb NOT NULL DEFAULT jsonb_build_object(),
    "thumbnail" text,
    "acl" text NOT NULL DEFAULT 'OWNED'::text CHECK (acl = ANY (ARRAY['ANONYMOUS'::text, 'AUTHENTICATED'::text, 'AUTHORIZED'::text, 'OWNED'::text])),
    "viewed_count" int4 NOT NULL DEFAULT 0,
    "viewed_at" timestamptz,
    "starred_at" timestamptz,
    "created_by" text NOT NULL,
    "updated_by" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "purge_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."identity" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "type" text NOT NULL,
    "name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."gift_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "title" text NOT NULL,
    "editor_id" text NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."gift_plan_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "gift_plan_id" uuid NOT NULL,
    "product_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."invoice" (
    "order_id" text NOT NULL,
    "no" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "price" numeric,
    "options" jsonb,
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "executor_id" uuid,
    "revoked_at" timestamptz,
    PRIMARY KEY ("no")
);

-- Table Definition
CREATE TABLE "public"."issue_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "issue_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."issue" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "thread_id" text NOT NULL,
    "member_id" text NOT NULL,
    "title" text NOT NULL,
    "description" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "solved_at" timestamptz,
    "is_public" bool NOT NULL DEFAULT false,
    "deleted_at" timestamptz,
    "summary" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."issue_reply_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "issue_reply_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."exam_member_time_limit" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "exam_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "expired_at" timestamptz NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "editor_id" uuid,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."issue_reply" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "issue_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "content" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coupon" (
    "startedat" timestamptz,
    "endedat" timestamptz,
    "amount" int4 NOT NULL,
    "count" int4 NOT NULL,
    "constraint" int4,
    "description" text,
    "id" text NOT NULL,
    "title" text NOT NULL,
    "type" int4,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coupon_usage" (
    "id" uuid NOT NULL,
    "userid" text NOT NULL,
    "couponid" text NOT NULL,
    "addedat" timestamptz,
    "orderid" uuid,
    "unique" text NOT NULL,
    PRIMARY KEY ("unique")
);

-- Table Definition
CREATE TABLE "public"."iszn_coursereply" (
    "id" uuid NOT NULL,
    "coursediscussionid" uuid NOT NULL,
    "userid" text NOT NULL,
    "content" text NOT NULL,
    "createdat" timestamptz NOT NULL,
    "updatedat" timestamptz NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coursecontent" (
    "id" uuid NOT NULL,
    "title" text NOT NULL,
    "istrial" bool NOT NULL,
    "createdat" timestamptz NOT NULL,
    "updatedat" timestamptz NOT NULL,
    "order" int4 NOT NULL,
    "unitid" uuid NOT NULL,
    "courseresourceid" uuid,
    "duration" numeric,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coursediscussion" (
    "id" uuid NOT NULL,
    "coursecontentid" uuid NOT NULL,
    "userid" text NOT NULL,
    "content" text NOT NULL,
    "createdat" timestamptz NOT NULL,
    "updatedat" timestamptz NOT NULL,
    "solvedat" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_order" (
    "id" uuid NOT NULL,
    "status" text NOT NULL,
    "userid" text NOT NULL,
    "createdat" timestamptz NOT NULL,
    "updatedat" timestamptz NOT NULL,
    "paymenttype" text,
    "merchantorderno" text,
    "invoiceid" uuid,
    "message" text,
    "totalamount" int8,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coursediscussionreaction" (
    "id" uuid NOT NULL,
    "userid" text NOT NULL,
    "coursediscussionid" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_coursereplyreaction" (
    "id" uuid NOT NULL,
    "userid" text NOT NULL,
    "coursereplyid" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_invoice" (
    "buyername" text NOT NULL,
    "buyerubn" text NOT NULL,
    "buyeraddress" text NOT NULL,
    "buyeremail" text NOT NULL,
    "category" text NOT NULL,
    "carriertype" text NOT NULL,
    "carriernum" text NOT NULL,
    "lovecode" text NOT NULL,
    "id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_user" (
    "id" text NOT NULL,
    "name" text,
    "email" text NOT NULL,
    "picture" text,
    "profile" text,
    "email_verified" bool,
    "loginedat" timestamptz,
    "createdat" timestamptz,
    "address" text,
    "age" numeric,
    "status" text,
    "updatedat" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_courseunit" (
    "id" uuid NOT NULL,
    "title" text NOT NULL,
    "courseid" uuid NOT NULL,
    "order" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."iszn_order_item" (
    "id" uuid NOT NULL,
    "orderid" uuid NOT NULL,
    "courseid" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_note" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text,
    "author_id" text NOT NULL,
    "type" text,
    "status" text,
    "duration" int4 NOT NULL DEFAULT 0,
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "metadata" jsonb,
    "note" text,
    "rejected_at" timestamptz,
    "deleted_at" timestamptz,
    "deleted_from" text,
    "transcript" text,
    "member_task_id" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member_note"."type" IS 'NULL | inbound | outbound | demo';
COMMENT ON COLUMN "public"."member_note"."status" IS 'NULL | answered | missed';

-- Table Definition
CREATE TABLE "public"."lead_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "executor" text NOT NULL,
    "target" text NOT NULL,
    "type" text NOT NULL,
    "old" text,
    "new" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_contract" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "contract_id" uuid NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "values" jsonb,
    "agreed_at" timestamptz,
    "agreed_ip" text,
    "agreed_options" jsonb,
    "revoked_at" timestamptz,
    "revocation_values" jsonb,
    "options" jsonb,
    "author_id" text,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "dealer" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_card" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "card_info" jsonb NOT NULL,
    "card_secret" jsonb NOT NULL,
    "card_identifier" text NOT NULL,
    "card_holder" jsonb,
    "priority" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."media" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "resource_url" text NOT NULL,
    "name" text NOT NULL,
    "type" text NOT NULL,
    "size" int4 NOT NULL,
    "metadata" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."meet_member" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "meet_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."locale" (
    "key" text NOT NULL,
    "zh" text NOT NULL,
    "zh_cn" text NOT NULL,
    "en" text NOT NULL,
    "vi" text NOT NULL,
    "zh_acsi" text NOT NULL,
    PRIMARY KEY ("key")
);

-- Table Definition
CREATE TABLE "public"."member_task" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "priority" text NOT NULL DEFAULT 'high'::text,
    "status" text NOT NULL DEFAULT 'pending'::text,
    "due_at" timestamptz,
    "description" text,
    "member_id" text NOT NULL,
    "executor_id" text,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "category_id" text,
    "author_id" text,
    "has_meeting" bool NOT NULL DEFAULT false,
    "meet_id" uuid,
    "meeting_hours" numeric NOT NULL DEFAULT '0'::numeric,
    "meeting_gateway" text,
    "deleted_at" timestamp,
    "is_private" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member_task"."priority" IS 'high / medium / low';
COMMENT ON COLUMN "public"."member_task"."status" IS 'pending / in-progress / done';

-- Table Definition
CREATE TABLE "public"."material_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "target" uuid NOT NULL,
    "action" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."meet" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "started_at" timestamptz NOT NULL,
    "ended_at" timestamptz NOT NULL,
    "nbf_at" timestamptz,
    "exp_at" timestamptz,
    "auto_recording" bool NOT NULL,
    "options" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "target" uuid NOT NULL,
    "type" text NOT NULL,
    "app_id" text NOT NULL,
    "host_member_id" text NOT NULL,
    "deleted_at" timestamptz,
    "gateway" text NOT NULL,
    "service_id" uuid,
    "recording_url" text,
    "recording_type" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."meet"."target" IS 'appointment_plan_id, member_task_id';
COMMENT ON COLUMN "public"."meet"."gateway" IS 'jitsi, zoom';

-- Table Definition
CREATE TABLE "public"."member_achievement" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "achievement_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "action" text NOT NULL CHECK (action = ANY (ARRAY['upload'::text, 'download'::text, 'delete'::text])),
    "target" text NOT NULL,
    "created_at" timestamp NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member_audit_log"."action" IS 'upload | download | delete';

-- Table Definition
CREATE TABLE "public"."order_executor" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "order_id" text NOT NULL,
    "member_id" text NOT NULL,
    "ratio" numeric NOT NULL DEFAULT 1,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_device" (
    "member_id" text NOT NULL,
    "type" text,
    "options" jsonb DEFAULT jsonb_build_object(),
    "fingerprint_id" text NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "logined_at" timestamptz DEFAULT now(),
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "ip_address" text,
    "os_name" text,
    "browser" text,
    "is_login" bool NOT NULL DEFAULT false,
    "last_login_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_certificate" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "number" text NOT NULL,
    "certificate_id" uuid NOT NULL,
    "values" jsonb NOT NULL,
    "delivered_at" timestamptz NOT NULL,
    "expired_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_permission_group" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "permission_group_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_permission_extra" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "permission_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."role_permission" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "role_id" text NOT NULL,
    "permission_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_shop" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "title" text NOT NULL,
    "shipping_methods" jsonb,
    "published_at" timestamptz,
    "member_id" text NOT NULL,
    "cover_url" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_property" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "property_id" uuid NOT NULL,
    "value" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_social" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "type" text NOT NULL,
    "channel_id" text NOT NULL,
    "channel_url" text,
    "name" text NOT NULL,
    "description" text,
    "profile_url" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member_social"."type" IS 'youtube';

-- Table Definition
CREATE TABLE "public"."permission_group" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "app_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_property_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "property_id" uuid NOT NULL,
    "old" text,
    "new" text,
    "created_at" timestamp NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_phone" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "phone" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "is_primary" bool NOT NULL DEFAULT false,
    "is_valid" bool NOT NULL DEFAULT true,
    "manager_id" text,
    "last_manager_assigned_at" timestamptz,
    "followed_at" timestamptz,
    "closed_at" timestamptz,
    "completed_at" timestamptz,
    "recycled_at" timestamptz,
    "excluded_at" timestamptz,
    "country_code" text,
    "international_phone" text,
    "extension_number" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."member_phone"."extension_number" IS '分機號碼';

-- Table Definition
CREATE TABLE "public"."permission_group_permission" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "permission_group_id" uuid NOT NULL,
    "permission_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_speciality" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "tag_name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."merchandise_file" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "merchandise_id" uuid NOT NULL,
    "data" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."notification" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "read_at" timestamptz,
    "reference_url" text,
    "type" text,
    "extra" text,
    "target_member_id" text NOT NULL,
    "source_member_id" text NOT NULL,
    "description" text NOT NULL,
    "avatar" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."merchandise_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "merchandise_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."merchandise_img" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "merchandise_id" uuid NOT NULL,
    "url" text NOT NULL,
    "type" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."merchandise_img"."type" IS 'cover | common';

-- Table Definition
CREATE TABLE "public"."merchandise_spec_file" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "data" jsonb,
    "merchandise_spec_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."member_tracking_log" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "source" text,
    "medium" text,
    "landing" text,
    "referrer" text,
    "campaign" text,
    "content" text,
    "brand" text,
    "adgroup" text,
    "adname" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "source_platform" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."order_contact" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "order_id" text NOT NULL,
    "member_id" text NOT NULL,
    "message" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "read_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Sequence and defined type
CREATE SEQUENCE IF NOT EXISTS migrations_id_seq;

-- Table Definition
CREATE TABLE "public"."migrations" (
    "id" int4 NOT NULL DEFAULT nextval('migrations_id_seq'::regclass),
    "timestamp" int8 NOT NULL,
    "name" varchar NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."product_inventory" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "product_id" text NOT NULL,
    "specification" text,
    "status" text,
    "quantity" int4 NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "comment" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."product_inventory"."product_id" IS '{type}_{target}, ex: Program_123-456, ProgramPlan_123-456';
COMMENT ON COLUMN "public"."product_inventory"."status" IS 'arrange';

-- Table Definition
CREATE TABLE "public"."module" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "abstract" text,
    "category_name" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."merchandise_spec" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL DEFAULT 'Untitled'::text,
    "list_price" numeric NOT NULL DEFAULT 0,
    "sale_price" numeric,
    "quota" int4 NOT NULL DEFAULT '-1'::integer,
    "merchandise_id" uuid NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "is_deleted" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."org" (
    "id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."payment_gateway" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."order_product_file" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "data" jsonb,
    "order_product_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."package" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "elements" jsonb NOT NULL,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."package_item" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid,
    "activity_id" uuid,
    "merchandise_id" uuid,
    "package_item_group_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."package_section" (
    "id" uuid NOT NULL,
    "title" text NOT NULL,
    "subtitle" text NOT NULL,
    "description" text NOT NULL,
    "block" bool NOT NULL,
    "position" int4 NOT NULL,
    "package_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."payment_method" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "display_name" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."permission" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "group" text NOT NULL,
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."sharing_code" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "path" text NOT NULL,
    "code" text NOT NULL,
    "note" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."permission_audit_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "member_id" text NOT NULL,
    "target" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "old" jsonb NOT NULL DEFAULT '{}'::jsonb,
    "new" jsonb NOT NULL DEFAULT '{}'::jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_id" uuid,
    "is_subscription" bool NOT NULL,
    "title" text NOT NULL,
    "list_price" numeric NOT NULL,
    "sale_price" numeric,
    "sold_at" timestamptz,
    "published_at" timestamptz,
    "period_amount" numeric NOT NULL,
    "period_type" text NOT NULL,
    "position" int4,
    "creator_id" text NOT NULL,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."podcast_plan"."podcast_id" IS 'we will use this in the future!!!';

-- Table Definition
CREATE TABLE "public"."package_item_group" (
    "id" uuid NOT NULL,
    "title" text NOT NULL,
    "subtitle" text NOT NULL,
    "type" text NOT NULL,
    "package_section_id" uuid NOT NULL,
    "with_filter" bool NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program_audio" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_program_id" uuid NOT NULL,
    "data" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."playlist" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "title" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    "member_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program_body" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_program_id" uuid NOT NULL,
    "description" text,
    "position" int4 NOT NULL DEFAULT 0,
    "data" jsonb,
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program_progress" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "podcast_program_id" uuid NOT NULL,
    "progress" numeric NOT NULL DEFAULT 0,
    "last_progress" numeric NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "podcast_album_id" uuid,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."playlist_podcast_program" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "playlist_id" uuid NOT NULL,
    "podcast_program_id" uuid NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_album_podcast_program" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_album_id" uuid NOT NULL,
    "podcast_program_id" uuid NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "instructor_id" text NOT NULL,
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."post_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "post_id" uuid NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    "category_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "category_id" text NOT NULL,
    "podcast_program_id" uuid NOT NULL,
    "position" int4 NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."point_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "description" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "point" numeric NOT NULL,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "note" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_album_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_album_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_program_role" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "podcast_program_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "name" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."podcast_program_role"."name" IS 'instructor';

-- Table Definition
CREATE TABLE "public"."post_merchandise" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "post_id" uuid NOT NULL,
    "merchandise_id" uuid NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."post_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "member_id" text NOT NULL,
    "post_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."podcast_album" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "author_id" text NOT NULL,
    "cover_url" text,
    "description" text,
    "is_public" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    "is_deleted" bool NOT NULL DEFAULT false,
    "published_at" timestamptz,
    "abstract" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_announcement" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "description" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "published_at" timestamptz,
    "program_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."product_channel" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "product_id" text NOT NULL,
    "channel_id" uuid NOT NULL,
    "app_id" text NOT NULL,
    "channel_sku" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."product_gift_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "product_id" text NOT NULL,
    "gift_plan_id" uuid,
    "started_at" timestamptz,
    "ended_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."practice_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "member_id" text NOT NULL,
    "practice_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_approval" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "program_id" uuid NOT NULL,
    "status" text NOT NULL DEFAULT 'pending'::text,
    "description" text,
    "feedback" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_approval"."status" IS 'pending / canceled / rejected / approved';

-- Table Definition
CREATE TABLE "public"."program_tempo_delivery" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "program_package_program_id" uuid NOT NULL,
    "delivered_at" timestamptz NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_audio" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_content_id" uuid NOT NULL,
    "data" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_body" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "type" text,
    "description" text,
    "data" jsonb,
    "target" uuid,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."post_role" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "post_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "name" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."post_role"."name" IS 'creator | author';

-- Table Definition
CREATE TABLE "public"."program_content_plan" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_plan_id" uuid NOT NULL,
    "program_content_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."practice" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "title" text NOT NULL,
    "description" text,
    "cover_url" text,
    "reviewed_at" timestamptz,
    "is_deleted" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_video" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_content_id" uuid NOT NULL,
    "attachment_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_material" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "data" jsonb,
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "program_content_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_ebook_highlight" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "epub_cfi" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "highlight_content" text,
    "chapter" text NOT NULL,
    "color" text NOT NULL,
    "annotation" text,
    "percentage" numeric,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_related_item" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_id" uuid NOT NULL,
    "class" text NOT NULL,
    "target" jsonb NOT NULL,
    "weight" numeric NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_ebook_toc" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_content_id" uuid NOT NULL,
    "label" text NOT NULL,
    "href" text NOT NULL,
    "parent" text,
    "position" numeric NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."review" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "path" text NOT NULL,
    "member_id" text NOT NULL,
    "score" numeric NOT NULL,
    "title" text NOT NULL,
    "content" text,
    "private_content" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    "is_hidden" bool DEFAULT false,
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."review"."path" IS '/programs/:programId';

-- Table Definition
CREATE TABLE "public"."program_content_ebook_bookmark" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "epub_cfi" text NOT NULL,
    "program_content_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "highlight_content" text NOT NULL,
    "chapter" text,
    "href" text,
    "percentage" numeric,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_ebook" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "data" jsonb NOT NULL,
    "program_content_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "trial_percentage" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_content_ebook_toc_progress" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "program_content_ebook_toc_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "latest_progress" numeric NOT NULL DEFAULT '0'::numeric,
    "finished_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."property" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "type" text NOT NULL,
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "position" int4 NOT NULL DEFAULT 0,
    "placeholder" text,
    "is_editable" bool NOT NULL DEFAULT false,
    "is_business" bool NOT NULL DEFAULT false,
    "is_required" bool NOT NULL DEFAULT false,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "project_id" uuid NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."program_timetable" (
    "member_id" text NOT NULL,
    "program_id" uuid NOT NULL,
    "time" timestamptz NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "status" text NOT NULL DEFAULT 'undelivered'::text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."program_timetable"."status" IS 'undelivered | delivered | fail';

-- Table Definition
CREATE TABLE "public"."question_option" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "question_id" uuid NOT NULL,
    "value" text NOT NULL,
    "is_answer" bool,
    "position" int4 NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."question_group" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "question_library_id" uuid NOT NULL,
    "title" text NOT NULL,
    "modifier_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."report" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "title" text NOT NULL,
    "options" jsonb,
    "app_id" text NOT NULL,
    "type" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."question_library" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "title" text NOT NULL,
    "abstract" text,
    "modifier_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_section" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_id" uuid NOT NULL,
    "type" text NOT NULL,
    "options" jsonb,
    "position" int4,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."project_section"."options" IS 'messenger: https://github.com/Yoctol/react-messenger-customer-chat#props';

-- Table Definition
CREATE TABLE "public"."question" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "question_group_id" uuid NOT NULL,
    "type" text NOT NULL DEFAULT 'single'::text,
    "subject" text NOT NULL,
    "layout" text NOT NULL,
    "font" text NOT NULL,
    "position" int4 NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    "explanation" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."report_permission_group" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "report_id" uuid NOT NULL,
    "permission_group_id" uuid NOT NULL,
    "editor_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."project_role" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "project_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "identity_id" uuid NOT NULL,
    "rejected_reason" text,
    "rejected_at" timestamptz,
    "has_sended_marked_notification" bool NOT NULL DEFAULT false,
    "agreed_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "marked_notification_status" text NOT NULL DEFAULT 'unsend'::text CHECK ((marked_notification_status = 'unsend'::text) OR (marked_notification_status = 'readyToSend'::text) OR (marked_notification_status = 'sended'::text)),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."project_role"."marked_notification_status" IS 'unsend, readyToSend, sended';

-- Table Definition
CREATE TABLE "public"."service" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "gateway" text NOT NULL CHECK (gateway = ANY (ARRAY['zoom'::text, 'webex'::text, 'google-meet'::text])),
    "catalog" text NOT NULL CHECK (catalog = 'meeting'::text),
    "options" jsonb NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."setting" (
    "key" text NOT NULL,
    "type" text NOT NULL DEFAULT 'string'::text CHECK (type = ANY (ARRAY['string'::text, 'number'::text, 'boolean'::text, 'json'::text])),
    "options" jsonb,
    "is_protected" bool NOT NULL DEFAULT false,
    "is_required" bool NOT NULL DEFAULT false,
    "module_id" text,
    "is_secret" bool NOT NULL DEFAULT false,
    "description" text,
    PRIMARY KEY ("key")
);

-- Column Comment
COMMENT ON COLUMN "public"."setting"."type" IS 'string | number | boolean';

-- Table Definition
CREATE TABLE "public"."sms_verification_code" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "code" text NOT NULL,
    "app_id" text NOT NULL,
    "expired_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "phone" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."signup_property" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "type" text NOT NULL,
    "property_id" uuid NOT NULL,
    "is_required" bool NOT NULL,
    "options" jsonb,
    "position" int4 NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."signup_property"."type" IS 'input, checkbox, radio, select, textarea';

-- Table Definition
CREATE TABLE "public"."role" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."review_reply" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "review_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "content" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."social_card_subscriber" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text,
    "social_card_id" uuid NOT NULL,
    "member_channel_id" text,
    "started_at" timestamptz NOT NULL DEFAULT now(),
    "ended_at" timestamptz,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."review_reaction" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "review_id" uuid NOT NULL,
    "member_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."social_card" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_social_id" uuid NOT NULL,
    "membership_id" text,
    "name" text NOT NULL,
    "badge_url" text,
    "description" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."tag" (
    "name" text NOT NULL DEFAULT public.gen_random_uuid(),
    "type" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "filterable" bool NOT NULL DEFAULT true,
    PRIMARY KEY ("name")
);

-- Table Definition
CREATE TABLE "public"."table_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "member_id" text NOT NULL,
    "table_name" text NOT NULL,
    "old" jsonb,
    "new" jsonb,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."user_permission" (
    "user_id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "permission_id" text NOT NULL,
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."voucher_plan_product" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "voucher_plan_id" uuid NOT NULL,
    "product_id" text NOT NULL,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."user_oauth" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "user_id" text NOT NULL,
    "provider" text NOT NULL CHECK (provider = ANY (ARRAY['facebook'::text, 'google'::text, 'line'::text, 'line-notify'::text, 'parenting'::text, 'commonhealth'::text, 'cw'::text, 'nschool'::text])),
    "provider_user_id" text NOT NULL,
    "options" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."user" (
    "id" text NOT NULL DEFAULT public.gen_random_uuid(),
    "org_id" text NOT NULL,
    "name" text NOT NULL DEFAULT '未命名使用者'::text,
    "email" text NOT NULL,
    "picture_url" text,
    "metadata" jsonb NOT NULL DEFAULT jsonb_build_object(),
    "description" text,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "logined_at" timestamptz,
    "username" text NOT NULL,
    "passhash" text,
    "role" text NOT NULL,
    "refresh_token" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "phone" text,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."user"."org_id" IS 'org_id';

-- Table Definition
CREATE TABLE "public"."venue" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "name" text NOT NULL,
    "cols" int4 NOT NULL DEFAULT 1,
    "rows" int4 NOT NULL DEFAULT 1,
    "seats" int4 NOT NULL DEFAULT 4,
    "app_id" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."venue_seat" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "venue_id" uuid NOT NULL,
    "position" int4 NOT NULL,
    "disabled" bool NOT NULL DEFAULT false,
    "category" text,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."trigger_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "table_log_id" uuid NOT NULL,
    "result" jsonb NOT NULL,
    "created_at" timestamp NOT NULL DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."voucher_plan_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "voucher_plan_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" numeric NOT NULL DEFAULT '0'::numeric,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."voucher_category" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "voucher_plan_id" uuid NOT NULL,
    "category_id" text NOT NULL,
    "position" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."webhook_log" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "event" text NOT NULL,
    "payload" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "app_id" text DEFAULT 'NULL'::text,
    "detail" jsonb,
    PRIMARY KEY ("id")
);

-- Table Definition
CREATE TABLE "public"."token" (
    "id" uuid NOT NULL DEFAULT public.gen_random_uuid(),
    "app_id" text NOT NULL,
    "type" text NOT NULL,
    "title" text NOT NULL,
    "cover_url" text,
    "price" numeric NOT NULL DEFAULT 0,
    "currency_id" text NOT NULL DEFAULT 'TWD'::text,
    "is_deliverable" bool NOT NULL DEFAULT false,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    "abstract" text,
    "description" text,
    "tag" text,
    "sale_price" numeric,
    "plan" text,
    "options" jsonb,
    "is_deleted" bool NOT NULL DEFAULT false,
    "views" int4 NOT NULL DEFAULT 0,
    "clicks" int4 NOT NULL DEFAULT 0,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."token"."price" IS 'list price';

-- Table Definition
CREATE TABLE "public"."class_group" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "app_id" text NOT NULL,
    "name" text NOT NULL,
    "type" text NOT NULL CHECK (type = ANY (ARRAY['semester'::text, 'group'::text])),
    "campus_id" uuid,
    "language" text NOT NULL,
    "min_students" int4 NOT NULL DEFAULT 1,
    "max_students" int4 NOT NULL DEFAULT 1,
    "materials" jsonb DEFAULT '[]'::jsonb,
    "status" text NOT NULL DEFAULT 'draft'::text CHECK (status = ANY (ARRAY['draft'::text, 'scheduled'::text, 'published'::text, 'archived'::text])),
    "created_at" timestamptz DEFAULT now(),
    "updated_at" timestamptz DEFAULT now(),
    "deleted_at" timestamptz,
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."class_group"."id" IS '主鍵';
COMMENT ON COLUMN "public"."class_group"."app_id" IS 'App ID';
COMMENT ON COLUMN "public"."class_group"."name" IS '班級名稱';
COMMENT ON COLUMN "public"."class_group"."type" IS 'semester (學期班) 或 group (小組班)';
COMMENT ON COLUMN "public"."class_group"."campus_id" IS '校區 ID';
COMMENT ON COLUMN "public"."class_group"."language" IS '教學語言';
COMMENT ON COLUMN "public"."class_group"."min_students" IS '成班人數';
COMMENT ON COLUMN "public"."class_group"."max_students" IS '滿班人數';
COMMENT ON COLUMN "public"."class_group"."materials" IS '教材列表 (JSONB 陣列)';
COMMENT ON COLUMN "public"."class_group"."status" IS '狀態: draft, scheduled, published, archived';
COMMENT ON COLUMN "public"."class_group"."created_at" IS '建立時間';
COMMENT ON COLUMN "public"."class_group"."updated_at" IS '更新時間';
COMMENT ON COLUMN "public"."class_group"."deleted_at" IS '刪除時間';

-- Table Definition
CREATE TABLE "public"."class_group_order" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "class_group_id" uuid NOT NULL,
    "order_id" text NOT NULL,
    "added_at" timestamptz DEFAULT now(),
    PRIMARY KEY ("id")
);

-- Column Comment
COMMENT ON COLUMN "public"."class_group_order"."id" IS '主鍵';
COMMENT ON COLUMN "public"."class_group_order"."class_group_id" IS '班級 ID';
COMMENT ON COLUMN "public"."class_group_order"."order_id" IS '訂單 ID (關聯 order_log)';
COMMENT ON COLUMN "public"."class_group_order"."added_at" IS '加入時間';

CREATE VIEW "public"."sales_lead_status_view" AS ;
CREATE VIEW "public"."review_public" AS ;
CREATE VIEW "public"."program_package_plan_enrollment" AS ;
CREATE VIEW "public"."program_plan_enrollment" AS ;
CREATE VIEW "public"."activity_during_period" AS ;
CREATE VIEW "public"."activity_ticket_enrollment" AS ;
CREATE VIEW "public"."activity_enrollment" AS ;
CREATE VIEW "public"."activity_session_ticket_enrollment_count" AS ;
CREATE VIEW "public"."activity_ticket_enrollment_count" AS ;
CREATE VIEW "public"."app_module" AS ;
CREATE VIEW "public"."app_tag" AS ;
CREATE VIEW "public"."appointment_enrollment" AS ;
CREATE VIEW "public"."appointment_plan_enrollment" AS ;
CREATE VIEW "public"."appointment_period" AS ;
CREATE VIEW "public"."card_enrollment" AS ;
CREATE VIEW "public"."coupon_status" AS ;
CREATE VIEW "public"."coin_status" AS ;
CREATE VIEW "public"."creator" AS ;
CREATE VIEW "public"."coin_usage_export" AS ;
CREATE VIEW "public"."exercise_public" AS ;
CREATE VIEW "public"."issue_enrollment" AS ;
CREATE VIEW "public"."lead_status" AS ;
CREATE VIEW "public"."lead_status_new" AS ;
CREATE VIEW "public"."manager_score" AS ;
CREATE VIEW "public"."order_executor_sharing" AS ;
CREATE VIEW "public"."member_phone_duplicated" AS ;
CREATE VIEW "public"."member_export" AS ;
CREATE VIEW "public"."member_note_attachment" AS ;
CREATE VIEW "public"."member_permission" AS ;
CREATE VIEW "public"."member_order_status" AS ;
CREATE VIEW "public"."member_public" AS ;
CREATE VIEW "public"."merchandise_spec_inventory_status" AS ;
CREATE VIEW "public"."product_inventory_status" AS ;
CREATE VIEW "public"."merchandise_inventory_status" AS ;
CREATE VIEW "public"."order_group_buying_log" AS ;
CREATE VIEW "public"."product_owner" AS ;
CREATE VIEW "public"."order_log_export" AS ;
CREATE VIEW "public"."order_payment_status" AS ;
CREATE VIEW "public"."order_product_export" AS ;
CREATE VIEW "public"."payment_log_export" AS ;
CREATE VIEW "public"."point_status" AS ;
CREATE VIEW "public"."podcast_plan_enrollment" AS ;
CREATE VIEW "public"."podcast_program_enrollment" AS ;
CREATE VIEW "public"."post_issue" AS ;
CREATE VIEW "public"."product_enrollment" AS ;
CREATE VIEW "public"."practice_attachment" AS ;
CREATE VIEW "public"."practice_issue" AS ;
CREATE VIEW "public"."program_approval_status" AS ;
CREATE VIEW "public"."program_tempo_delivery_enrollment" AS ;
CREATE VIEW "public"."program_enrollment" AS ;
CREATE VIEW "public"."program_content_enrollment" AS ;
CREATE VIEW "public"."program_access_enrollment" AS ;
CREATE VIEW "public"."program_content_attachment" AS ;
CREATE VIEW "public"."program_category_completeness" AS ;
CREATE VIEW "public"."program_package_plan_expiring_enrollment" AS ;
CREATE VIEW "public"."program_plan_expiring_enrollment" AS ;
CREATE VIEW "public"."program_content_progress_enrollment" AS ;
CREATE VIEW "public"."program_duration" AS ;
CREATE VIEW "public"."program_content_exam" AS ;
CREATE VIEW "public"."program_content_sale_free" AS ;
CREATE VIEW "public"."program_editor" AS ;
CREATE VIEW "public"."program_content_type" AS ;
CREATE VIEW "public"."program_review_score" AS ;
CREATE VIEW "public"."project_sales" AS ;
CREATE VIEW "public"."project_plan_enrollment" AS ;
CREATE VIEW "public"."project_plan_inventory_status" AS ;
CREATE VIEW "public"."resource_1" AS ;
CREATE VIEW "public"."social_card_enrollment" AS ;
CREATE VIEW "public"."sales_active_log" AS ;
CREATE VIEW "public"."voucher_status" AS ;
CREATE MATERIALIZED VIEW "public"."app_learning_status" AS ;
CREATE MATERIALIZED VIEW "public"."app_program_content_usage" AS ;
CREATE MATERIALIZED VIEW "public"."learning_overview" AS ;
CREATE MATERIALIZED VIEW "public"."program_content_enrollment_mv" AS ;
CREATE MATERIALIZED VIEW "public"."program_statistics" AS ;
CREATE MATERIALIZED VIEW "public"."resource" AS ;
CREATE MATERIALIZED VIEW "public"."tese_imv" AS ;
CREATE MATERIALIZED VIEW "public"."sales_activeness" AS ;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;


-- Comments
COMMENT ON TABLE "public"."member_announcement_status" IS '會員閱讀公告狀態';


-- Indices
CREATE UNIQUE INDEX member_announcement_status_announcement_id_member_id_key ON public.member_announcement_status USING btree (announcement_id, member_id);


-- Indices
CREATE UNIQUE INDEX lead_status_category_member_id_category_id_key ON public.lead_status_category USING btree (member_id, category_id);


-- Comments
COMMENT ON TABLE "public"."announcement" IS '公告';
ALTER TABLE "public"."mail_verification_code" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."temporally_exclusive_resource" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."temporally_exclusive_resource" IS 'temproally exclusive resource';


-- Indices
CREATE UNIQUE INDEX tmpr_xclsv_rsrc_pkey ON public.temporally_exclusive_resource USING btree (id);
CREATE UNIQUE INDEX unique_temporally_exclusive_resource_type_target ON public.temporally_exclusive_resource USING btree (type, target);
ALTER TABLE "public"."program_layout_template_config" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id");
ALTER TABLE "public"."program_layout_template_config" ADD FOREIGN KEY ("program_layout_template_id") REFERENCES "public"."program_layout_template"("id");


-- Indices
CREATE UNIQUE INDEX program_template_config_pkey ON public.program_layout_template_config USING btree (id);
CREATE UNIQUE INDEX unique_program_layout_template_id_program_id ON public.program_layout_template_config USING btree (program_layout_template_id, program_id);


-- Comments
COMMENT ON TABLE "public"."announcement_page" IS '指定公告頁面';


-- Indices
CREATE UNIQUE INDEX announcement_page_path_announcement_id_key ON public.announcement_page USING btree (path, announcement_id);
ALTER TABLE "public"."event" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX appointment_pkey ON public.event USING btree (id);


-- Indices
CREATE UNIQUE INDEX program_template_pkey ON public.program_layout_template USING btree (id);
ALTER TABLE "public"."physical_space" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."event_temporally_exclusive_resource" ADD FOREIGN KEY ("temporally_exclusive_resource_id") REFERENCES "public"."temporally_exclusive_resource"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."event_temporally_exclusive_resource" ADD FOREIGN KEY ("event_id") REFERENCES "public"."event"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX unique_event_temporally_exclusive_resource_event_id_temporally_ ON public.event_temporally_exclusive_resource USING btree (event_id, temporally_exclusive_resource_id);
ALTER TABLE "public"."schedule_template" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE CASCADE;
ALTER TABLE "public"."schedule_template" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE CASCADE;


-- Indices
CREATE UNIQUE INDEX schedule_template_unique_name ON public.schedule_template USING btree (app_id, member_id, language, name, deleted_at) NULLS NOT DISTINCT;
CREATE INDEX idx_schedule_template_member_language ON public.schedule_template USING btree (member_id, language) WHERE (deleted_at IS NULL);
CREATE INDEX idx_schedule_template_app_id ON public.schedule_template USING btree (app_id) WHERE (deleted_at IS NULL);
ALTER TABLE "public"."coin_log_audit_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."reviewable" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX reviewable_path_app_id_key ON public.reviewable USING btree (path, app_id);


-- Comments
COMMENT ON TABLE "public"."runner_config" IS 'Configuration table for defining runners, including their execution intervals and batch sizes.';


-- Indices
CREATE UNIQUE INDEX unique_runner_backend ON public.runner_config USING btree (runner_name, backend_project);
ALTER TABLE "public"."classroom" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE CASCADE;
ALTER TABLE "public"."classroom" ADD FOREIGN KEY ("campus_id") REFERENCES "public"."permission_group"("id") ON DELETE SET NULL;


-- Indices
CREATE INDEX idx_classroom_app_id ON public.classroom USING btree (app_id);
CREATE INDEX idx_classroom_campus_id ON public.classroom USING btree (campus_id);
CREATE INDEX idx_classroom_is_active ON public.classroom USING btree (is_active);


-- Comments
COMMENT ON TABLE "public"."member_rating" IS 'The ratings given by each manager for each student.';


-- Indices
CREATE UNIQUE INDEX member_rating_manager_id_member_id_index ON public.member_rating USING btree (manager_id, member_id);
CREATE UNIQUE INDEX member_rating_manager_id_member_id_key ON public.member_rating USING btree (manager_id, member_id);


-- Comments
COMMENT ON TABLE "public"."permission_group_audit_log" IS 'Record of changes made to the permission group';
ALTER TABLE "public"."invoice_log" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."invoice_log" ADD FOREIGN KEY ("app_invoice_gateway_id") REFERENCES "public"."app_invoice_gateway"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX invoice_log_order_id_key ON public.invoice_log USING btree (order_id);
ALTER TABLE "public"."appointment_plan_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."appointment_plan_category" ADD FOREIGN KEY ("appointment_plan_id") REFERENCES "public"."appointment_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."schedule_validity_rule" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE CASCADE;
ALTER TABLE "public"."schedule_validity_rule" ADD FOREIGN KEY ("updated_by") REFERENCES "public"."member"("id") ON DELETE CASCADE;


-- Indices
CREATE UNIQUE INDEX schedule_validity_rule_unique_app_type_language ON public.schedule_validity_rule USING btree (app_id, type, language, deleted_at) NULLS NOT DISTINCT;
CREATE INDEX idx_svr_app_status_active ON public.schedule_validity_rule USING btree (app_id, status) WHERE (deleted_at IS NULL);
CREATE INDEX idx_svr_app_status_language_active ON public.schedule_validity_rule USING btree (app_id, status, language) WHERE (deleted_at IS NULL);
ALTER TABLE "public"."activity_category" ADD FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity" ADD FOREIGN KEY ("organizer_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_learned_log_member_id_period_key ON public.member_learned_log USING btree (member_id, period);
ALTER TABLE "public"."activity_session_ticket" ADD FOREIGN KEY ("activity_ticket_id") REFERENCES "public"."activity_ticket"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity_session_ticket" ADD FOREIGN KEY ("activity_session_id") REFERENCES "public"."activity_session"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX activity_session_ticket_activity_session_id_activity_ticket_id_ ON public.activity_session_ticket USING btree (activity_session_id, activity_ticket_id, activity_session_type);
ALTER TABLE "public"."activity_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity_tag" ADD FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program" ADD FOREIGN KEY ("activated_layout_template_config_id") REFERENCES "public"."program_layout_template_config"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_app_id ON public.program USING btree (app_id);
CREATE INDEX program_is_private ON public.program USING btree (is_private);
CREATE INDEX program_position_published_at_updated_at_index ON public.program USING btree ("position", published_at DESC, updated_at DESC);
CREATE INDEX program_updated_at_desc ON public.program USING btree (updated_at DESC);
CREATE INDEX idx_program_id ON public.program USING btree (id);
ALTER TABLE "public"."activity_session" ADD FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_setting" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_setting" ADD FOREIGN KEY ("key") REFERENCES "public"."setting"("key") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_setting" IS 'app client settings';


-- Indices
CREATE UNIQUE INDEX app_setting_app_id_key_key ON public.app_setting USING btree (app_id, key);
ALTER TABLE "public"."order_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_log" ADD FOREIGN KEY ("discount_coupon_id") REFERENCES "public"."coupon"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_log" ADD FOREIGN KEY ("parent_order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX order_log_id_key ON public.order_log USING btree (id);
CREATE INDEX order_log_created_at_app_id ON public.order_log USING btree (created_at, app_id);
CREATE INDEX order_log_member_id ON public.order_log USING btree (member_id);
CREATE INDEX order_log_started_at_desc ON public.order_log USING btree (created_at DESC);
CREATE INDEX order_log_status ON public.order_log USING btree (status);
CREATE INDEX order_log_status_app_id_key ON public.order_log USING btree (app_id, status);
CREATE UNIQUE INDEX order_log_custom_id_app_id_key ON public.order_log USING btree (custom_id, app_id);
CREATE INDEX idx_order_log_id ON public.order_log USING btree (id);
CREATE INDEX idx_order_log_member_id ON public.order_log USING btree (member_id);


-- Indices
CREATE UNIQUE INDEX product_id_key ON public.product USING btree (id);
CREATE INDEX product_type ON public.product USING btree (type);
CREATE INDEX product_type_target ON public.product USING btree (type, target);
ALTER TABLE "public"."order_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_product" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_product" ADD FOREIGN KEY ("currency_id") REFERENCES "public"."currency"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX order_product_order_id_name_product_id_key ON public.order_product USING btree (order_id, name, product_id);
CREATE INDEX order_product_ended_at_desc ON public.order_product USING btree (ended_at DESC);
CREATE INDEX order_product_order_id ON public.order_product USING btree (order_id);
CREATE INDEX order_product_started_at_desc_nulls_first_index ON public.order_product USING btree (started_at DESC);
CREATE INDEX order_product_product_id_delivered_at_index ON public.order_product USING btree (product_id, delivered_at);
CREATE INDEX order_product_options_gindex ON public.order_product USING gin (options);
CREATE INDEX order_product_product_id_index ON public.order_product USING btree (product_id);
CREATE INDEX idx_order_product_product_id ON public.order_product USING btree (product_id);
CREATE INDEX idx_order_product_delivered_at ON public.order_product USING btree (delivered_at);
ALTER TABLE "public"."activity_ticket" ADD FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member" ADD FOREIGN KEY ("manager_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX "User_pkey" ON public.member USING btree (id);
CREATE UNIQUE INDEX member_app_id_email_key ON public.member USING btree (app_id, email);
CREATE UNIQUE INDEX member_app_id_username_key ON public.member USING btree (app_id, username);
CREATE UNIQUE INDEX member_line_user_id_app_id_key ON public.member USING btree (line_user_id, app_id);
CREATE UNIQUE INDEX member_refresh_token_key ON public.member USING btree (refresh_token);
CREATE UNIQUE INDEX member_zoom_user_id_key ON public.member USING btree (zoom_user_id_deprecate);
CREATE INDEX member_app_id ON public.member USING btree (app_id);
CREATE INDEX member_created_at_brin_index ON public.member USING brin (created_at);
CREATE INDEX member_created_at_desc_null_last_index ON public.member USING btree (created_at DESC NULLS LAST);
CREATE INDEX member_manager_id_app_id_key ON public.member USING btree (app_id, manager_id);
CREATE INDEX member_role_key ON public.member USING btree (role);
CREATE INDEX idx_member_role ON public.member USING btree (role);
CREATE INDEX idx_member_app_id ON public.member USING btree (app_id);


-- Indices
CREATE UNIQUE INDEX category_app_id_class_name_key ON public.category USING btree (app_id, class, name);
CREATE UNIQUE INDEX category_id_key ON public.category USING btree (id);
ALTER TABLE "public"."program_package_plan" ADD FOREIGN KEY ("program_package_id") REFERENCES "public"."program_package"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX idx_program_package_plan_id ON public.program_package_plan USING btree (id);
CREATE INDEX idx_program_package_plan_package_id ON public.program_package_plan USING btree (program_package_id);
ALTER TABLE "public"."coupon" ADD FOREIGN KEY ("coupon_code_id") REFERENCES "public"."coupon_code"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."coupon" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX coupon_member_id_coupon_code_id_key ON public.coupon USING btree (member_id, coupon_code_id);
ALTER TABLE "public"."program_package_program" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_package_program" ADD FOREIGN KEY ("program_package_id") REFERENCES "public"."program_package"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_package_program_program_package_id_program_id_key ON public.program_package_program USING btree (program_package_id, program_id);
CREATE INDEX idx_program_package_program_package_id ON public.program_package_program USING btree (program_package_id);
CREATE INDEX idx_program_package_program_program_id ON public.program_package_program USING btree (program_id);
ALTER TABLE "public"."program_plan" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_plan" ADD FOREIGN KEY ("currency_id") REFERENCES "public"."currency"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_plan_program_id ON public.program_plan USING btree (program_id);
CREATE INDEX idx_program_plan_id ON public.program_plan USING btree (id);
ALTER TABLE "public"."program_tag" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_tag_program_id_tag_name_key ON public.program_tag USING btree (program_id, tag_name);
ALTER TABLE "public"."program_content_section" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_content_section_program_id ON public.program_content_section USING btree (program_id);
ALTER TABLE "public"."program_content_progress" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_progress" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_content_progress_member_id_program_content_id_key ON public.program_content_progress USING btree (member_id, program_content_id);
ALTER TABLE "public"."program_content" ADD FOREIGN KEY ("content_section_id") REFERENCES "public"."program_content_section"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content" ADD FOREIGN KEY ("content_body_id") REFERENCES "public"."program_content_body"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Indices
CREATE INDEX program_content_content_section_id ON public.program_content USING btree (content_section_id);
ALTER TABLE "public"."coupon_code" ADD FOREIGN KEY ("coupon_plan_id") REFERENCES "public"."coupon_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX coupon_plan_code_app_id_code_key ON public.coupon_code USING btree (app_id, code);
CREATE UNIQUE INDEX coupon_plan_code_pkey ON public.coupon_code USING btree (id);
ALTER TABLE "public"."order_discount" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX order_discount_order_id_key ON public.order_discount USING btree (order_id);
ALTER TABLE "public"."payment_log" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."payment_log" ADD FOREIGN KEY ("source_payment_log_id") REFERENCES "public"."payment_log"("no");


-- Indices
CREATE UNIQUE INDEX payment_log_custom_no_key ON public.payment_log USING btree (custom_no);
CREATE UNIQUE INDEX payment_log_no_key ON public.payment_log USING btree (no);
CREATE INDEX payment_log_order_id_key ON public.payment_log USING btree (order_id);
ALTER TABLE "public"."member_oauth" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."member_oauth" IS 'relationship between member and oauth user';


-- Indices
CREATE UNIQUE INDEX member_oauth_member_id_provider_key ON public.member_oauth USING btree (member_id, provider);
ALTER TABLE "public"."program_category" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_category_program_id ON public.program_category USING btree (program_id);
ALTER TABLE "public"."program_package" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_package_app_id ON public.program_package USING btree (app_id);
ALTER TABLE "public"."project_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."project_category" ADD FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_package_tag_program_package_id_tag_name_key ON public.program_package_tag USING btree (program_package_id, tag_name);
ALTER TABLE "public"."program_role" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_role" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_role_name_program_id_member_id_key ON public.program_role USING btree (name, program_id, member_id);
CREATE INDEX program_role_program_id ON public.program_role USING btree (program_id);
ALTER TABLE "public"."program_package_category" ADD FOREIGN KEY ("program_package_id") REFERENCES "public"."program_package"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_package_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."project_plan" ADD FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."voucher_code" ADD FOREIGN KEY ("voucher_plan_id") REFERENCES "public"."voucher_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX voucher_code_code_key ON public.voucher_code USING btree (code);


-- Indices
CREATE UNIQUE INDEX project_tag_project_id_tag_name_key ON public.project_tag USING btree (project_id, tag_name);
ALTER TABLE "public"."voucher" ADD FOREIGN KEY ("voucher_code_id") REFERENCES "public"."voucher_code"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."voucher" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX voucher_voucher_code_id_member_id_key ON public.voucher USING btree (voucher_code_id, member_id);
ALTER TABLE "public"."project_plan_product" ADD FOREIGN KEY ("project_plan_id") REFERENCES "public"."project_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."project_plan_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX project_plan_product_project_plan_id_product_id_key ON public.project_plan_product USING btree (project_plan_id, product_id);
ALTER TABLE "public"."voucher_plan" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity_attendance" ADD FOREIGN KEY ("order_product_id") REFERENCES "public"."order_product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."activity_attendance" ADD FOREIGN KEY ("activity_session_id") REFERENCES "public"."activity_session"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."activity_attendance" IS '簽到';


-- Indices
CREATE UNIQUE INDEX activity_attendance_order_product_id_activity_session_id_key ON public.activity_attendance USING btree (order_product_id, activity_session_id);
ALTER TABLE "public"."app_admin" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_host" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_default_permission" ADD FOREIGN KEY ("permission_id") REFERENCES "public"."permission"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_default_permission" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_default_permission" IS 'store app''s default permission use for building member_permission view';


-- Indices
CREATE INDEX idx_app_default_permission_app_id ON public.app_default_permission USING btree (app_id);
CREATE INDEX idx_app_default_permission_permission_id ON public.app_default_permission USING btree (permission_id);
ALTER TABLE "public"."app_channel" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_email_template" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_email_template" ADD FOREIGN KEY ("email_template_id") REFERENCES "public"."email_template"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX app_email_template_app_id_catalog_key ON public.app_email_template USING btree (app_id, catalog);
ALTER TABLE "public"."attachment" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."attachment" ADD FOREIGN KEY ("file_id") REFERENCES "public"."file"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX idx_attachment_type_target ON public.attachment USING btree (type, target);
ALTER TABLE "public"."app" ADD FOREIGN KEY ("app_plan_id") REFERENCES "public"."app_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX "App_pkey" ON public.app USING btree (id);
CREATE UNIQUE INDEX app_symbol_key ON public.app USING btree (symbol);
ALTER TABLE "public"."app_page" ADD FOREIGN KEY ("editor_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX app_page_language_path_app_id_is_deleted_key ON public.app_page USING btree (language, path, app_id, is_deleted);
ALTER TABLE "public"."app_page_section" ADD FOREIGN KEY ("app_page_id") REFERENCES "public"."app_page"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX app_invoice_gateway_app_id_gateway_id_key ON public.app_invoice_gateway USING btree (app_id, gateway_id);
ALTER TABLE "public"."app_page_template" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX app_page_template_author_id_name_key ON public.app_page_template USING btree (author_id, name);
ALTER TABLE "public"."app_nav" ADD FOREIGN KEY ("parent_id") REFERENCES "public"."app_nav"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_nav" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_plan" IS 'application plan';
ALTER TABLE "public"."program_content_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_log" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX program_content_log_created_at ON public.program_content_log USING btree (created_at);
CREATE INDEX program_content_log_member_id ON public.program_content_log USING btree (member_id);
ALTER TABLE "public"."app_plan_module" ADD FOREIGN KEY ("app_plan_id") REFERENCES "public"."app_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_plan_module" ADD FOREIGN KEY ("module_id") REFERENCES "public"."module"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_plan_module" IS 'modules can used for each app plan';


-- Indices
CREATE UNIQUE INDEX app_payment_gateway_app_id_gateway_id_key ON public.app_payment_gateway USING btree (app_id, gateway_id);
ALTER TABLE "public"."app_language" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX app_language_app_id_language_key ON public.app_language USING btree (app_id, language);
ALTER TABLE "public"."app_extended_module" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_extended_module" ADD FOREIGN KEY ("module_id") REFERENCES "public"."module"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_extended_module" IS 'extended module for each app';
ALTER TABLE "public"."appointment_plan" ADD FOREIGN KEY ("currency_id") REFERENCES "public"."currency"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."appointment_plan" ADD FOREIGN KEY ("creator_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."appointment_schedule" ADD FOREIGN KEY ("appointment_plan_id") REFERENCES "public"."appointment_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX search_tag_tag_name_app_id_key ON public.search_tag USING btree (tag_name, app_id);
ALTER TABLE "public"."podcast_program" ADD FOREIGN KEY ("creator_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program" ADD FOREIGN KEY ("podcast_id") REFERENCES "public"."podcast"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_tag" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX podcast_program_tag_podcast_program_id_tag_name_key ON public.podcast_program_tag USING btree (podcast_program_id, tag_name);
ALTER TABLE "public"."merchandise_tag" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_tag" ADD FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_webhook" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_usage" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise" ADD FOREIGN KEY ("member_shop_id") REFERENCES "public"."member_shop"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_tag" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_tag" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_tag_member_id_tag_name_key ON public.member_tag USING btree (member_id, tag_name);
ALTER TABLE "public"."app_secret" ADD FOREIGN KEY ("key") REFERENCES "public"."setting"("key") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."app_secret" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."app_secret" IS 'credential secrets for kolable app';


-- Indices
CREATE UNIQUE INDEX app_secret_app_id_key_key ON public.app_secret USING btree (app_id, key);


-- Comments
COMMENT ON TABLE "public"."certificate_template" IS 'template of certificate';


-- Indices
CREATE UNIQUE INDEX certificate_code_app_id_key ON public.certificate USING btree (code, app_id);
ALTER TABLE "public"."attend" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."card_discount" ADD FOREIGN KEY ("card_id") REFERENCES "public"."card"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."card_discount" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX card_discount_card_id_product_id_key ON public.card_discount USING btree (card_id, product_id);
ALTER TABLE "public"."cart_item" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."card_product" ADD FOREIGN KEY ("card_id") REFERENCES "public"."card"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."card_product" ADD FOREIGN KEY ("target") REFERENCES "public"."program_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."cart_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."card" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."bundle_item" ADD FOREIGN KEY ("bundle_id") REFERENCES "public"."bundle"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "public"."estimator" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX estimator_id_key ON public.estimator USING btree (id);
ALTER TABLE "public"."coupon_plan_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."coupon_plan_product" ADD FOREIGN KEY ("coupon_plan_id") REFERENCES "public"."coupon_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reaction" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reaction" ADD FOREIGN KEY ("comment_id") REFERENCES "public"."comment"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reply" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reply" ADD FOREIGN KEY ("comment_id") REFERENCES "public"."comment"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reply_reaction" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment_reply_reaction" ADD FOREIGN KEY ("comment_reply_id") REFERENCES "public"."comment_reply"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."comment" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."creator_display" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX creator_display_member_id_block_id_key ON public.creator_display USING btree (member_id, block_id);
ALTER TABLE "public"."coin_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."creator_category" ADD FOREIGN KEY ("creator_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."creator_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."exercise" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."exercise" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."gift_plan" IS '贈品方案';
ALTER TABLE "public"."gift_plan_product" ADD FOREIGN KEY ("gift_plan_id") REFERENCES "public"."gift_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."gift_plan_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."gift_plan_product" IS '贈品方案產品';
ALTER TABLE "public"."invoice" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX invoice_order_id_no_key ON public.invoice USING btree (order_id, no);
ALTER TABLE "public"."issue_reaction" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue_reaction" ADD FOREIGN KEY ("issue_id") REFERENCES "public"."issue"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue_reply_reaction" ADD FOREIGN KEY ("issue_reply_id") REFERENCES "public"."issue_reply"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue_reply_reaction" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX exam_member_time_limit_exam_id_member_id_key ON public.exam_member_time_limit USING btree (exam_id, member_id);
ALTER TABLE "public"."issue_reply" ADD FOREIGN KEY ("issue_id") REFERENCES "public"."issue"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."issue_reply" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_note" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_note" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_note" ADD FOREIGN KEY ("member_task_id") REFERENCES "public"."member_task"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX member_note_author_id ON public.member_note USING btree (author_id);
CREATE INDEX member_note_created_at_desc ON public.member_note USING btree (created_at DESC);
CREATE INDEX member_note_member_id_type ON public.member_note USING btree (member_id, type);
CREATE INDEX member_note_rejected_at ON public.member_note USING btree (rejected_at);
CREATE INDEX member_note_status ON public.member_note USING btree (status);
ALTER TABLE "public"."member_contract" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_contract" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_contract" ADD FOREIGN KEY ("contract_id") REFERENCES "public"."contract"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX member_contract_agreed_at ON public.member_contract USING btree (agreed_at);
CREATE INDEX member_contract_agreed_at_revoked_at_idx ON public.member_contract USING btree (agreed_at, revoked_at) WHERE ((agreed_at IS NOT NULL) AND (revoked_at IS NULL));
CREATE INDEX member_contract_revoked_at ON public.member_contract USING btree (revoked_at);
CREATE INDEX idx_member_contract_member_id ON public.member_contract USING btree (member_id);
ALTER TABLE "public"."member_card" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."member_card" IS 'each member''s credit cards';


-- Indices
CREATE UNIQUE INDEX member_card_id_key ON public.member_card USING btree (id);
CREATE UNIQUE INDEX member_card_member_id_card_identifier_key ON public.member_card USING btree (member_id, card_identifier);
ALTER TABLE "public"."media" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."meet_member" IS 'meet participants';


-- Indices
CREATE UNIQUE INDEX meet_member_meet_id_member_id_key ON public.meet_member USING btree (meet_id, member_id);
ALTER TABLE "public"."member_task" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_task" ADD FOREIGN KEY ("meet_id") REFERENCES "public"."meet"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_task" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_task" ADD FOREIGN KEY ("executor_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_task" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX member_task_category_id ON public.member_task USING btree (category_id);
CREATE INDEX member_task_member_id ON public.member_task USING btree (member_id);
CREATE INDEX idx_member_task_member_id ON public.member_task USING btree (member_id);
ALTER TABLE "public"."member_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_category" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_category_member_id_category_id_key ON public.member_category USING btree (member_id, category_id);
CREATE INDEX idx_member_category_member_id ON public.member_category USING btree (member_id);
CREATE INDEX idx_member_category_category_id ON public.member_category USING btree (category_id);
ALTER TABLE "public"."order_executor" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_executor" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX order_executor_order_id_key ON public.order_executor USING btree (order_id);
ALTER TABLE "public"."member_device" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."member_device" IS 'store login device per user';


-- Indices
CREATE UNIQUE INDEX member_device_id_key ON public.member_device USING btree (id);
CREATE UNIQUE INDEX member_device_member_id_fingerprint_id_key ON public.member_device USING btree (member_id, fingerprint_id);


-- Indices
CREATE UNIQUE INDEX member_certificate_certificate_id_member_id_number_key ON public.member_certificate USING btree (certificate_id, member_id, number);
ALTER TABLE "public"."member_permission_group" ADD FOREIGN KEY ("permission_group_id") REFERENCES "public"."permission_group"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_permission_group" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX idx_member_permission_group_member_id ON public.member_permission_group USING btree (member_id);
CREATE INDEX idx_member_permission_group_permission_group_id ON public.member_permission_group USING btree (permission_group_id);
ALTER TABLE "public"."member_permission_extra" ADD FOREIGN KEY ("permission_id") REFERENCES "public"."permission"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_permission_extra" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_permission_pkey ON public.member_permission_extra USING btree (id);
CREATE INDEX idx_member_permission_extra_member_id ON public.member_permission_extra USING btree (member_id);
CREATE INDEX idx_member_permission_extra_permission_id ON public.member_permission_extra USING btree (permission_id);
ALTER TABLE "public"."role_permission" ADD FOREIGN KEY ("permission_id") REFERENCES "public"."permission"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."role_permission" ADD FOREIGN KEY ("role_id") REFERENCES "public"."role"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX role_permission_role_id_permission_id_key ON public.role_permission USING btree (role_id, permission_id);
CREATE INDEX role_permission_role_id_key ON public.role_permission USING btree (role_id);
CREATE INDEX idx_role_permission_role_id ON public.role_permission USING btree (role_id);
CREATE INDEX idx_role_permission_permission_id ON public.role_permission USING btree (permission_id);
ALTER TABLE "public"."member_shop" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_property" ADD FOREIGN KEY ("property_id") REFERENCES "public"."property"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_property" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_property_member_id_property_id_key ON public.member_property USING btree (member_id, property_id);
CREATE INDEX member_property_property_id_value_key ON public.member_property USING btree (property_id, value);
CREATE UNIQUE INDEX member_property_property_id_value_member_id_key ON public.member_property USING btree (member_id, property_id, value);
CREATE INDEX idx_member_property_member_id ON public.member_property USING btree (member_id);
CREATE INDEX idx_member_property_property_id ON public.member_property USING btree (property_id);
ALTER TABLE "public"."member_social" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."member_social" IS 'Creator''s social channel';


-- Indices
CREATE UNIQUE INDEX member_social_type_channel_id_key ON public.member_social USING btree (type, channel_id);


-- Indices
CREATE UNIQUE INDEX permission_group_name_app_id_key ON public.permission_group USING btree (name, app_id);
CREATE INDEX idx_permission_group_permission_group_id ON public.permission_group USING btree (id);
ALTER TABLE "public"."member_phone" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_phone" ADD FOREIGN KEY ("manager_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX member_phone_member_id_phone_key ON public.member_phone USING btree (member_id, phone);
ALTER TABLE "public"."permission_group_permission" ADD FOREIGN KEY ("permission_group_id") REFERENCES "public"."permission_group"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."permission_group_permission" ADD FOREIGN KEY ("permission_id") REFERENCES "public"."permission"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX permission_group_permission_permission_group_id_permission_id_k ON public.permission_group_permission USING btree (permission_group_id, permission_id);
CREATE INDEX idx_permission_group_permission_permission_group_id ON public.permission_group_permission USING btree (permission_group_id);
CREATE INDEX idx_permission_group_permission_permission_id ON public.permission_group_permission USING btree (permission_id);
ALTER TABLE "public"."member_speciality" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_speciality" ADD FOREIGN KEY ("tag_name") REFERENCES "public"."tag"("name") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise_file" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."notification" ADD FOREIGN KEY ("source_member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."notification" ADD FOREIGN KEY ("target_member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX notification_updated_at_desc ON public.notification USING btree (updated_at DESC);
CREATE INDEX notification_updated_at_desc_nulls_first_index ON public.notification USING btree (updated_at DESC);
ALTER TABLE "public"."merchandise_category" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise_img" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."merchandise_spec_file" ADD FOREIGN KEY ("merchandise_spec_id") REFERENCES "public"."merchandise_spec"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."member_tracking_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."member_tracking_log" IS 'track member behavior';
ALTER TABLE "public"."order_contact" ADD FOREIGN KEY ("order_id") REFERENCES "public"."order_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."order_contact" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX "PK_8c82d7f526340ab734260ea46be" ON public.migrations USING btree (id);
ALTER TABLE "public"."product_inventory" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX product_inventory_product_id_index ON public.product_inventory USING btree (product_id);


-- Indices
CREATE UNIQUE INDEX module_id_key ON public.module USING btree (id);
ALTER TABLE "public"."merchandise_spec" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX organization_pkey ON public.org USING btree (id);
ALTER TABLE "public"."order_product_file" ADD FOREIGN KEY ("order_product_id") REFERENCES "public"."order_product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package_item" ADD FOREIGN KEY ("package_item_group_id") REFERENCES "public"."package_item_group"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package_item" ADD FOREIGN KEY ("activity_id") REFERENCES "public"."activity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package_item" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package_section" ADD FOREIGN KEY ("package_id") REFERENCES "public"."package"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."sharing_code" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_plan" ADD FOREIGN KEY ("creator_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_plan" ADD FOREIGN KEY ("podcast_id") REFERENCES "public"."podcast"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."package_item_group" ADD FOREIGN KEY ("package_section_id") REFERENCES "public"."package_section"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_audio" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."playlist" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_body" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_progress" ADD FOREIGN KEY ("podcast_album_id") REFERENCES "public"."podcast_album"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_progress" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_progress" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX podcast_program_progress_member_id_podcast_program_id_key ON public.podcast_program_progress USING btree (member_id, podcast_program_id);
ALTER TABLE "public"."playlist_podcast_program" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."playlist_podcast_program" ADD FOREIGN KEY ("playlist_id") REFERENCES "public"."playlist"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_album_podcast_program" ADD FOREIGN KEY ("podcast_album_id") REFERENCES "public"."podcast_album"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_album_podcast_program" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX podcast_album_podcast_program_podcast_album_id_podcast_program_ ON public.podcast_album_podcast_program USING btree (podcast_album_id, podcast_program_id);
ALTER TABLE "public"."podcast" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast" ADD FOREIGN KEY ("instructor_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_category" ADD FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX post_id_category_id_key ON public.post_category USING btree (post_id, category_id);
ALTER TABLE "public"."podcast_program_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_category" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."point_log" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_album_category" ADD FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_album_category" ADD FOREIGN KEY ("podcast_album_id") REFERENCES "public"."podcast_album"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_role" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_program_role" ADD FOREIGN KEY ("podcast_program_id") REFERENCES "public"."podcast_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_merchandise" ADD FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_merchandise" ADD FOREIGN KEY ("merchandise_id") REFERENCES "public"."merchandise"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."podcast_album" ADD FOREIGN KEY ("author_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_announcement" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "public"."product_channel" ADD FOREIGN KEY ("channel_id") REFERENCES "public"."app_channel"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."product_channel" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."product_channel" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX product_channel_product_id_channel_id_channel_sku_app_id_key ON public.product_channel USING btree (product_id, channel_id, channel_sku, app_id);
ALTER TABLE "public"."product_gift_plan" ADD FOREIGN KEY ("gift_plan_id") REFERENCES "public"."gift_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."product_gift_plan" IS '產品的贈品方案';
ALTER TABLE "public"."program_approval" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_tempo_delivery" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_tempo_delivery" ADD FOREIGN KEY ("program_package_program_id") REFERENCES "public"."program_package_program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_tempo_delivery_member_id_program_package_program_id_key ON public.program_tempo_delivery USING btree (member_id, program_package_program_id);
ALTER TABLE "public"."program_content_audio" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_role" ADD FOREIGN KEY ("post_id") REFERENCES "public"."post"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."post_role" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE INDEX post_id_member_id_key ON public.post_role USING btree (post_id, member_id);
ALTER TABLE "public"."program_content_plan" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_plan" ADD FOREIGN KEY ("program_plan_id") REFERENCES "public"."program_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX program_content_permission_pkey ON public.program_content_plan USING btree (id);
ALTER TABLE "public"."practice" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."practice" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_video" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_video" ADD FOREIGN KEY ("attachment_id") REFERENCES "public"."attachment"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."program_content_video" IS 'stream video in each program content';


-- Indices
CREATE UNIQUE INDEX program_content_stream_pkey ON public.program_content_video USING btree (id);
ALTER TABLE "public"."program_content_material" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "public"."program_content_ebook_highlight" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_ebook_highlight" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."program_content_ebook_highlight" IS 'ebook highlights made by users in an eBook. Each highlight includes location information (epub_cfi), content (highlight_content), metadata (chapter, color), and references to the program content and member associated with the highlight';
ALTER TABLE "public"."program_related_item" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Comments
COMMENT ON TABLE "public"."program_content_ebook_toc" IS 'ebook table of content';
ALTER TABLE "public"."review" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_ebook_bookmark" ADD FOREIGN KEY ("program_content_id") REFERENCES "public"."program_content"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_content_ebook_bookmark" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX ebook_bookmark_pkey ON public.program_content_ebook_bookmark USING btree (id);


-- Indices
CREATE UNIQUE INDEX program_content_ebook_program_content_id_key ON public.program_content_ebook USING btree (program_content_id);


-- Indices
CREATE UNIQUE INDEX program_content_ebook_toc_pro_program_content_ebook_toc_id__key ON public.program_content_ebook_toc_progress USING btree (program_content_ebook_toc_id, member_id);
ALTER TABLE "public"."property" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_timetable" ADD FOREIGN KEY ("program_id") REFERENCES "public"."program"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."program_timetable" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."question_option" ADD FOREIGN KEY ("question_id") REFERENCES "public"."question"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."question_option" IS '題目選項';
ALTER TABLE "public"."question_group" ADD FOREIGN KEY ("modifier_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."question_group" ADD FOREIGN KEY ("question_library_id") REFERENCES "public"."question_library"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."question_group" IS '題組';
ALTER TABLE "public"."report" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."question_library" ADD FOREIGN KEY ("modifier_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."question_library" IS '題庫';
ALTER TABLE "public"."project_section" ADD FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."question" ADD FOREIGN KEY ("question_group_id") REFERENCES "public"."question_group"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."question" IS '題目';


-- Comments
COMMENT ON TABLE "public"."report_permission_group" IS 'which permission group has the ability to view which data table';


-- Indices
CREATE UNIQUE INDEX report_permission_group_report_id_permission_group_id_key ON public.report_permission_group USING btree (report_id, permission_group_id);
ALTER TABLE "public"."project_role" ADD FOREIGN KEY ("identity_id") REFERENCES "public"."identity"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."project_role" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."project_role" ADD FOREIGN KEY ("project_id") REFERENCES "public"."project"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."service" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."setting" ADD FOREIGN KEY ("module_id") REFERENCES "public"."module"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."sms_verification_code" ADD FOREIGN KEY ("app_id") REFERENCES "public"."app"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "public"."signup_property" ADD FOREIGN KEY ("property_id") REFERENCES "public"."property"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."signup_property" IS 'custom signup form';
ALTER TABLE "public"."review_reply" ADD FOREIGN KEY ("review_id") REFERENCES "public"."review"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."social_card_subscriber" ADD FOREIGN KEY ("social_card_id") REFERENCES "public"."social_card"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."review_reaction" ADD FOREIGN KEY ("review_id") REFERENCES "public"."review"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."review_reaction" ADD FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX review_reaction_review_id_member_id_key ON public.review_reaction USING btree (review_id, member_id);
ALTER TABLE "public"."social_card" ADD FOREIGN KEY ("member_social_id") REFERENCES "public"."member_social"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX tag_id_key ON public.tag USING btree (name);


-- Comments
COMMENT ON TABLE "public"."table_log" IS 'transaction record';


-- Indices
CREATE INDEX idx_table_log_name_created ON public.table_log USING btree (table_name, created_at);
ALTER TABLE "public"."voucher_plan_product" ADD FOREIGN KEY ("voucher_plan_id") REFERENCES "public"."voucher_plan"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."voucher_plan_product" ADD FOREIGN KEY ("product_id") REFERENCES "public"."product"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."user_oauth" ADD FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Indices
CREATE UNIQUE INDEX user_oauth_user_id_provider_key ON public.user_oauth USING btree (user_id, provider);


-- Comments
COMMENT ON TABLE "public"."user" IS 'org member';


-- Indices
CREATE UNIQUE INDEX user_refresh_token_key ON public."user" USING btree (refresh_token);
ALTER TABLE "public"."venue_seat" ADD FOREIGN KEY ("venue_id") REFERENCES "public"."venue"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;
ALTER TABLE "public"."trigger_log" ADD FOREIGN KEY ("table_log_id") REFERENCES "public"."table_log"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;


-- Comments
COMMENT ON TABLE "public"."token" IS '放自定義產品，Ex: gift, service, NFT';


-- Indices
CREATE INDEX idx_class_group_app_id ON public.class_group USING btree (app_id);
CREATE INDEX idx_class_group_type ON public.class_group USING btree (type);
CREATE INDEX idx_class_group_campus_id ON public.class_group USING btree (campus_id);
CREATE INDEX idx_class_group_status ON public.class_group USING btree (status);
CREATE INDEX idx_class_group_deleted_at ON public.class_group USING btree (deleted_at);
ALTER TABLE "public"."class_group_order" ADD FOREIGN KEY ("class_group_id") REFERENCES "public"."class_group"("id") ON DELETE CASCADE;


-- Comments
COMMENT ON TABLE "public"."class_group_order" IS '班級-訂單關聯表';


-- Indices
CREATE UNIQUE INDEX class_group_order_unique ON public.class_group_order USING btree (class_group_id, order_id);
CREATE INDEX idx_class_group_order_class_group_id ON public.class_group_order USING btree (class_group_id);
CREATE INDEX idx_class_group_order_order_id ON public.class_group_order USING btree (order_id);
