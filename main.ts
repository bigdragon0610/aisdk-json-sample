#! /usr/bin/env -S deno run --allow-env --allow-net

import { generateObject } from "npm:ai@5.0.76";
import { createAmazonBedrock } from "npm:@ai-sdk/amazon-bedrock@3.0.45";
import { z } from "npm:zod@4.1.12";

const bedrock = createAmazonBedrock({
  region: "ap-northeast-1",
});

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
  email: z.email(),
});

const model = bedrock("apac.amazon.nova-pro-v1:0");

const res = await generateObject({
  model,
  schema: userSchema,
  prompt: "日本人のダミーデータを作ってください",
});

console.log(res.object);
