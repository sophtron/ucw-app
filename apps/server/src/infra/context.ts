import type { NextFunction, Request, Response } from "express";
import type { Context } from "../shared/contract";
import { del, get } from "../services/storageClient/redis";

declare global {
  namespace Express {
    interface Request {
      context?: Context;
    }
    interface Response {
      context?: Context;
    }
  }
}

export async function contextHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  let context = {} as Context;
  if (req.headers.meta?.length > 0) {
    context = JSON.parse(req.headers.meta as string);
  }

  res.context = context;
  req.context = context;

  const {userId, token} = context;
  if(token){
    const redisKey = `${userId}-${token}`;
    const authorizationJWT = await get(redisKey);
    // await del(redisKey);
    req.headers.authorization = `Bearer ${authorizationJWT}`;
  }

  const { send } = res;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  res.send = function (...args: any): any {
    res.send = send;

    res.set("Access-Control-Expose-Headers", "meta");
    res.set("meta", JSON.stringify(res.context));

    send.apply(res, args);
  };

  next();
}
