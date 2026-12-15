CREATE TABLE `sharedProfiles` (
	`userId` text PRIMARY KEY NOT NULL,
	`username` text NOT NULL,
	`selection` text NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`revision` text NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `sharedProfiles_username_unique` ON `sharedProfiles` (`username`);