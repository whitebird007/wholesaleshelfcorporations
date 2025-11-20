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
	`reservationGreeting` text NOT NULL DEFAULT ('Thank you for reserving a corporation with us!'),
	`analysisSubject` varchar(255) NOT NULL DEFAULT 'Free Analysis Request Received',
	`analysisGreeting` text NOT NULL DEFAULT ('Thank you for your interest in our services!'),
	`followUp24hSubject` varchar(255) NOT NULL DEFAULT 'Following Up on Your Analysis Request',
	`followUp48hSubject` varchar(255) NOT NULL DEFAULT 'Final Reminder: Your Free Analysis Awaits',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `emailTemplateSettings_id` PRIMARY KEY(`id`)
);
