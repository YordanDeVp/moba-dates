import { pgTable, integer, uuid, text, date, smallint, timestamp, time, boolean, uniqueIndex, index, foreignKey, primaryKey, unique, check } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const appeals = pgTable("appeals", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	decision: text().notNull(),
	status: text().notNull(),
	ageCheckResult: boolean("age_check_result"),
	resolution: text(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	resolvedAt: timestamp("resolved_at", { withTimezone: true }),
}, (table) => [
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "appeals_user_id_fkey"
	}),
]);

export const authIdentities = pgTable("auth_identities", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	provider: text().notNull(),
	externalId: text("external_id").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "auth_identities_user_id_fkey"
	}),
	unique("auth_identities_provider_external_id_key").on(table.provider, table.externalId),]);

export const availability = pgTable("availability", {
	id: uuid().defaultRandom().primaryKey(),
	profileId: uuid("profile_id").notNull(),
	weekday: smallint().notNull(),
	startTime: time("start_time").notNull(),
	durationMinutes: integer("duration_minutes").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.profileId],
		foreignColumns: [profiles.id],
		name: "availability_profile_id_fkey"
	}),
	index("schedule_by_profile").using("btree", table.profileId.asc().nullsLast(), table.weekday.asc().nullsLast()),
check("availability_duration_minutes_check", sql`(duration_minutes > 0)`),]);

export const benefitUses = pgTable("benefit_uses", {
	id: uuid().defaultRandom().primaryKey(),
	purchaseId: uuid("purchase_id"),
	allowanceId: uuid("allowance_id"),
	usedAt: timestamp("used_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.allowanceId],
		foreignColumns: [plusAllowances.id],
		name: "benefit_uses_allowance_id_fkey"
	}),
	foreignKey({
		columns: [table.purchaseId],
		foreignColumns: [purchases.id],
		name: "benefit_uses_purchase_id_fkey"
	}),
check("benefit_uses_check", sql`(num_nonnulls(purchase_id, allowance_id) = 1)`),]);

export const blocks = pgTable("blocks", {
	id: uuid().defaultRandom().primaryKey(),
	blockerId: uuid("blocker_id").notNull(),
	blockedId: uuid("blocked_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	removedAt: timestamp("removed_at", { withTimezone: true }),
}, (table) => [
	foreignKey({
		columns: [table.blockedId],
		foreignColumns: [users.id],
		name: "blocks_blocked_id_fkey"
	}),
	foreignKey({
		columns: [table.blockerId],
		foreignColumns: [users.id],
		name: "blocks_blocker_id_fkey"
	}),
	uniqueIndex("blocks_active_pair").using("btree", table.blockerId.asc().nullsLast(), table.blockedId.asc().nullsLast()).where(sql`(removed_at IS NULL)`),
check("blocks_check", sql`(blocker_id <> blocked_id)`),]);

export const conversations = pgTable("conversations", {
	id: uuid().defaultRandom().primaryKey(),
	matchId: uuid("match_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.matchId],
		foreignColumns: [matches.id],
		name: "conversations_match_id_fkey"
	}),
	unique("conversations_match_id_key").on(table.matchId),]);

export const dailyLikePeriods = pgTable("daily_like_periods", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
	endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "daily_like_periods_user_id_fkey"
	}),
check("daily_like_periods_check", sql`(starts_at < ends_at)`),]);

export const gameOptions = pgTable("game_options", {
	id: integer().primaryKey().generatedByDefaultAsIdentity(),
	category: text().notNull(),
	name: text().notNull(),
});

export const gameRanks = pgTable("game_ranks", {
	id: integer().primaryKey().generatedByDefaultAsIdentity(),
	name: text().notNull(),
	position: smallint().notNull(),
});

export const heroClasses = pgTable("hero_classes", {
	id: integer().primaryKey().generatedByDefaultAsIdentity(),
	heroId: integer("hero_id").notNull(),
	classId: integer("class_id").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.classId],
		foreignColumns: [gameOptions.id],
		name: "hero_classes_class_id_fkey"
	}),
	foreignKey({
		columns: [table.heroId],
		foreignColumns: [gameOptions.id],
		name: "hero_classes_hero_id_fkey"
	}),
	unique("hero_classes_hero_id_class_id_key").on(table.heroId, table.classId),]);

export const matches = pgTable("matches", {
	id: uuid().defaultRandom().primaryKey(),
	userAId: uuid("user_a_id").notNull(),
	userBId: uuid("user_b_id").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	closedAt: timestamp("closed_at", { withTimezone: true }),
	closeReason: text("close_reason"),
}, (table) => [
	foreignKey({
		columns: [table.userAId],
		foreignColumns: [users.id],
		name: "matches_user_a_id_fkey"
	}),
	foreignKey({
		columns: [table.userBId],
		foreignColumns: [users.id],
		name: "matches_user_b_id_fkey"
	}),
	uniqueIndex("matches_active_pair").using("btree", sql`LEAST(user_a_id, user_b_id)`, sql`GREATEST(user_a_id, user_b_id)`).where(sql`(closed_at IS NULL)`),
	index("matches_by_a").using("btree", table.userAId.asc().nullsLast(), table.createdAt.desc().nullsFirst()),
	index("matches_by_b").using("btree", table.userBId.asc().nullsLast(), table.createdAt.desc().nullsFirst()),
check("matches_check", sql`(user_a_id <> user_b_id)`),]);

export const messages = pgTable("messages", {
	id: uuid().defaultRandom().primaryKey(),
	conversationId: uuid("conversation_id").notNull(),
	authorId: uuid("author_id").notNull(),
	body: text(),
	cloudinaryId: text("cloudinary_id"),
	sentAt: timestamp("sent_at", { withTimezone: true }).default(sql`now()`).notNull(),
	readAt: timestamp("read_at", { withTimezone: true }),
}, (table) => [
	foreignKey({
		columns: [table.authorId],
		foreignColumns: [users.id],
		name: "messages_author_id_fkey"
	}),
	foreignKey({
		columns: [table.conversationId],
		foreignColumns: [conversations.id],
		name: "messages_conversation_id_fkey"
	}),
	index("messages_history").using("btree", table.conversationId.asc().nullsLast(), table.sentAt.desc().nullsFirst(), table.id.desc().nullsFirst()),
check("messages_check", sql`((NULLIF(btrim(body), ''::text) IS NOT NULL) OR (NULLIF(btrim(cloudinary_id), ''::text) IS NOT NULL))`),]);

export const moderatorAccessLog = pgTable("moderator_access_log", {
	id: uuid().defaultRandom().primaryKey(),
	moderatorId: uuid("moderator_id").notNull(),
	conversationId: uuid("conversation_id").notNull(),
	reason: text().notNull(),
	accessedAt: timestamp("accessed_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.conversationId],
		foreignColumns: [conversations.id],
		name: "moderator_access_log_conversation_id_fkey"
	}),
	foreignKey({
		columns: [table.moderatorId],
		foreignColumns: [users.id],
		name: "moderator_access_log_moderator_id_fkey"
	}),
]);

export const notifications = pgTable("notifications", {
	id: uuid().defaultRandom().primaryKey(),
	recipientId: uuid("recipient_id").notNull(),
	type: text().notNull(),
	swipeId: uuid("swipe_id"),
	matchId: uuid("match_id"),
	messageId: uuid("message_id"),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	readAt: timestamp("read_at", { withTimezone: true }),
}, (table) => [
	foreignKey({
		columns: [table.matchId],
		foreignColumns: [matches.id],
		name: "notifications_match_id_fkey"
	}),
	foreignKey({
		columns: [table.messageId],
		foreignColumns: [messages.id],
		name: "notifications_message_id_fkey"
	}),
	foreignKey({
		columns: [table.recipientId],
		foreignColumns: [users.id],
		name: "notifications_recipient_id_fkey"
	}),
	foreignKey({
		columns: [table.swipeId],
		foreignColumns: [swipes.id],
		name: "notifications_swipe_id_fkey"
	}),
	index("notifications_inbox").using("btree", table.recipientId.asc().nullsLast(), table.createdAt.desc().nullsFirst()),
	unique("notifications_message_id_key").on(table.messageId),	unique("notifications_swipe_id_key").on(table.swipeId),]);

export const plusAllowances = pgTable("plus_allowances", {
	id: uuid().defaultRandom().primaryKey(),
	periodId: uuid("period_id").notNull(),
	benefit: text().notNull(),
	startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
	endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
	quantity: integer().notNull(),
}, (table) => [
	foreignKey({
		columns: [table.periodId],
		foreignColumns: [subscriptionPeriods.id],
		name: "plus_allowances_period_id_fkey"
	}),
check("plus_allowances_check", sql`((starts_at < ends_at) AND (quantity >= 0))`),]);

export const preferences = pgTable("preferences", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	minAge: smallint("min_age"),
	maxAge: smallint("max_age"),
	searchCountry: text("search_country"),
	minRankId: integer("min_rank_id"),
	maxRankId: integer("max_rank_id"),
	filterBySchedule: boolean("filter_by_schedule").default(false).notNull(),
	plusFiltersActive: boolean("plus_filters_active").default(false).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.maxRankId],
		foreignColumns: [gameRanks.id],
		name: "preferences_max_rank_id_fkey"
	}),
	foreignKey({
		columns: [table.minRankId],
		foreignColumns: [gameRanks.id],
		name: "preferences_min_rank_id_fkey"
	}),
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "preferences_user_id_fkey"
	}),
	unique("preferences_user_id_key").on(table.userId),check("preferences_check", sql`(min_age <= max_age)`),]);

export const preferredGameChoices = pgTable("preferred_game_choices", {
	id: uuid().defaultRandom().primaryKey(),
	preferenceId: uuid("preference_id").notNull(),
	optionId: integer("option_id").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.optionId],
		foreignColumns: [gameOptions.id],
		name: "preferred_game_choices_option_id_fkey"
	}),
	foreignKey({
		columns: [table.preferenceId],
		foreignColumns: [preferences.id],
		name: "preferred_game_choices_preference_id_fkey"
	}),
	unique("preferred_game_choices_preference_id_option_id_key").on(table.preferenceId, table.optionId),]);

export const preferredGenders = pgTable("preferred_genders", {
	id: uuid().defaultRandom().primaryKey(),
	preferenceId: uuid("preference_id").notNull(),
	gender: text().notNull(),
}, (table) => [
	foreignKey({
		columns: [table.preferenceId],
		foreignColumns: [preferences.id],
		name: "preferred_genders_preference_id_fkey"
	}),
	unique("preferred_genders_preference_id_gender_key").on(table.preferenceId, table.gender),]);

export const preferredRelationshipTypes = pgTable("preferred_relationship_types", {
	id: uuid().defaultRandom().primaryKey(),
	preferenceId: uuid("preference_id").notNull(),
	relationshipType: text("relationship_type").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.preferenceId],
		foreignColumns: [preferences.id],
		name: "preferred_relationship_types_preference_id_fkey"
	}),
	unique("preferred_relationship_types_preference_id_relationship_typ_key").on(table.preferenceId, table.relationshipType),]);

export const profileGameChoices = pgTable("profile_game_choices", {
	id: uuid().defaultRandom().primaryKey(),
	profileId: uuid("profile_id").notNull(),
	optionId: integer("option_id").notNull(),
	position: smallint().notNull(),
}, (table) => [
	foreignKey({
		columns: [table.optionId],
		foreignColumns: [gameOptions.id],
		name: "profile_game_choices_option_id_fkey"
	}),
	foreignKey({
		columns: [table.profileId],
		foreignColumns: [profiles.id],
		name: "profile_game_choices_profile_id_fkey"
	}),
	unique("profile_game_choices_profile_id_option_id_key").on(table.profileId, table.optionId),]);

export const profileImages = pgTable("profile_images", {
	id: uuid().defaultRandom().primaryKey(),
	profileId: uuid("profile_id").notNull(),
	cloudinaryId: text("cloudinary_id").notNull(),
	position: smallint().notNull(),
}, (table) => [
	foreignKey({
		columns: [table.profileId],
		foreignColumns: [profiles.id],
		name: "profile_images_profile_id_fkey"
	}),
	index("images_by_profile").using("btree", table.profileId.asc().nullsLast(), table.position.asc().nullsLast()),
]);

export const profiles = pgTable("profiles", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	displayName: text("display_name"),
	gender: text(),
	countryCode: text("country_code"),
	relationshipType: text("relationship_type"),
	bio: text(),
	avatar: text(),
	currentRankId: integer("current_rank_id"),
	peakRankId: integer("peak_rank_id"),
	server: text(),
	playStyle: text("play_style"),
	discoverStatus: text("discover_status").notNull(),
}, (table) => [
	foreignKey({
		columns: [table.currentRankId],
		foreignColumns: [gameRanks.id],
		name: "profiles_current_rank_id_fkey"
	}),
	foreignKey({
		columns: [table.peakRankId],
		foreignColumns: [gameRanks.id],
		name: "profiles_peak_rank_id_fkey"
	}),
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "profiles_user_id_fkey"
	}),
	unique("profiles_user_id_key").on(table.userId),]);

export const purchases = pgTable("purchases", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	polarId: text("polar_id").notNull(),
	benefit: text().notNull(),
	quantity: integer().notNull(),
	purchasedAt: timestamp("purchased_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "purchases_user_id_fkey"
	}),
	unique("purchases_polar_id_key").on(table.polarId),check("purchases_quantity_check", sql`(quantity > 0)`),]);

export const reportEvidence = pgTable("report_evidence", {
	id: uuid().defaultRandom().primaryKey(),
	reportId: uuid("report_id").notNull(),
	kind: text().notNull(),
	body: text(),
	cloudinaryId: text("cloudinary_id"),
	capturedAt: timestamp("captured_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.reportId],
		foreignColumns: [reports.id],
		name: "report_evidence_report_id_fkey"
	}),
]);

export const reportReasons = pgTable("report_reasons", {
	id: integer().primaryKey().generatedByDefaultAsIdentity(),
	code: text().notNull(),
	label: text().notNull(),
}, (table) => [
	unique("report_reasons_code_key").on(table.code),]);

export const reports = pgTable("reports", {
	id: uuid().defaultRandom().primaryKey(),
	reporterId: uuid("reporter_id").notNull(),
	targetId: uuid("target_id").notNull(),
	moderatorId: uuid("moderator_id"),
	reasonId: integer("reason_id").notNull(),
	comment: text(),
	status: text().notNull(),
	resolution: text(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	resolvedAt: timestamp("resolved_at", { withTimezone: true }),
}, (table) => [
	foreignKey({
		columns: [table.moderatorId],
		foreignColumns: [users.id],
		name: "reports_moderator_id_fkey"
	}),
	foreignKey({
		columns: [table.reasonId],
		foreignColumns: [reportReasons.id],
		name: "reports_reason_id_fkey"
	}),
	foreignKey({
		columns: [table.reporterId],
		foreignColumns: [users.id],
		name: "reports_reporter_id_fkey"
	}),
	foreignKey({
		columns: [table.targetId],
		foreignColumns: [users.id],
		name: "reports_target_id_fkey"
	}),
	index("reports_queue").using("btree", table.status.asc().nullsLast(), table.createdAt.asc().nullsLast()),
]);

export const subscriptionPeriods = pgTable("subscription_periods", {
	id: uuid().defaultRandom().primaryKey(),
	subscriptionId: uuid("subscription_id").notNull(),
	startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
	endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.subscriptionId],
		foreignColumns: [subscriptions.id],
		name: "subscription_periods_subscription_id_fkey"
	}),
	index("periods_by_subscription").using("btree", table.subscriptionId.asc().nullsLast(), table.endsAt.asc().nullsLast()),
check("subscription_periods_check", sql`(starts_at < ends_at)`),]);

export const subscriptions = pgTable("subscriptions", {
	id: uuid().defaultRandom().primaryKey(),
	userId: uuid("user_id").notNull(),
	polarId: text("polar_id").notNull(),
	status: text().notNull(),
	autoRenew: boolean("auto_renew").notNull(),
	restoredDays: integer("restored_days").default(0).notNull(),
}, (table) => [
	foreignKey({
		columns: [table.userId],
		foreignColumns: [users.id],
		name: "subscriptions_user_id_fkey"
	}),
	index("subscriptions_by_user").using("btree", table.userId.asc().nullsLast()),
	unique("subscriptions_polar_id_key").on(table.polarId),]);

export const swipes = pgTable("swipes", {
	id: uuid().defaultRandom().primaryKey(),
	senderId: uuid("sender_id").notNull(),
	recipientId: uuid("recipient_id").notNull(),
	action: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
	cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
	cancelReason: text("cancel_reason"),
	matchId: uuid("match_id"),
	benefitUseId: uuid("benefit_use_id"),
}, (table) => [
	foreignKey({
		columns: [table.benefitUseId],
		foreignColumns: [benefitUses.id],
		name: "swipes_benefit_use_id_fkey"
	}),
	foreignKey({
		columns: [table.matchId],
		foreignColumns: [matches.id],
		name: "swipes_match_id_fkey"
	}),
	foreignKey({
		columns: [table.recipientId],
		foreignColumns: [users.id],
		name: "swipes_recipient_id_fkey"
	}),
	foreignKey({
		columns: [table.senderId],
		foreignColumns: [users.id],
		name: "swipes_sender_id_fkey"
	}),
	index("swipes_received").using("btree", table.recipientId.asc().nullsLast(), table.createdAt.desc().nullsFirst()),
	index("swipes_sent").using("btree", table.senderId.asc().nullsLast(), table.createdAt.desc().nullsFirst()),
	unique("swipes_benefit_use_id_key").on(table.benefitUseId),check("swipes_check", sql`(sender_id <> recipient_id)`),]);

export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey(),
	birthDate: date("birth_date"),
	adultConfirmedAt: timestamp("adult_confirmed_at", { withTimezone: true }),
	timeZone: text("time_zone"),
	role: text().notNull(),
	accountStatus: text("account_status").notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true }),
	deactivatedAt: timestamp("deactivated_at", { withTimezone: true }),
	deleteAt: timestamp("delete_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
});
