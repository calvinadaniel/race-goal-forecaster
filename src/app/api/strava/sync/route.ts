import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { getDb } from "@/db";
import { accounts, activities } from "@/db/schema";
import { historyGateFromActivities } from "@/lib/forecast/history-gate";
import { getValidStravaToken, stravaSource } from "@/lib/strava";
import { refreshStravaProfile } from "@/lib/strava-profile";
import { NextResponse } from "next/server";

async function historyForUser(userId: string) {
  const stored = await getDb()
    .select({
      id: activities.id,
      name: activities.name,
      startDate: activities.startDate,
      distanceM: activities.distanceM,
      movingTimeSec: activities.movingTimeSec,
      isRace: activities.isRace,
      workoutType: activities.workoutType,
    })
    .from(activities)
    .where(eq(activities.userId, userId));
  const gate = historyGateFromActivities(stored);
  return { historyOk: gate.ok, missing: gate.missing };
}

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const [account] = await db
    .select()
    .from(accounts)
    .where(
      and(eq(accounts.userId, session.user.id), eq(accounts.provider, "strava")),
    )
    .limit(1);

  if (!account) {
    const history = await historyForUser(session.user.id);
    return NextResponse.json({
      skipped: true,
      synced: 0,
      reason: "no_strava",
      message: "No Strava account linked — add a recent race to forecast.",
      ...history,
    });
  }

  try {
    const token = await getValidStravaToken(account);
    if (token.rotated) {
      await db
        .update(accounts)
        .set({
          access_token: token.accessToken,
          refresh_token: token.refreshToken,
          expires_at: token.expiresAt,
        })
        .where(
          and(
            eq(accounts.userId, session.user.id),
            eq(accounts.provider, "strava"),
          ),
        );
    }

    let profile: { name: string | null; image: string | null } = {
      name: null,
      image: null,
    };
    try {
      profile = await refreshStravaProfile(session.user.id);
    } catch {
      // Profile photo/name is best-effort; activity sync should still proceed.
    }

    const since = new Date();
    since.setMonth(since.getMonth() - 18);

    const rows = await stravaSource.listActivities(token.accessToken, since);

    for (const a of rows) {
      await db
        .insert(activities)
        .values({
          id: a.id,
          userId: session.user.id,
          source: "strava",
          name: a.name,
          startDate: a.startDate,
          distanceM: a.distanceM,
          movingTimeSec: a.movingTimeSec,
          avgHr: a.avgHr,
          sufferScore: a.sufferScore,
          isRace: a.isRace,
          workoutType: a.workoutType,
        })
        .onConflictDoUpdate({
          target: activities.id,
          set: {
            name: a.name,
            startDate: a.startDate,
            distanceM: a.distanceM,
            movingTimeSec: a.movingTimeSec,
            avgHr: a.avgHr,
            sufferScore: a.sufferScore,
            isRace: a.isRace,
            workoutType: a.workoutType,
          },
        });
    }

    const history = await historyForUser(session.user.id);
    return NextResponse.json({
      skipped: false,
      synced: rows.length,
      profile,
      ...history,
    });
  } catch (e) {
    let history = { historyOk: false, missing: [] as string[] };
    try {
      history = await historyForUser(session.user.id);
    } catch {
      // A failed sync with no readable history still asks for a typed race.
    }
    return NextResponse.json(
      {
        skipped: true,
        synced: 0,
        error: e instanceof Error ? e.message : "Strava sync failed",
        message:
          "Could not sync Strava (limit or auth). Add a recent race if history is too thin.",
        ...history,
      },
      { status: 200 },
    );
  }
}
