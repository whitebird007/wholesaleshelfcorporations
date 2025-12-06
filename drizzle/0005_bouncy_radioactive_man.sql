CREATE TABLE `analysisRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32) NOT NULL,
	`businessType` varchar(255),
	`status` enum('new','in_progress','completed') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `analysisRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `documents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reservationId` int NOT NULL,
	`fileName` varchar(255) NOT NULL,
	`fileUrl` text NOT NULL,
	`fileSize` int,
	`fileType` varchar(100),
	`uploadedBy` varchar(320),
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `documents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `emailTemplateSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`primaryColor` varchar(7) NOT NULL DEFAULT '#5B5FFF',
	`secondaryColor` varchar(7) NOT NULL DEFAULT '#00FF87',
	`accentColor` varchar(7) NOT NULL DEFAULT '#FF6B9D',
	`logoUrl` text,
	`companyName` varchar(255) NOT NULL DEFAULT 'Wholesale Shelf Corporations',
	`supportEmail` varchar(320) NOT NULL DEFAULT 'support@wholesaleshelfcorporations.com',
	`supportPhone` varchar(32) NOT NULL DEFAULT '(555) 123-4567',
	`reservationSubject` varchar(255) NOT NULL DEFAULT 'Your Corporation Reservation Confirmation',
	`reservationGreeting` varchar(500) NOT NULL DEFAULT 'Thank you for reserving a corporation with us!',
	`analysisSubject` varchar(255) NOT NULL DEFAULT 'Free Analysis Request Received',
	`analysisGreeting` varchar(500) NOT NULL DEFAULT 'Thank you for your interest in our services!',
	`followUp24hSubject` varchar(255) NOT NULL DEFAULT 'Following Up on Your Analysis Request',
	`followUp48hSubject` varchar(255) NOT NULL DEFAULT 'Final Reminder: Your Free Analysis Awaits',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `emailTemplateSettings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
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
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reservationId` int,
	`senderEmail` varchar(320) NOT NULL,
	`senderName` varchar(255),
	`senderRole` enum('customer','admin') NOT NULL,
	`message` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`readAt` timestamp,
	CONSTRAINT `messages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reservations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`corporationId` varchar(64) NOT NULL,
	`corporationName` varchar(255) NOT NULL,
	`state` varchar(64) NOT NULL,
	`age` int NOT NULL,
	`fundingCapacity` int NOT NULL,
	`price` int NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`customerPhone` varchar(32) NOT NULL,
	`status` enum('pending','contacted','completed','cancelled') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reservations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`loginMethod` varchar(64),
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
