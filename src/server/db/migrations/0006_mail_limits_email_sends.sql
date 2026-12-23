CREATE TABLE `emailSends` (
	`userId` text NOT NULL,
	`category` text NOT NULL,
	`issue` text NOT NULL,
	PRIMARY KEY(`userId`, `category`),
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `rateLimits` (
	`key` text PRIMARY KEY NOT NULL,
	`count` integer NOT NULL,
	`resetAt` integer NOT NULL
);
