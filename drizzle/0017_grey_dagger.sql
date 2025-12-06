CREATE TABLE `loyaltyRules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`ruleType` enum('appointment_completed','referral_join','referral_purchase','tier_upgrade','birthday','anniversary','manual_adjustment') NOT NULL,
	`pointsAwarded` int NOT NULL,
	`description` varchar(500) NOT NULL,
	`isActive` int NOT NULL DEFAULT 1,
	`multiplier` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loyaltyRules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loyaltyTiers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`tierName` varchar(100) NOT NULL,
	`tierLevel` int NOT NULL,
	`minPoints` int NOT NULL,
	`maxPoints` int,
	`discountPercentage` int NOT NULL DEFAULT 0,
	`pointsMultiplier` int NOT NULL DEFAULT 1,
	`benefits` text,
	`isActive` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loyaltyTiers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pointTransactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`ruleId` int,
	`transactionType` enum('earned','redeemed','expired','adjusted','referral_bonus') NOT NULL,
	`pointsAmount` int NOT NULL,
	`balanceBefore` int NOT NULL DEFAULT 0,
	`balanceAfter` int NOT NULL DEFAULT 0,
	`referenceId` varchar(100),
	`referenceType` varchar(50),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `pointTransactions_id` PRIMARY KEY(`id`)
);
