/**
 * Vitest unit tests for openaiChatCompletionsClient wire-format helpers.
 *
 * Run:
 *   pnpm exec vitest run test/openaiChatCompletionsClient.test.ts
 */

import { describe, it, expect } from "vitest";
import { buildBody } from "../src/lib/providers/openaiChatCompletionsClient.js";
import type {
  OpenAICompatChatMessage,
  OpenAICompatChatTool,
  OpenAICompatToolChoiceWire,
} from "../src/lib/types/openaiCompatible.js";

const modelId = "gpt-4o";
const messages: OpenAICompatChatMessage[] = [
  { role: "user", content: "hello" },
];
const tools: OpenAICompatChatTool[] = [
  {
    type: "function",
    function: {
      name: "test_tool",
      description: "A test tool",
      parameters: { type: "object", properties: {} },
    },
  },
];

describe("buildBody", () => {
  it("omits tool_choice when tools are not provided", () => {
    const body = buildBody({
      modelId,
      messages,
      options: {},
      toolChoice: "none" as OpenAICompatToolChoiceWire,
      streaming: true,
    });

    expect(body.tools).toBeUndefined();
    expect(body.tool_choice).toBeUndefined();
  });

  it("includes tool_choice when tools are provided", () => {
    const body = buildBody({
      modelId,
      messages,
      options: {},
      tools,
      toolChoice: "none" as OpenAICompatToolChoiceWire,
      streaming: true,
    });

    expect(body.tools).toHaveLength(1);
    expect(body.tool_choice).toBe("none");
  });

  it("omits tool_choice for an empty tools array", () => {
    const body = buildBody({
      modelId,
      messages,
      options: {},
      tools: [],
      toolChoice: "auto" as OpenAICompatToolChoiceWire,
      streaming: true,
    });

    expect(body.tools).toEqual([]);
    expect(body.tool_choice).toBeUndefined();
  });
});
