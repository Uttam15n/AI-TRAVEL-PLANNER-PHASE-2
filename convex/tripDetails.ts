// convex/tripDetails.ts
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateTripDetails = mutation({
  args: {
    tripId: v.string(),
    uid: v.id("userTable"),
    tripDetails: v.any(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("TripDeatilsTable", {
      tripId: args.tripId,
      uid: args.uid,
      tripDetails: args.tripDetails,
    });
  },
});

export const GetUserTrips = query({
  args: {
    uid: v.id("userTable"),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("TripDeatilsTable")
      .filter((q) => q.eq(q.field("uid"), args.uid))
      .order('desc')
      .collect();
  },
});

export const GetTripById = query({
  args: {
    uid: v.id("userTable"),
    tripid:v.string(),
  },
  handler: async (ctx, args) => {
    const result= await ctx.db
      .query("TripDeatilsTable")
      .filter((q) =>q.and( q.eq(q.field("uid"), args.uid),
        q.eq(q.field('tripId'),args?.tripid)
    ))
      .collect();

    return result[0];
  },
});
