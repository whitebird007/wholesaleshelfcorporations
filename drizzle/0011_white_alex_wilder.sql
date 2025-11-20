CREATE TABLE `availabilitySlots` (
	`id` int AUTO_INCREMENT NOT NULL,
	`dayOfWeek` int NOT NULL,
	`startTime` varchar(5) NOT NULL,
	`endTime` varchar(5) NOT NULL,
	`isAvailable` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `availabilitySlots_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `blockedTimeSlots` (
	`id` int AUTO_INCREMENT NOT NULL,
	`blockedDate` datetime NOT NULL,
	`startTime` varchar(5) NOT NULL,
	`endTime` varchar(5) NOT NULL,
	`reason` text,
	`createdBy` varchar(320),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `blockedTimeSlots_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `followUpWorkflows` (
	`id` int AUTO_INCREMENT NOT NULL,
	`appointmentId` int NOT NULL,
	`customerEmail` varchar(320) NOT NULL,
	`customerName` varchar(255) NOT NULL,
	`workflowType` enum('thank_you','feedback_survey','next_steps_proposal') NOT NULL,
	`scheduledFor` datetime NOT NULL,
	`status` enum('pending','sent','failed','cancelled') NOT NULL DEFAULT 'pending',
	`sentAt` datetime,
	`errorMessage` text,
	`emailOpened` int NOT NULL DEFAULT 0,
	`emailOpenedAt` timestamp,
	`responseReceived` int NOT NULL DEFAULT 0,
	`responseReceivedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `followUpWorkflows_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `salesReps` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(32),
	`status` enum('active','inactive') NOT NULL DEFAULT 'active',
	`appointmentsHandled` int NOT NULL DEFAULT 0,
	`appointmentsCompleted` int NOT NULL DEFAULT 0,
	`conversionRate` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `salesReps_id` PRIMARY KEY(`id`),
	CONSTRAINT `salesReps_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD `assignedSalesRepId` int;