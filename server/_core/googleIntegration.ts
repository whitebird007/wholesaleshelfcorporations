import { google } from 'googleapis';
import { getDb } from '../db';
import { googleIntegrationSettings } from '../../drizzle/schema';

/**
 * Get Google OAuth2 client with stored credentials
 */
async function getGoogleAuthClient() {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const settings = await db.select().from(googleIntegrationSettings).limit(1);
  if (settings.length === 0 || !settings[0].googleClientId || !settings[0].googleClientSecret) {
    throw new Error('Google integration not configured');
  }

  const setting = settings[0];

  const oauth2Client = new google.auth.OAuth2(
    setting.googleClientId || '',
    setting.googleClientSecret || '',
    `${process.env.VITE_FRONTEND_FORGE_API_URL || 'http://localhost:3000'}/api/google/callback`
  );

  if (setting.googleRefreshToken) {
    oauth2Client.setCredentials({
      refresh_token: setting.googleRefreshToken,
      access_token: setting.googleAccessToken || undefined,
    });
  }

  return oauth2Client;
}

/**
 * Create a Google Calendar event for an appointment
 */
export async function createGoogleCalendarEvent(
  appointmentId: number,
  customerName: string,
  customerEmail: string,
  appointmentDate: Date,
  duration: number,
  customerNotes?: string | null
) {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Check if Calendar integration is enabled
    const settings = await db.select().from(googleIntegrationSettings).limit(1);
    if (settings.length === 0 || !settings[0].googleCalendarEnabled) {
      console.log('[Google] Calendar integration disabled');
      return null;
    }

    const auth = await getGoogleAuthClient();
    const calendar = google.calendar({ version: 'v3', auth });

    const endDate = new Date(appointmentDate.getTime() + duration * 60 * 1000);

    const event = {
      summary: `Strategy Call - ${customerName}`,
      description: `Strategy call with ${customerName}\nEmail: ${customerEmail}${customerNotes ? `\n\nCustomer Notes:\n${customerNotes}` : ''}`,
      start: {
        dateTime: appointmentDate.toISOString(),
        timeZone: 'America/New_York',
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'America/New_York',
      },
      attendees: [
        { email: customerEmail },
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 60 },
        ],
      },
    };

    const response = await calendar.events.insert({
      calendarId: settings[0].defaultCalendarId || 'primary',
      requestBody: event,
      sendUpdates: 'all', // Send email invitations to attendees
    });

    console.log(`[Google] Created calendar event: ${response.data.id}`);
    return response.data.htmlLink || null;
  } catch (error) {
    console.error('[Google] Failed to create calendar event:', error);
    return null;
  }
}

/**
 * Generate a Google Meet link for an appointment
 */
export async function generateGoogleMeetLink(
  appointmentId: number,
  customerName: string,
  customerEmail: string,
  appointmentDate: Date,
  duration: number
) {
  try {
    const db = await getDb();
    if (!db) throw new Error('Database not available');

    // Check if Meet integration is enabled
    const settings = await db.select().from(googleIntegrationSettings).limit(1);
    if (settings.length === 0 || !settings[0].googleMeetEnabled) {
      console.log('[Google] Meet integration disabled');
      return null;
    }

    const auth = await getGoogleAuthClient();
    const calendar = google.calendar({ version: 'v3', auth });

    const endDate = new Date(appointmentDate.getTime() + duration * 60 * 1000);

    const event = {
      summary: `Strategy Call - ${customerName}`,
      description: `Strategy call with ${customerName}\nEmail: ${customerEmail}`,
      start: {
        dateTime: appointmentDate.toISOString(),
        timeZone: 'America/New_York',
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: 'America/New_York',
      },
      attendees: [
        { email: customerEmail },
      ],
      conferenceData: {
        createRequest: {
          requestId: `appointment-${appointmentId}-${Date.now()}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
    };

    const response = await calendar.events.insert({
      calendarId: settings[0].defaultCalendarId || 'primary',
      requestBody: event,
      conferenceDataVersion: 1,
      sendUpdates: 'all',
    });

    const meetLink = response.data.hangoutLink || response.data.conferenceData?.entryPoints?.[0]?.uri;
    console.log(`[Google] Generated Meet link: ${meetLink}`);
    return meetLink || null;
  } catch (error) {
    console.error('[Google] Failed to generate Meet link:', error);
    return null;
  }
}

/**
 * Get Google OAuth authorization URL
 */
export async function getGoogleAuthUrl() {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const settings = await db.select().from(googleIntegrationSettings).limit(1);
  if (settings.length === 0 || !settings[0].googleClientId || !settings[0].googleClientSecret) {
    throw new Error('Google Client ID and Secret must be configured first');
  }

  const oauth2Client = new google.auth.OAuth2(
    settings[0].googleClientId || '',
    settings[0].googleClientSecret || '',
    `${process.env.VITE_FRONTEND_FORGE_API_URL || 'http://localhost:3000'}/api/google/callback`
  );

  const scopes = [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/calendar.events',
  ];

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    prompt: 'consent', // Force consent screen to get refresh token
  });

  return authUrl;
}

/**
 * Exchange authorization code for tokens
 */
export async function exchangeGoogleAuthCode(code: string) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const settings = await db.select().from(googleIntegrationSettings).limit(1);
  if (settings.length === 0) {
    throw new Error('Google integration settings not found');
  }

  const oauth2Client = new google.auth.OAuth2(
    settings[0].googleClientId || '',
    settings[0].googleClientSecret || '',
    `${process.env.VITE_FRONTEND_FORGE_API_URL || 'http://localhost:3000'}/api/google/callback`
  );

  const { tokens } = await oauth2Client.getToken(code);

  // Save tokens to database
  await db.update(googleIntegrationSettings).set({
    googleRefreshToken: tokens.refresh_token || settings[0].googleRefreshToken,
    googleAccessToken: tokens.access_token || null,
    googleTokenExpiry: tokens.expiry_date ? new Date(tokens.expiry_date) : null,
  });

  console.log('[Google] Tokens saved successfully');
  return tokens;
}
