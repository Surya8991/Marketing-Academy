CREATE TABLE `guestSubscribers` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`requestedAt` integer NOT NULL,
	`confirmationHash` text,
	`confirmedAt` integer,
	`lastIssue` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `guestSubscribers_email_unique` ON `guestSubscribers` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `guestSubscribers_confirmationHash_unique` ON `guestSubscribers` (`confirmationHash`);