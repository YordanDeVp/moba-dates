import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
	appeals: {
		user: r.one.users({
			from: r.appeals.userId,
			to: r.users.id
		}),
	},
	users: {
		appeals: r.many.appeals(),
		authIdentities: r.many.authIdentities(),
		blocksBlockedId: r.many.blocks({
			alias: "blocks_blockedId_users_id"
		}),
		blocksBlockerId: r.many.blocks({
			alias: "blocks_blockerId_users_id"
		}),
		dailyLikePeriods: r.many.dailyLikePeriods(),
		matchesUserAId: r.many.matches({
			alias: "matches_userAId_users_id"
		}),
		matchesUserBId: r.many.matches({
			alias: "matches_userBId_users_id"
		}),
		conversationsViaMessages: r.many.conversations({
			from: r.users.id.through(r.messages.authorId),
			to: r.conversations.id.through(r.messages.conversationId),
			alias: "users_id_conversations_id_via_messages"
		}),
		messages: r.many.messages(),
		conversationsViaModeratorAccessLog: r.many.conversations({
			alias: "conversations_id_users_id_via_moderatorAccessLog"
		}),
		moderatorAccessLogs: r.many.moderatorAccessLog(),
		notifications: r.many.notifications(),
		preferences: r.one.preferences(),
		profiles: r.one.profiles(),
		purchases: r.many.purchases(),
		reportsModeratorId: r.many.reports({
			alias: "reports_moderatorId_users_id"
		}),
		reportsReporterId: r.many.reports({
			alias: "reports_reporterId_users_id"
		}),
		reportsTargetId: r.many.reports({
			alias: "reports_targetId_users_id"
		}),
		subscriptions: r.many.subscriptions(),
		swipesRecipientId: r.many.swipes({
			alias: "swipes_recipientId_users_id"
		}),
		swipesSenderId: r.many.swipes({
			alias: "swipes_senderId_users_id"
		}),
	},
	authIdentities: {
		user: r.one.users({
			from: r.authIdentities.userId,
			to: r.users.id
		}),
	},
	availability: {
		profile: r.one.profiles({
			from: r.availability.profileId,
			to: r.profiles.id
		}),
	},
	profiles: {
		availabilities: r.many.availability(),
		gameOptions: r.many.gameOptions(),
		profileGameChoices: r.many.profileGameChoices(),
		profileImages: r.many.profileImages(),
		gameRankCurrentRankId: r.one.gameRanks({
			from: r.profiles.currentRankId,
			to: r.gameRanks.id,
			alias: "profiles_currentRankId_gameRanks_id"
		}),
		gameRankPeakRankId: r.one.gameRanks({
			from: r.profiles.peakRankId,
			to: r.gameRanks.id,
			alias: "profiles_peakRankId_gameRanks_id"
		}),
		user: r.one.users({
			from: r.profiles.userId,
			to: r.users.id
		}),
	},
	plusAllowances: {
		purchases: r.many.purchases({
			from: r.plusAllowances.id.through(r.benefitUses.allowanceId),
			to: r.purchases.id.through(r.benefitUses.purchaseId)
		}),
		benefitUses: r.many.benefitUses(),
		subscriptionPeriod: r.one.subscriptionPeriods({
			from: r.plusAllowances.periodId,
			to: r.subscriptionPeriods.id
		}),
	},
	purchases: {
		plusAllowances: r.many.plusAllowances(),
		benefitUses: r.many.benefitUses(),
		user: r.one.users({
			from: r.purchases.userId,
			to: r.users.id
		}),
	},
	benefitUses: {
		plusAllowance: r.one.plusAllowances({
			from: r.benefitUses.allowanceId,
			to: r.plusAllowances.id
		}),
		purchase: r.one.purchases({
			from: r.benefitUses.purchaseId,
			to: r.purchases.id
		}),
		swipes: r.one.swipes(),
	},
	blocks: {
		userBlockedId: r.one.users({
			from: r.blocks.blockedId,
			to: r.users.id,
			alias: "blocks_blockedId_users_id"
		}),
		userBlockerId: r.one.users({
			from: r.blocks.blockerId,
			to: r.users.id,
			alias: "blocks_blockerId_users_id"
		}),
	},
	conversations: {
		match: r.one.matches({
			from: r.conversations.matchId,
			to: r.matches.id
		}),
		usersViaMessages: r.many.users({
			alias: "users_id_conversations_id_via_messages"
		}),
		messages: r.many.messages(),
		usersViaModeratorAccessLog: r.many.users({
			from: r.conversations.id.through(r.moderatorAccessLog.conversationId),
			to: r.users.id.through(r.moderatorAccessLog.moderatorId),
			alias: "conversations_id_users_id_via_moderatorAccessLog"
		}),
		moderatorAccessLogs: r.many.moderatorAccessLog(),
	},
	matches: {
		conversations: r.one.conversations(),
		userUserAId: r.one.users({
			from: r.matches.userAId,
			to: r.users.id,
			alias: "matches_userAId_users_id"
		}),
		userUserBId: r.one.users({
			from: r.matches.userBId,
			to: r.users.id,
			alias: "matches_userBId_users_id"
		}),
		notifications: r.many.notifications(),
		swipes: r.many.swipes(),
	},
	dailyLikePeriods: {
		user: r.one.users({
			from: r.dailyLikePeriods.userId,
			to: r.users.id
		}),
	},
	heroClasses: {
		gameOptionClassId: r.one.gameOptions({
			from: r.heroClasses.classId,
			to: r.gameOptions.id,
			alias: "heroClasses_classId_gameOptions_id"
		}),
		gameOptionHeroId: r.one.gameOptions({
			from: r.heroClasses.heroId,
			to: r.gameOptions.id,
			alias: "heroClasses_heroId_gameOptions_id"
		}),
	},
	gameOptions: {
		heroClassesClassId: r.many.heroClasses({
			alias: "heroClasses_classId_gameOptions_id"
		}),
		heroClassesHeroId: r.many.heroClasses({
			alias: "heroClasses_heroId_gameOptions_id"
		}),
		preferences: r.many.preferences({
			from: r.gameOptions.id.through(r.preferredGameChoices.optionId),
			to: r.preferences.id.through(r.preferredGameChoices.preferenceId)
		}),
		preferredGameChoices: r.many.preferredGameChoices(),
		profiles: r.many.profiles({
			from: r.gameOptions.id.through(r.profileGameChoices.optionId),
			to: r.profiles.id.through(r.profileGameChoices.profileId)
		}),
		profileGameChoices: r.many.profileGameChoices(),
	},
	messages: {
		user: r.one.users({
			from: r.messages.authorId,
			to: r.users.id
		}),
		conversation: r.one.conversations({
			from: r.messages.conversationId,
			to: r.conversations.id
		}),
		notifications: r.one.notifications(),
	},
	moderatorAccessLog: {
		conversation: r.one.conversations({
			from: r.moderatorAccessLog.conversationId,
			to: r.conversations.id
		}),
		user: r.one.users({
			from: r.moderatorAccessLog.moderatorId,
			to: r.users.id
		}),
	},
	notifications: {
		match: r.one.matches({
			from: r.notifications.matchId,
			to: r.matches.id
		}),
		message: r.one.messages({
			from: r.notifications.messageId,
			to: r.messages.id
		}),
		user: r.one.users({
			from: r.notifications.recipientId,
			to: r.users.id
		}),
		swipe: r.one.swipes({
			from: r.notifications.swipeId,
			to: r.swipes.id
		}),
	},
	swipes: {
		notifications: r.one.notifications(),
		benefitus: r.one.benefitUses({
			from: r.swipes.benefitUseId,
			to: r.benefitUses.id
		}),
		match: r.one.matches({
			from: r.swipes.matchId,
			to: r.matches.id
		}),
		userRecipientId: r.one.users({
			from: r.swipes.recipientId,
			to: r.users.id,
			alias: "swipes_recipientId_users_id"
		}),
		userSenderId: r.one.users({
			from: r.swipes.senderId,
			to: r.users.id,
			alias: "swipes_senderId_users_id"
		}),
	},
	subscriptionPeriods: {
		plusAllowances: r.many.plusAllowances(),
		subscription: r.one.subscriptions({
			from: r.subscriptionPeriods.subscriptionId,
			to: r.subscriptions.id
		}),
	},
	preferences: {
		gameRankMaxRankId: r.one.gameRanks({
			from: r.preferences.maxRankId,
			to: r.gameRanks.id,
			alias: "preferences_maxRankId_gameRanks_id"
		}),
		gameRankMinRankId: r.one.gameRanks({
			from: r.preferences.minRankId,
			to: r.gameRanks.id,
			alias: "preferences_minRankId_gameRanks_id"
		}),
		user: r.one.users({
			from: r.preferences.userId,
			to: r.users.id
		}),
		gameOptions: r.many.gameOptions(),
		preferredGameChoices: r.many.preferredGameChoices(),
		preferredGenders: r.many.preferredGenders(),
		preferredRelationshipTypes: r.many.preferredRelationshipTypes(),
	},
	gameRanks: {
		preferencesMaxRankId: r.many.preferences({
			alias: "preferences_maxRankId_gameRanks_id"
		}),
		preferencesMinRankId: r.many.preferences({
			alias: "preferences_minRankId_gameRanks_id"
		}),
		profilesCurrentRankId: r.many.profiles({
			alias: "profiles_currentRankId_gameRanks_id"
		}),
		profilesPeakRankId: r.many.profiles({
			alias: "profiles_peakRankId_gameRanks_id"
		}),
	},
	preferredGameChoices: {
		gameOption: r.one.gameOptions({
			from: r.preferredGameChoices.optionId,
			to: r.gameOptions.id
		}),
		preference: r.one.preferences({
			from: r.preferredGameChoices.preferenceId,
			to: r.preferences.id
		}),
	},
	preferredGenders: {
		preference: r.one.preferences({
			from: r.preferredGenders.preferenceId,
			to: r.preferences.id
		}),
	},
	preferredRelationshipTypes: {
		preference: r.one.preferences({
			from: r.preferredRelationshipTypes.preferenceId,
			to: r.preferences.id
		}),
	},
	profileGameChoices: {
		gameOption: r.one.gameOptions({
			from: r.profileGameChoices.optionId,
			to: r.gameOptions.id
		}),
		profile: r.one.profiles({
			from: r.profileGameChoices.profileId,
			to: r.profiles.id
		}),
	},
	profileImages: {
		profile: r.one.profiles({
			from: r.profileImages.profileId,
			to: r.profiles.id
		}),
	},
	reportEvidence: {
		report: r.one.reports({
			from: r.reportEvidence.reportId,
			to: r.reports.id
		}),
	},
	reports: {
		reportEvidences: r.many.reportEvidence(),
		userModeratorId: r.one.users({
			from: r.reports.moderatorId,
			to: r.users.id,
			alias: "reports_moderatorId_users_id"
		}),
		reportReason: r.one.reportReasons({
			from: r.reports.reasonId,
			to: r.reportReasons.id
		}),
		userReporterId: r.one.users({
			from: r.reports.reporterId,
			to: r.users.id,
			alias: "reports_reporterId_users_id"
		}),
		userTargetId: r.one.users({
			from: r.reports.targetId,
			to: r.users.id,
			alias: "reports_targetId_users_id"
		}),
	},
	reportReasons: {
		reports: r.many.reports(),
	},
	subscriptions: {
		subscriptionPeriods: r.many.subscriptionPeriods(),
		user: r.one.users({
			from: r.subscriptions.userId,
			to: r.users.id
		}),
	},
}))