CREATE TABLE `leaderboardStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`salesRepId` int NOT NULL,
	`salesRepName` varchar(255) NOT NULL,
	`period` enum('monthly','quarterly','yearly','all_time') NOT NULL,
	`periodStart` date NOT NULL,
	`periodEnd` date NOT NULL,
	`bookingsCount` int NOT NULL DEFAULT 0,
	`completedBookings` int NOT NULL DEFAULT 0,
	`totalRevenue` int NOT NULL DEFAULT 0,
	`avgSatisfactionScore` int NOT NULL DEFAULT 0,
	`totalCommissionEarned` int NOT NULL DEFAULT 0,
	`overallRank` int,
	`bookingsRank` int,
	`revenueRank` int,
	`satisfactionRank` int,
	`calculatedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `leaderboardStats_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `loyaltyCustomers` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`customerPhone` varchar(20),
	`points` int NOT NULL DEFAULT 0,
	`tier` enum('bronze','silver','gold','platinum') NOT NULL DEFAULT 'bronze',
	`referralCode` varchar(20) NOT NULL,
	`totalPurchases` int NOT NULL DEFAULT 0,
	`totalSpent` int NOT NULL DEFAULT 0,
	`firstPurchaseDate` date,
	`lastPurchaseDate` date,
	`lastAnniversaryEmailSent` date,
	`isActive` int NOT NULL DEFAULT 1,
	`joinedAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `loyaltyCustomers_id` PRIMARY KEY(`id`),
	CONSTRAINT `loyaltyCustomers_customerEmail_unique` UNIQUE(`customerEmail`),
	CONSTRAINT `loyaltyCustomers_referralCode_unique` UNIQUE(`referralCode`)
);
--> statement-breakpoint
CREATE TABLE `loyaltyRewards` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`rewardType` enum('discount','free_service','points_bonus','anniversary_special') NOT NULL,
	`discountCode` varchar(50),
	`discountPercentage` int NOT NULL DEFAULT 0,
	`discountAmount` int NOT NULL DEFAULT 0,
	`pointsAwarded` int NOT NULL DEFAULT 0,
	`validFrom` date NOT NULL,
	`validUntil` date NOT NULL,
	`isUsed` int NOT NULL DEFAULT 0,
	`usedAt` timestamp,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `loyaltyRewards_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `referrals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`referrerId` int NOT NULL,
	`referrerEmail` varchar(320) NOT NULL,
	`referrerName` varchar(255) NOT NULL,
	`referredCustomerEmail` varchar(320) NOT NULL,
	`referredCustomerName` varchar(255) NOT NULL,
	`referralCode` varchar(20) NOT NULL,
	`status` enum('pending','completed','rewarded') NOT NULL DEFAULT 'pending',
	`bonusPoints` int NOT NULL DEFAULT 0,
	`bonusAmount` int NOT NULL DEFAULT 0,
	`rewardedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `referrals_id` PRIMARY KEY(`id`)
);
