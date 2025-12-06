ALTER TABLE `salesReps` ADD `slug` varchar(100);--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD `bookingSource` varchar(255);--> statement-breakpoint
ALTER TABLE `salesReps` ADD CONSTRAINT `salesReps_slug_unique` UNIQUE(`slug`);