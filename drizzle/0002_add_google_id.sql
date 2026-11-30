ALTER TABLE `members` ADD `google_id` text;--> statement-breakpoint
CREATE UNIQUE INDEX `members_google_id` ON `members` (`google_id`);
