CREATE TABLE `creator_waitlist` (
 `id` text PRIMARY KEY NOT NULL,
 `email` text NOT NULL,
 `craft` text NOT NULL,
 `portfolio` text,
 `created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `creator_waitlist_email` ON `creator_waitlist` (`email`);
