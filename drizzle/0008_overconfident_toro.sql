CREATE TABLE `campaignMessageVariants` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignType` enum('7day_followup','30day_engagement','custom') NOT NULL,
	`variantName` varchar(100) NOT NULL,
	`messageTemplate` text NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`timesSent` int NOT NULL DEFAULT 0,
	`responsesReceived` int NOT NULL DEFAULT 0,
	`positiveResponses` int NOT NULL DEFAULT 0,
	`responseRate` int NOT NULL DEFAULT 0,
	`conversionRate` int NOT NULL DEFAULT 0,
	`createdBy` varchar(320),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `campaignMessageVariants_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `smsCampaignFeedback` (
	`id` int AUTO_INCREMENT NOT NULL,
	`campaignId` int,
	`customerPhone` varchar(32) NOT NULL,
	`customerName` varchar(255),
	`responseText` text NOT NULL,
	`sentiment` enum('positive','neutral','negative','unknown') NOT NULL DEFAULT 'unknown',
	`requiresFollowUp` int NOT NULL DEFAULT 0,
	`twilioMessageSid` varchar(100),
	`receivedAt` timestamp NOT NULL DEFAULT (now()),
	`adminNotes` text,
	`followedUpAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `smsCampaignFeedback_id` PRIMARY KEY(`id`)
);
