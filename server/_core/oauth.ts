import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";

function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

export function registerOAuthRoutes(app: Express) {
  // OAuth login initiation route
  app.get("/api/oauth/login", (req: Request, res: Response) => {
    try {
      const redirect = getQueryParam(req, "redirect") || "/";
      const protocol = req.headers['x-forwarded-proto'] || req.protocol;
      const host = req.headers['x-forwarded-host'] || req.headers.host;
      const origin = `${protocol}://${host}`;
      
      const oauthPortalUrl = process.env.VITE_OAUTH_PORTAL_URL;
      const appId = process.env.VITE_APP_ID;
      const callbackUri = `${origin}/api/oauth/callback`;
      
      // Encode redirect path in state
      const state = Buffer.from(JSON.stringify({ redirect, callbackUri })).toString('base64');
      
      const authUrl = new URL(`${oauthPortalUrl}/app-auth`);
      authUrl.searchParams.set('appId', appId!);
      authUrl.searchParams.set('redirectUri', callbackUri);
      authUrl.searchParams.set('state', state);
      authUrl.searchParams.set('type', 'signIn');
      
      res.redirect(302, authUrl.toString());
    } catch (error) {
      console.error("[OAuth] Login initiation failed", error);
      res.status(500).json({ error: "OAuth login failed" });
    }
  });

  app.get("/api/oauth/callback", async (req: Request, res: Response) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");

    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }

    try {
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);

      if (!userInfo.openId) {
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }

      await db.upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email ?? null,
        loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
        lastSignedIn: new Date(),
      });

      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS,
      });

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

      // Decode state to get redirect path
      let redirectPath = "/";
      try {
        const decodedState = JSON.parse(Buffer.from(state, 'base64').toString('utf-8'));
        redirectPath = decodedState.redirect || "/";
      } catch (e) {
        // If state decode fails, use default redirect
        console.log("[OAuth] Could not decode state, using default redirect");
      }

      res.redirect(302, redirectPath);
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}
