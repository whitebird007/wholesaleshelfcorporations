CREATE TABLE `followUpEmails` (
	`id` int AUTO_INCREMENT NOT NULL,
	`analysisRequestId` int NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`followUpType` enum('24h','48h') NOT NULL,
	`scheduledFor` timestamp NOT NULL,
	`status` enum('pending','sent','cancelled') NOT NULL DEFAULT 'pending',
	`sentAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `followUpEmails_id` PRIMARY KEY(`id`)
);
