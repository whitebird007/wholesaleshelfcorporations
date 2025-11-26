import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, datetime, date } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Corporation reservations table
 * Stores customer reservation requests for aged shelf corporations
 */
export const reservations = mysqlTable("reservations", {
  id: int("id").autoincrement().primaryKey(),
  
  // Corporation details
  corporationId: varchar("corporationId", { length: 64 }).notNull(),
  corporationName: varchar("corporationName", { length: 255 }).notNull(),
  state: varchar("state", { length: 64 }).notNull(),
  age: int("age").notNull(),
  fundingCapacity: int("fundingCapacity").notNull(),
  price: int("price").notNull(),
  
  // Customer information
  customerName: varchar("customerName", { length: 255 }).notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerPhone: varchar("customerPhone", { length: 32 }).notNull(),
  
  // Status tracking
  status: mysqlEnum("status", ["pending", "contacted", "completed", "cancelled"]).default("pending").notNull(),
  
  // SMS preferences
  smsNotificationsEnabled: boolean("smsNotificationsEnabled").default(true),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Reservation = typeof reservations.$inferSelect;
export type InsertReservation = typeof reservations.$inferInsert;

/**
 * Free analysis form submissions table
 * Stores customer inquiries from the free analysis form
 */
export const analysisRequests = mysqlTable("analysisRequests", {
  id: int("id").autoincrement().primaryKey(),
  
  // Customer information
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }).notNull(),
  businessType: varchar("businessType", { length: 255 }),
  
  // Status tracking
  status: mysqlEnum("status", ["new", "in_progress", "completed"]).default("new").notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AnalysisRequest = typeof analysisRequests.$inferSelect;
export type InsertAnalysisRequest = typeof analysisRequests.$inferInsert;

/**
 * Messages table for customer-admin communication
 * Stores messages between customers and admin team
 */
export const messages = mysqlTable("messages", {
  id: int("id").autoincrement().primaryKey(),
  
  // Message details
  reservationId: int("reservationId"),
  senderEmail: varchar("senderEmail", { length: 320 }).notNull(),
  senderName: varchar("senderName", { length: 255 }),
  senderRole: mysqlEnum("senderRole", ["customer", "admin"]).notNull(),
  message: text("message").notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  readAt: timestamp("readAt"),
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = typeof messages.$inferInsert;

/**
 * Follow-up emails table for automated email reminders
 * Tracks scheduled follow-up emails for analysis requests
 */
export const followUpEmails = mysqlTable("followUpEmails", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to analysis request
  analysisRequestId: int("analysisRequestId").notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  
  // Follow-up details
  followUpType: mysqlEnum("followUpType", ["24h", "48h"]).notNull(),
  scheduledFor: timestamp("scheduledFor").notNull(),
  status: mysqlEnum("status", ["pending", "sent", "cancelled"]).default("pending").notNull(),
  sentAt: timestamp("sentAt"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type FollowUpEmail = typeof followUpEmails.$inferSelect;
export type InsertFollowUpEmail = typeof followUpEmails.$inferInsert;

/**
 * Documents table for reservation-related files
 * Stores uploaded documents (contracts, certificates, etc.)
 */
export const documents = mysqlTable("documents", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to reservation
  reservationId: int("reservationId").notNull(),
  
  // File details
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileUrl: text("fileUrl").notNull(),
  fileSize: int("fileSize"), // in bytes
  fileType: varchar("fileType", { length: 100 }), // MIME type
  
  // Metadata
  uploadedBy: varchar("uploadedBy", { length: 320 }), // admin email
  description: text("description"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Document = typeof documents.$inferSelect;
export type InsertDocument = typeof documents.$inferInsert;

/**
 * Email template settings table
 * Stores customization preferences for automated email templates
 */
export const emailTemplateSettings = mysqlTable("emailTemplateSettings", {
  id: int("id").autoincrement().primaryKey(),
  
  // Brand colors for email templates
  primaryColor: varchar("primaryColor", { length: 7 }).default("#5B5FFF").notNull(), // Hex color
  secondaryColor: varchar("secondaryColor", { length: 7 }).default("#00FF87").notNull(),
  accentColor: varchar("accentColor", { length: 7 }).default("#FF6B9D").notNull(),
  
  // Logo configuration
  logoUrl: text("logoUrl"),
  
  // Email content customization
  companyName: varchar("companyName", { length: 255 }).default("Wholesale Shelf Corporations").notNull(),
  supportEmail: varchar("supportEmail", { length: 320 }).default("support@wholesaleshelfcorporations.com").notNull(),
  supportPhone: varchar("supportPhone", { length: 32 }).default("(555) 123-4567").notNull(),
  
  // Custom text for different email types
  reservationSubject: varchar("reservationSubject", { length: 255 }).default("Your Corporation Reservation Confirmation").notNull(),
  reservationGreeting: varchar("reservationGreeting", { length: 500 }).default("Thank you for reserving a corporation with us!").notNull(),
  
  analysisSubject: varchar("analysisSubject", { length: 255 }).default("Free Analysis Request Received").notNull(),
  analysisGreeting: varchar("analysisGreeting", { length: 500 }).default("Thank you for your interest in our services!").notNull(),
  
  followUp24hSubject: varchar("followUp24hSubject", { length: 255 }).default("Following Up on Your Analysis Request").notNull(),
  followUp48hSubject: varchar("followUp48hSubject", { length: 255 }).default("Final Reminder: Your Free Analysis Awaits").notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EmailTemplateSetting = typeof emailTemplateSettings.$inferSelect;
export type InsertEmailTemplateSetting = typeof emailTemplateSettings.$inferInsert;

/**
 * SMS Follow-up Campaigns table
 * Stores automated SMS campaigns for customer engagement
 */
export const smsFollowUpCampaigns = mysqlTable("smsFollowUpCampaigns", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to reservation
  reservationId: int("reservationId").notNull(),
  customerPhone: varchar("customerPhone", { length: 32 }).notNull(),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  
  // Campaign details
  campaignType: mysqlEnum("campaignType", ["7day_followup", "30day_engagement", "custom"]).notNull(),
  messageTemplate: text("messageTemplate").notNull(),
  scheduledFor: timestamp("scheduledFor").notNull(),
  
  // Status tracking
  status: mysqlEnum("status", ["pending", "sent", "failed", "cancelled"]).default("pending").notNull(),
  sentAt: timestamp("sentAt"),
  errorMessage: text("errorMessage"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SmsFollowUpCampaign = typeof smsFollowUpCampaigns.$inferSelect;
export type InsertSmsFollowUpCampaign = typeof smsFollowUpCampaigns.$inferInsert;

/**
 * SMS Campaign Feedback table
 * Stores customer responses to SMS campaigns
 */
export const smsCampaignFeedback = mysqlTable("smsCampaignFeedback", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to campaign
  campaignId: int("campaignId"),
  customerPhone: varchar("customerPhone", { length: 32 }).notNull(),
  customerName: varchar("customerName", { length: 255 }),
  
  // Response details
  responseText: text("responseText").notNull(),
  sentiment: mysqlEnum("sentiment", ["positive", "neutral", "negative", "unknown"]).default("unknown").notNull(),
  requiresFollowUp: int("requiresFollowUp").default(0).notNull(), // boolean as int
  
  // Metadata
  twilioMessageSid: varchar("twilioMessageSid", { length: 100 }),
  receivedAt: timestamp("receivedAt").defaultNow().notNull(),
  
  // Admin notes
  adminNotes: text("adminNotes"),
  followedUpAt: timestamp("followedUpAt"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SmsCampaignFeedback = typeof smsCampaignFeedback.$inferSelect;
export type InsertSmsCampaignFeedback = typeof smsCampaignFeedback.$inferInsert;

/**
 * Campaign Message Variants table
 * Stores A/B test variants for SMS campaigns
 */
export const campaignMessageVariants = mysqlTable("campaignMessageVariants", {
  id: int("id").autoincrement().primaryKey(),
  
  // Campaign configuration
  campaignType: mysqlEnum("campaignType", ["7day_followup", "30day_engagement", "custom"]).notNull(),
  variantName: varchar("variantName", { length: 100 }).notNull(), // e.g., "Variant A", "Variant B"
  messageTemplate: text("messageTemplate").notNull(),
  
  // A/B test tracking
  isActive: int("isActive").default(1).notNull(), // boolean as int
  timesSent: int("timesSent").default(0).notNull(),
  responsesReceived: int("responsesReceived").default(0).notNull(),
  positiveResponses: int("positiveResponses").default(0).notNull(),
  
  // Performance metrics
  responseRate: int("responseRate").default(0).notNull(), // percentage * 100
  conversionRate: int("conversionRate").default(0).notNull(), // percentage * 100
  
  // Metadata
  createdBy: varchar("createdBy", { length: 320 }), // admin email
  notes: text("notes"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CampaignMessageVariant = typeof campaignMessageVariants.$inferSelect;
export type InsertCampaignMessageVariant = typeof campaignMessageVariants.$inferInsert;

/**
 * SMS Templates Library table
 * Pre-built templates for different industries
 */
export const smsTemplates = mysqlTable("smsTemplates", {
  id: int("id").autoincrement().primaryKey(),
  
  // Template info
  templateName: varchar("templateName", { length: 255 }).notNull(),
  industry: mysqlEnum("industry", ["real_estate", "consulting", "retail", "general"]).notNull(),
  category: mysqlEnum("category", ["welcome", "followup", "winback", "promotion", "reminder"]).notNull(),
  
  // Content
  messageTemplate: text("messageTemplate").notNull(),
  description: text("description"),
  
  // Metadata
  isPrebuilt: int("isPrebuilt").default(0).notNull(), // boolean as int
  usageCount: int("usageCount").default(0).notNull(),
  performanceScore: int("performanceScore").default(0).notNull(), // 0-100
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SmsTemplate = typeof smsTemplates.$inferSelect;
export type InsertSmsTemplate = typeof smsTemplates.$inferInsert;

/**
 * Appointment Reminders table
 * Stores scheduled reminders for strategy call appointments
 */
export const appointmentReminders = mysqlTable("appointmentReminders", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to appointment
  appointmentId: int("appointmentId").notNull(),
  
  // Reminder configuration
  reminderType: mysqlEnum("reminderType", ["24_hour", "1_hour", "instant_notification"]).notNull(),
  recipientType: mysqlEnum("recipientType", ["customer", "sales_rep", "admin"]).notNull(),
  recipientEmail: varchar("recipientEmail", { length: 320 }),
  recipientPhone: varchar("recipientPhone", { length: 32 }),
  
  // Scheduling
  scheduledFor: datetime("scheduledFor").notNull(),
  sentAt: datetime("sentAt"),
  
  // Status
  status: mysqlEnum("status", ["pending", "sent", "failed"]).default("pending").notNull(),
  errorMessage: text("errorMessage"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AppointmentReminder = typeof appointmentReminders.$inferSelect;
export type InsertAppointmentReminder = typeof appointmentReminders.$inferInsert;

/**
 * Strategy Call Appointments table
 * Stores scheduled strategy call appointments
 */
export const strategyCallAppointments = mysqlTable("strategyCallAppointments", {
  id: int("id").autoincrement().primaryKey(),
  
  // Customer info
  customerName: varchar("customerName", { length: 255 }).notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerPhone: varchar("customerPhone", { length: 32 }).notNull(),
  companyName: varchar("companyName", { length: 255 }),
  bookingSource: varchar("bookingSource", { length: 255 }), // Track campaign/source
  
  // Appointment details
  appointmentDate: datetime("appointmentDate").notNull(),
  duration: int("duration").default(30).notNull(), // minutes
  timezone: varchar("timezone", { length: 100 }).default("America/New_York").notNull(),
  
  // Status
  status: mysqlEnum("status", ["scheduled", "confirmed", "completed", "cancelled", "no_show"]).default("scheduled").notNull(),
  
  // Notes
  customerNotes: text("customerNotes"),
  adminNotes: text("adminNotes"),
  
  // Reminders
  reminderSent: int("reminderSent").default(0).notNull(), // boolean as int
  reminderSentAt: timestamp("reminderSentAt"),
  
  // Meeting link (if virtual)
  meetingLink: varchar("meetingLink", { length: 500 }),
  
  // Assigned sales rep
  assignedSalesRepId: int("assignedSalesRepId"),
  
  // Reschedule and cancel tokens
  rescheduleToken: varchar("rescheduleToken", { length: 255 }).unique(),
  cancelToken: varchar("cancelToken", { length: 255 }).unique(),
  tokenExpiresAt: timestamp("tokenExpiresAt"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StrategyCallAppointment = typeof strategyCallAppointments.$inferSelect;
export type InsertStrategyCallAppointment = typeof strategyCallAppointments.$inferInsert;

/**
 * Google Integration Settings table
 * Stores Google Calendar and Meet configuration
 */
export const googleIntegrationSettings = mysqlTable("googleIntegrationSettings", {
  id: int("id").autoincrement().primaryKey(),
  
  // Feature toggles
  googleCalendarEnabled: int("googleCalendarEnabled").default(0).notNull(), // boolean as int
  googleMeetEnabled: int("googleMeetEnabled").default(0).notNull(), // boolean as int
  
  // OAuth credentials
  googleClientId: text("googleClientId"),
  googleClientSecret: text("googleClientSecret"),
  googleRefreshToken: text("googleRefreshToken"),
  googleAccessToken: text("googleAccessToken"),
  googleTokenExpiry: datetime("googleTokenExpiry"),
  
  // Calendar configuration
  defaultCalendarId: varchar("defaultCalendarId", { length: 500 }).default("primary"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GoogleIntegrationSetting = typeof googleIntegrationSettings.$inferSelect;
export type InsertGoogleIntegrationSetting = typeof googleIntegrationSettings.$inferInsert;

/**
 * Sales Reps table
 * Stores sales team members who handle appointments
 */
export const salesReps = mysqlTable("salesReps", {
  id: int("id").autoincrement().primaryKey(),
  
  // Rep information
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  phone: varchar("phone", { length: 32 }),
  slug: varchar("slug", { length: 100 }).unique(), // URL-friendly identifier
  
  // Status
  status: mysqlEnum("status", ["active", "inactive"]).default("active").notNull(),
  
  // Performance metrics
  appointmentsHandled: int("appointmentsHandled").default(0).notNull(),
  appointmentsCompleted: int("appointmentsCompleted").default(0).notNull(),
  conversionRate: int("conversionRate").default(0).notNull(), // percentage * 100
  
  // Lead allocation for weighted round-robin
  leadAllocationPercentage: int("leadAllocationPercentage").default(0).notNull(), // 0-100, 0 means equal distribution
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SalesRep = typeof salesReps.$inferSelect;
export type InsertSalesRep = typeof salesReps.$inferInsert;

/**
 * Availability Slots table
 * Defines weekly working hours for appointment scheduling
 */
export const availabilitySlots = mysqlTable("availabilitySlots", {
  id: int("id").autoincrement().primaryKey(),
  
  // Day and time configuration
  dayOfWeek: int("dayOfWeek").notNull(), // 0=Sunday, 1=Monday, ..., 6=Saturday
  startTime: varchar("startTime", { length: 5 }).notNull(), // HH:MM format (e.g., "09:00")
  endTime: varchar("endTime", { length: 5 }).notNull(), // HH:MM format (e.g., "17:00")
  
  // Status
  isAvailable: int("isAvailable").default(1).notNull(), // boolean as int
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AvailabilitySlot = typeof availabilitySlots.$inferSelect;
export type InsertAvailabilitySlot = typeof availabilitySlots.$inferInsert;

/**
 * Blocked Time Slots table
 * Stores specific dates/times that are blocked for appointments
 */
export const blockedTimeSlots = mysqlTable("blockedTimeSlots", {
  id: int("id").autoincrement().primaryKey(),
  
  // Blocked time details
  blockedDate: datetime("blockedDate").notNull(), // Specific date
  startTime: varchar("startTime", { length: 5 }).notNull(), // HH:MM format
  endTime: varchar("endTime", { length: 5 }).notNull(), // HH:MM format
  
  // Reason for blocking
  reason: text("reason"),
  
  // Created by
  createdBy: varchar("createdBy", { length: 320 }), // admin email
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type BlockedTimeSlot = typeof blockedTimeSlots.$inferSelect;
export type InsertBlockedTimeSlot = typeof blockedTimeSlots.$inferInsert;

/**
 * Follow-up Workflows table
 * Stores automated post-appointment follow-up tasks
 */
export const followUpWorkflows = mysqlTable("followUpWorkflows", {
  id: int("id").autoincrement().primaryKey(),
  
  // Reference to appointment
  appointmentId: int("appointmentId").notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  
  // Workflow configuration
  workflowType: mysqlEnum("workflowType", ["thank_you", "feedback_survey", "next_steps_proposal"]).notNull(),
  scheduledFor: datetime("scheduledFor").notNull(),
  
  // Status
  status: mysqlEnum("status", ["pending", "sent", "failed", "cancelled"]).default("pending").notNull(),
  sentAt: datetime("sentAt"),
  errorMessage: text("errorMessage"),
  
  // Tracking
  emailOpened: int("emailOpened").default(0).notNull(), // boolean as int
  emailOpenedAt: timestamp("emailOpenedAt"),
  responseReceived: int("responseReceived").default(0).notNull(), // boolean as int
  responseReceivedAt: timestamp("responseReceivedAt"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FollowUpWorkflow = typeof followUpWorkflows.$inferSelect;
export type InsertFollowUpWorkflow = typeof followUpWorkflows.$inferInsert;

/**
 * Sales Rep Leaderboard Stats table
 * Stores performance metrics for leaderboard rankings
 */
export const leaderboardStats = mysqlTable("leaderboardStats", {
  id: int("id").autoincrement().primaryKey(),
  
  // Sales rep reference
  salesRepId: int("salesRepId").notNull(),
  salesRepName: varchar("salesRepName", { length: 255 }).notNull(),
  
  // Time period
  period: mysqlEnum("period", ["monthly", "quarterly", "yearly", "all_time"]).notNull(),
  periodStart: date("periodStart").notNull(),
  periodEnd: date("periodEnd").notNull(),
  
  // Performance metrics
  bookingsCount: int("bookingsCount").default(0).notNull(),
  completedBookings: int("completedBookings").default(0).notNull(),
  totalRevenue: int("totalRevenue").default(0).notNull(), // in cents
  avgSatisfactionScore: int("avgSatisfactionScore").default(0).notNull(), // 0-500 (0-5.00 stars * 100)
  totalCommissionEarned: int("totalCommissionEarned").default(0).notNull(), // in cents
  
  // Rankings
  overallRank: int("overallRank"),
  bookingsRank: int("bookingsRank"),
  revenueRank: int("revenueRank"),
  satisfactionRank: int("satisfactionRank"),
  
  // Timestamps
  calculatedAt: timestamp("calculatedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LeaderboardStat = typeof leaderboardStats.$inferSelect;
export type InsertLeaderboardStat = typeof leaderboardStats.$inferInsert;

/**
 * Loyalty Customers table
 * Tracks customer loyalty program membership and points
 */
export const loyaltyCustomers = mysqlTable("loyaltyCustomers", {
  id: int("id").autoincrement().primaryKey(),
  
  // Customer information
  customerEmail: varchar("customerEmail", { length: 320 }).notNull().unique(),
  customerName: varchar("customerName", { length: 255 }).notNull(),
  customerPhone: varchar("customerPhone", { length: 20 }),
  
  // Loyalty program details
  points: int("points").default(0).notNull(),
  tier: mysqlEnum("tier", ["bronze", "silver", "gold", "platinum"]).default("bronze").notNull(),
  referralCode: varchar("referralCode", { length: 20 }).notNull().unique(),
  
  // Purchase history
  totalPurchases: int("totalPurchases").default(0).notNull(),
  totalSpent: int("totalSpent").default(0).notNull(), // in cents
  firstPurchaseDate: date("firstPurchaseDate"),
  lastPurchaseDate: date("lastPurchaseDate"),
  
  // Anniversary tracking
  lastAnniversaryEmailSent: date("lastAnniversaryEmailSent"),
  
  // Status
  isActive: int("isActive").default(1).notNull(), // boolean as int
  
  // Timestamps
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LoyaltyCustomer = typeof loyaltyCustomers.$inferSelect;
export type InsertLoyaltyCustomer = typeof loyaltyCustomers.$inferInsert;

/**
 * Referrals table
 * Tracks customer referrals and bonuses
 */
export const referrals = mysqlTable("referrals", {
  id: int("id").autoincrement().primaryKey(),
  
  // Referrer (existing customer)
  referrerId: int("referrerId").notNull(),
  referrerEmail: varchar("referrerEmail", { length: 320 }).notNull(),
  referrerName: varchar("referrerName", { length: 255 }).notNull(),
  
  // Referred customer
  referredCustomerEmail: varchar("referredCustomerEmail", { length: 320 }).notNull(),
  referredCustomerName: varchar("referredCustomerName", { length: 255 }).notNull(),
  
  // Referral details
  referralCode: varchar("referralCode", { length: 20 }).notNull(),
  status: mysqlEnum("status", ["pending", "completed", "rewarded"]).default("pending").notNull(),
  
  // Bonus tracking
  bonusPoints: int("bonusPoints").default(0).notNull(),
  bonusAmount: int("bonusAmount").default(0).notNull(), // in cents
  rewardedAt: timestamp("rewardedAt"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type Referral = typeof referrals.$inferSelect;
export type InsertReferral = typeof referrals.$inferInsert;

/**
 * Loyalty Rewards table
 * Tracks rewards and discounts issued to loyalty customers
 */
export const loyaltyRewards = mysqlTable("loyaltyRewards", {
  id: int("id").autoincrement().primaryKey(),
  
  // Customer reference
  customerId: int("customerId").notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  
  // Reward details
  rewardType: mysqlEnum("rewardType", ["discount", "free_service", "points_bonus", "anniversary_special"]).notNull(),
  discountCode: varchar("discountCode", { length: 50 }),
  discountPercentage: int("discountPercentage").default(0).notNull(),
  discountAmount: int("discountAmount").default(0).notNull(), // in cents
  pointsAwarded: int("pointsAwarded").default(0).notNull(),
  
  // Validity
  validFrom: date("validFrom").notNull(),
  validUntil: date("validUntil").notNull(),
  isUsed: int("isUsed").default(0).notNull(), // boolean as int
  usedAt: timestamp("usedAt"),
  
  // Description
  description: text("description"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type LoyaltyReward = typeof loyaltyRewards.$inferSelect;
export type InsertLoyaltyReward = typeof loyaltyRewards.$inferInsert;


/**
 * Booking Link Clicks table
 * Tracks clicks on sales rep booking links for analytics
 */
export const bookingLinkClicks = mysqlTable("bookingLinkClicks", {
  id: int("id").autoincrement().primaryKey(),
  
  // Sales rep reference
  salesRepId: int("salesRepId").notNull(),
  
  // Click tracking
  clickedAt: timestamp("clickedAt").defaultNow().notNull(),
  
  // Source tracking
  referrerUrl: varchar("referrerUrl", { length: 500 }),
  userAgent: varchar("userAgent", { length: 500 }),
  ipAddress: varchar("ipAddress", { length: 45 }), // IPv6 support
  
  // Session tracking
  sessionId: varchar("sessionId", { length: 100 }),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type BookingLinkClick = typeof bookingLinkClicks.$inferSelect;
export type InsertBookingLinkClick = typeof bookingLinkClicks.$inferInsert;


/**
 * Loyalty Rules table
 * Defines how points are awarded based on customer actions
 */
export const loyaltyRules = mysqlTable("loyaltyRules", {
  id: int("id").autoincrement().primaryKey(),
  
  // Rule configuration
  ruleType: mysqlEnum("ruleType", [
    "appointment_completed",
    "referral_join",
    "referral_purchase",
    "tier_upgrade",
    "birthday",
    "anniversary",
    "manual_adjustment"
  ]).notNull(),
  
  // Points awarded
  pointsAwarded: int("pointsAwarded").notNull(),
  
  // Rule parameters
  description: varchar("description", { length: 500 }).notNull(),
  isActive: int("isActive").default(1).notNull(), // boolean as int
  
  // Multiplier for special occasions
  multiplier: int("multiplier").default(1).notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LoyaltyRule = typeof loyaltyRules.$inferSelect;
export type InsertLoyaltyRule = typeof loyaltyRules.$inferInsert;

/**
 * Point Transactions table
 * Tracks all point transactions for customers
 */
export const pointTransactions = mysqlTable("pointTransactions", {
  id: int("id").autoincrement().primaryKey(),
  
  // Customer reference
  customerId: int("customerId").notNull(),
  customerEmail: varchar("customerEmail", { length: 320 }).notNull(),
  
  // Transaction details
  ruleId: int("ruleId"),
  transactionType: mysqlEnum("transactionType", [
    "earned",
    "redeemed",
    "expired",
    "adjusted",
    "referral_bonus"
  ]).notNull(),
  
  // Points
  pointsAmount: int("pointsAmount").notNull(),
  balanceBefore: int("balanceBefore").default(0).notNull(),
  balanceAfter: int("balanceAfter").default(0).notNull(),
  
  // Reference
  referenceId: varchar("referenceId", { length: 100 }), // appointment_id, reward_id, etc.
  referenceType: varchar("referenceType", { length: 50 }), // appointment, reward, referral, etc.
  
  // Description
  description: text("description"),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PointTransaction = typeof pointTransactions.$inferSelect;
export type InsertPointTransaction = typeof pointTransactions.$inferInsert;

/**
 * Loyalty Tiers table
 * Defines the loyalty program tiers
 */
export const loyaltyTiers = mysqlTable("loyaltyTiers", {
  id: int("id").autoincrement().primaryKey(),
  
  // Tier information
  tierName: varchar("tierName", { length: 100 }).notNull(),
  tierLevel: int("tierLevel").notNull(), // 1=Bronze, 2=Silver, 3=Gold, 4=Platinum
  
  // Point requirements
  minPoints: int("minPoints").notNull(),
  maxPoints: int("maxPoints"),
  
  // Benefits
  discountPercentage: int("discountPercentage").default(0).notNull(),
  pointsMultiplier: int("pointsMultiplier").default(1).notNull(),
  benefits: text("benefits"), // JSON or comma-separated list
  
  // Status
  isActive: int("isActive").default(1).notNull(),
  
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LoyaltyTier = typeof loyaltyTiers.$inferSelect;
export type InsertLoyaltyTier = typeof loyaltyTiers.$inferInsert;


/**
 * Lead Magnet Submissions table
 * Stores lead magnet form submissions for the exit-intent modal
 */
export const leadMagnetSubmissions = mysqlTable("leadMagnetSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  
  // Lead information
  fullName: varchar("fullName", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 32 }).notNull(),
  
  // Status
  guideSent: int("guideSent").default(1).notNull(), // 1 = sent, 0 = pending
  
  // Timestamps
  submittedAt: timestamp("submittedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type LeadMagnetSubmission = typeof leadMagnetSubmissions.$inferSelect;
export type InsertLeadMagnetSubmission = typeof leadMagnetSubmissions.$inferInsert;
