CREATE TABLE `smsTemplates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`templateName` varchar(255) NOT NULL,
	`industry` enum('real_estate','consulting','retail','general') NOT NULL,
	`category` enum('welcome','followup','winback','promotion','reminder') NOT NULL,
	`messageTemplate` text NOT NULL,
	`description` text,
	`isPrebuilt` int NOT NULL DEFAULT 0,
	`usageCount` int NOT NULL DEFAULT 0,
	`performanceScore` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `smsTemplates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `strategyCallAppointments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`customerPhone` varchar(32) NOT NULL,
	`companyName` varchar(255),
	`appointmentDate` datetime NOT NULL,
	`duration` int NOT NULL DEFAULT 30,
	`timezone` varchar(100) NOT NULL DEFAULT 'America/New_York',
	`status` enum('scheduled','confirmed','completed','cancelled','no_show') NOT NULL DEFAULT 'scheduled',
	`customerNotes` text,
	`adminNotes` text,
	`reminderSent` int NOT NULL DEFAULT 0,
	`reminderSentAt` timestamp,
	`meetingLink` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `strategyCallAppointments_id` PRIMARY KEY(`id`)
);
