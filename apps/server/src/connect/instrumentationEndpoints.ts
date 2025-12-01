import type { Request, Response } from "express";
import { del, get } from "../services/storageClient/redis";

export const tokenCookieName = "authorizationToken";

export const instrumentationHandler = async (req: Request, res: Response) => {
  try {
    // const { userId } = req.params;
    // console.log(req.headers['X-Forwarded-For'])
    const { body } = req;

    const {
      token,
      current_aggregator,
      current_member_guid,
      jobTypes,
      singleAccountSelect,
      aggregatorOverride,
    } = body;
    const userId = body.userId || req.params.userId
    req.context.userId = userId;
    req.context.token = token;

    if (Boolean(current_member_guid) && Boolean(current_aggregator)) {
      req.context.aggregator = current_aggregator;
      req.context.connectionId = current_member_guid;
    }
    if (aggregatorOverride) {
      req.context.aggregatorOverride = aggregatorOverride;
    }

    req.context.jobTypes = jobTypes;
    req.context.scheme = "vcs";
    req.context.oauth_referral_source = "BROWSER";
    req.context.singleAccountSelect = singleAccountSelect;

    res.sendStatus(200);
  } catch (error) {
    res.sendStatus(400);
  }
};
