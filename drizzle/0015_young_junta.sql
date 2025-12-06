ALTER TABLE `strategyCallAppointments` ADD `rescheduleToken` varchar(255);--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD `cancelToken` varchar(255);--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD `tokenExpiresAt` timestamp;--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD CONSTRAINT `strategyCallAppointments_rescheduleToken_unique` UNIQUE(`rescheduleToken`);--> statement-breakpoint
ALTER TABLE `strategyCallAppointments` ADD CONSTRAINT `strategyCallAppointments_cancelToken_unique` UNIQUE(`cancelToken`);