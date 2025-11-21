CREATE TABLE `bookingLinkClicks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`salesRepId` int NOT NULL,
	`clickedAt` timestamp NOT NULL DEFAULT (now()),
	`referrerUrl` varchar(500),
	`userAgent` varchar(500),
	`ipAddress` varchar(45),
	`sessionId` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `bookingLinkClicks_id` PRIMARY KEY(`id`)
);
