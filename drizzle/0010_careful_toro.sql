CREATE TABLE `appointmentReminders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`appointmentId` int NOT NULL,
	`reminderType` enum('24_hour','1_hour','instant_notification') NOT NULL,
	`recipientType` enum('customer','sales_rep','admin') NOT NULL,
	`recipientEmail` varchar(320),
	`recipientPhone` varchar(32),
	`scheduledFor` datetime NOT NULL,
	`sentAt` datetime,
	`status` enum('pending','sent','failed') NOT NULL DEFAULT 'pending',
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `appointmentReminders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `googleIntegrationSettings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`googleCalendarEnabled` int NOT NULL DEFAULT 0,
	`googleMeetEnabled` int NOT NULL DEFAULT 0,
	`googleClientId` text,
	`googleClientSecret` text,
	`googleRefreshToken` text,
	`googleAccessToken` text,
	`googleTokenExpiry` datetime,
	`defaultCalendarId` varchar(500) DEFAULT 'primary',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `googleIntegrationSettings_id` PRIMARY KEY(`id`)
);
