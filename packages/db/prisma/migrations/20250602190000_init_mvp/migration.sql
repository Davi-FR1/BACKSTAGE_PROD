-- CreateEnum
CREATE TYPE "ProductionType" AS ENUM ('SHORT_FILM', 'FEATURE_FILM', 'SERIES', 'DOCUMENTARY', 'MUSIC_VIDEO', 'COMMERCIAL', 'INTERNET_CONTENT');

-- CreateEnum
CREATE TYPE "ProductionStatus" AS ENUM ('DRAFT', 'PRE_PRODUCTION', 'PRODUCTION', 'WRAPPED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "Department" AS ENUM ('DIRECTION', 'ART', 'PHOTOGRAPHY', 'SOUND', 'CASTING', 'PRODUCTION', 'WARDROBE', 'MAKEUP', 'PROPS');

-- CreateEnum
CREATE TYPE "PermissionTier" AS ENUM ('PRODUCTION_ADMIN', 'DEPARTMENT_HEAD', 'DEPARTMENT_MEMBER', 'CAST_LIMITED');

-- CreateEnum
CREATE TYPE "PermissionScope" AS ENUM ('PRODUCTION_FULL', 'DEPARTMENT_READ_ALL', 'DEPARTMENT_ONLY', 'CAST_SELF');

-- CreateEnum
CREATE TYPE "IntExt" AS ENUM ('INT', 'EXT');

-- CreateEnum
CREATE TYPE "DayNight" AS ENUM ('DAY', 'NIGHT');

-- CreateEnum
CREATE TYPE "ScheduleEventType" AS ENUM ('SHOOT', 'REHEARSAL', 'MEETING', 'DELIVERY');

-- CreateTable
CREATE TABLE "users" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT,
    "avatar_url" TEXT,
    "password_hash" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "roles" (
    "id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tier" "PermissionTier" NOT NULL,
    "permission_scope" "PermissionScope" NOT NULL,
    "default_department" "Department",
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "productions" (
    "id" UUID NOT NULL,
    "organization_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ProductionType" NOT NULL,
    "production_company" TEXT,
    "synopsis" TEXT,
    "status" "ProductionStatus" NOT NULL DEFAULT 'DRAFT',
    "start_date" DATE,
    "expected_end_date" DATE,
    "created_by_id" UUID NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "productions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_members" (
    "id" UUID NOT NULL,
    "production_id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "role_id" UUID NOT NULL,
    "department" "Department" NOT NULL,
    "joined_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "production_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scripts" (
    "id" UUID NOT NULL,
    "production_id" UUID NOT NULL,
    "version_label" TEXT NOT NULL,
    "revision_label" TEXT,
    "file_url" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "uploaded_by_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "scripts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scenes" (
    "id" UUID NOT NULL,
    "production_id" UUID NOT NULL,
    "script_id" UUID,
    "scene_number" TEXT NOT NULL,
    "description" TEXT,
    "location_text" TEXT,
    "int_ext" "IntExt",
    "day_night" "DayNight",
    "characters" JSONB NOT NULL DEFAULT '[]',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "scenes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schedules" (
    "id" UUID NOT NULL,
    "production_id" UUID NOT NULL,
    "type" "ScheduleEventType" NOT NULL,
    "title" TEXT NOT NULL,
    "starts_at" TIMESTAMP(3) NOT NULL,
    "ends_at" TIMESTAMP(3),
    "location_text" TEXT,
    "scene_id" UUID,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "schedules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "call_sheets" (
    "id" UUID NOT NULL,
    "production_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "title" TEXT,
    "general_call_time" TEXT,
    "items" JSONB NOT NULL DEFAULT '[]',
    "generated_from_schedule" BOOLEAN NOT NULL DEFAULT false,
    "pdf_url" TEXT,
    "created_by_id" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "call_sheets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_organization_id_idx" ON "users"("organization_id");

-- CreateIndex
CREATE UNIQUE INDEX "roles_slug_key" ON "roles"("slug");

-- CreateIndex
CREATE INDEX "productions_organization_id_idx" ON "productions"("organization_id");

-- CreateIndex
CREATE INDEX "productions_status_idx" ON "productions"("status");

-- CreateIndex
CREATE INDEX "production_members_production_id_idx" ON "production_members"("production_id");

-- CreateIndex
CREATE INDEX "production_members_user_id_idx" ON "production_members"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "production_members_production_id_user_id_key" ON "production_members"("production_id", "user_id");

-- CreateIndex
CREATE INDEX "scripts_production_id_is_active_idx" ON "scripts"("production_id", "is_active");

-- CreateIndex
CREATE UNIQUE INDEX "scripts_production_id_version_label_key" ON "scripts"("production_id", "version_label");

-- CreateIndex
CREATE INDEX "scenes_production_id_sort_order_idx" ON "scenes"("production_id", "sort_order");

-- CreateIndex
CREATE UNIQUE INDEX "scenes_production_id_scene_number_key" ON "scenes"("production_id", "scene_number");

-- CreateIndex
CREATE INDEX "schedules_production_id_starts_at_idx" ON "schedules"("production_id", "starts_at");

-- CreateIndex
CREATE INDEX "call_sheets_production_id_date_idx" ON "call_sheets"("production_id", "date");

-- AddForeignKey
ALTER TABLE "productions" ADD CONSTRAINT "productions_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_members" ADD CONSTRAINT "production_members_production_id_fkey" FOREIGN KEY ("production_id") REFERENCES "productions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_members" ADD CONSTRAINT "production_members_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_members" ADD CONSTRAINT "production_members_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scripts" ADD CONSTRAINT "scripts_production_id_fkey" FOREIGN KEY ("production_id") REFERENCES "productions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scripts" ADD CONSTRAINT "scripts_uploaded_by_id_fkey" FOREIGN KEY ("uploaded_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scenes" ADD CONSTRAINT "scenes_production_id_fkey" FOREIGN KEY ("production_id") REFERENCES "productions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scenes" ADD CONSTRAINT "scenes_script_id_fkey" FOREIGN KEY ("script_id") REFERENCES "scripts"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedules" ADD CONSTRAINT "schedules_production_id_fkey" FOREIGN KEY ("production_id") REFERENCES "productions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedules" ADD CONSTRAINT "schedules_scene_id_fkey" FOREIGN KEY ("scene_id") REFERENCES "scenes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "call_sheets" ADD CONSTRAINT "call_sheets_production_id_fkey" FOREIGN KEY ("production_id") REFERENCES "productions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "call_sheets" ADD CONSTRAINT "call_sheets_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
