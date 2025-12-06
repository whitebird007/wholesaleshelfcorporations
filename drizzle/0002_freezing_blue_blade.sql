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
