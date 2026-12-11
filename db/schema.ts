import {sqliteTable,text,integer,index,uniqueIndex} from 'drizzle-orm/sqlite-core';
export const creatorWaitlist=sqliteTable('creator_waitlist',{
  id:text('id').primaryKey(),email:text('email').notNull(),craft:text('craft').notNull(),portfolio:text('portfolio'),createdAt:integer('created_at').notNull(),
},t=>[uniqueIndex('creator_waitlist_email').on(t.email)]);

// Identity IDs must come from a verified server-side authentication provider.
export const members=sqliteTable('members',{
  id:text('id').primaryKey(),name:text('name').notNull(),email:text('email').notNull(),passwordHash:text('password_hash'),role:text('role',{enum:['customer','creator','admin']}).notNull().default('customer'),avatarUrl:text('avatar_url'),googleId:text('google_id'),createdAt:integer('created_at').notNull(),updatedAt:integer('updated_at').notNull(),
},t=>[uniqueIndex('members_email').on(t.email),uniqueIndex('members_google_id').on(t.googleId)]);
export const sessions=sqliteTable('sessions',{
  id:text('id').primaryKey(),memberId:text('member_id').notNull().references(()=>members.id),tokenHash:text('token_hash').notNull(),expiresAt:integer('expires_at').notNull(),createdAt:integer('created_at').notNull(),lastSeenAt:integer('last_seen_at').notNull(),
},t=>[uniqueIndex('sessions_token_hash').on(t.tokenHash),index('sessions_member').on(t.memberId)]);
export const creatorProfiles=sqliteTable('creator_profiles',{
  memberId:text('member_id').primaryKey().references(()=>members.id),
  category:text('category',{enum:['writing','photo','design','video']}).notNull(),
  bio:text('bio').notNull(),style:text('style').notNull(),portfolio:text('portfolio'),
  priceCents:integer('price_cents').notNull(),currency:text('currency').notNull().default('USD'),
  published:integer('published',{mode:'boolean'}).notNull().default(false),updatedAt:integer('updated_at').notNull(),
});
export const orders=sqliteTable('orders',{
  id:text('id').primaryKey(),customerId:text('customer_id').notNull().references(()=>members.id),
  creatorId:text('creator_id').references(()=>members.id),title:text('title').notNull(),description:text('description').notNull(),
  category:text('category',{enum:['writing','photo','design','video']}).notNull(),vibe:text('vibe').notNull(),
  budgetCents:integer('budget_cents').notNull(),currency:text('currency').notNull().default('USD'),
  status:text('status',{enum:['draft','requested','accepted','declined','delivered','revision_requested','completed','cancelled']}).notNull().default('draft'),
  version:integer('version').notNull().default(1),createdAt:integer('created_at').notNull(),updatedAt:integer('updated_at').notNull(),
},t=>[index('orders_customer').on(t.customerId,t.updatedAt),index('orders_creator').on(t.creatorId,t.updatedAt)]);
export const messages=sqliteTable('messages',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),
  senderId:text('sender_id').notNull().references(()=>members.id),body:text('body').notNull(),createdAt:integer('created_at').notNull(),
},t=>[index('messages_order').on(t.orderId,t.createdAt)]);
export const deliveries=sqliteTable('deliveries',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),
  creatorId:text('creator_id').notNull().references(()=>members.id),note:text('note').notNull(),createdAt:integer('created_at').notNull(),
});
export const payments=sqliteTable('payments',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),provider:text('provider').notNull(),providerPaymentId:text('provider_payment_id'),idempotencyKey:text('idempotency_key').notNull(),amountCents:integer('amount_cents').notNull(),currency:text('currency').notNull().default('USD'),status:text('status',{enum:['pending','paid','failed','refunded']}).notNull().default('pending'),createdAt:integer('created_at').notNull(),updatedAt:integer('updated_at').notNull(),
},t=>[uniqueIndex('payments_idempotency').on(t.idempotencyKey),uniqueIndex('payments_provider_id').on(t.providerPaymentId),index('payments_order').on(t.orderId,t.createdAt)]);
export const ratings=sqliteTable('ratings',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),customerId:text('customer_id').notNull().references(()=>members.id),creatorId:text('creator_id').notNull().references(()=>members.id),score:integer('score').notNull(),note:text('note').notNull().default(''),createdAt:integer('created_at').notNull(),
},t=>[uniqueIndex('ratings_order').on(t.orderId),index('ratings_creator').on(t.creatorId,t.createdAt)]);
export const revisions=sqliteTable('revisions',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),
  deliveryId:text('delivery_id').references(()=>deliveries.id),requestedBy:text('requested_by').notNull().references(()=>members.id),
  note:text('note').notNull(),status:text('status',{enum:['requested','addressed','cancelled']}).notNull().default('requested'),
  createdAt:integer('created_at').notNull(),resolvedAt:integer('resolved_at'),
},t=>[index('revisions_order').on(t.orderId,t.createdAt)]);
export const files=sqliteTable('files',{
  id:text('id').primaryKey(),orderId:text('order_id').notNull().references(()=>orders.id),
  ownerId:text('owner_id').notNull().references(()=>members.id),deliveryId:text('delivery_id').references(()=>deliveries.id),
  objectKey:text('object_key').notNull(),name:text('name').notNull(),mimeType:text('mime_type').notNull(),sizeBytes:integer('size_bytes').notNull(),createdAt:integer('created_at').notNull(),
},t=>[uniqueIndex('files_object_key').on(t.objectKey)]);
export const savedCreators=sqliteTable('saved_creators',{
  id:text('id').primaryKey(),customerId:text('customer_id').notNull().references(()=>members.id),creatorId:text('creator_id').notNull().references(()=>members.id),
},t=>[uniqueIndex('saved_creator_pair').on(t.customerId,t.creatorId)]);
