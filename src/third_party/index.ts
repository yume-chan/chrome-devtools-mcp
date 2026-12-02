/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// The light bundle that the server loads at startup: MCP SDK, zod, ajv and
// small modules. Puppeteer and DevTools frontend code belong in browser.ts,
// which loadBrowser() loads on first use.
import 'core-js/modules/es.promise.with-resolvers.js';
import 'core-js/modules/es.set.union.v2.js';
import 'core-js/proposals/iterator-helpers.js';

import type {Flags, OutputMode, Result, RunnerResult} from 'lighthouse';

import type * as BrowserBundle from './browser.js';
import * as zod from './zod.js';

export type {Flags, Result, RunnerResult, OutputMode};

export type {YargsOptions, InferredOptionTypes} from './cli.js';
export {URLPattern} from './urlpattern.js';
// eslint-disable-next-line no-restricted-imports
export {parse as parseJavaScript} from '../../third_party/devtools-frontend/front_end/third_party/acorn/acorn.js';
export {
  McpServer,
  ProtocolError,
  ProtocolErrorCode,
  type RegisteredTool,
} from '@modelcontextprotocol/server';
export type {Transport} from '@modelcontextprotocol/server';
export {
  type CallToolResult,
  type ImageContent,
  type TextContent,
  type Tool,
  type Root,
} from '@modelcontextprotocol/server';
export {
  SetLevelRequestSchema,
  ListRootsRequestSchema,
  RootsListChangedNotificationSchema,
  ListRootsResultSchema,
} from '@modelcontextprotocol/core';
export {zod};
export type ShapeOutput<T extends zod.ZodRawShape> = zod.output<
  zod.ZodObject<T>
>;

export {default as ajv} from 'ajv';
export type {JSONSchema7, JSONSchema7Definition} from 'json-schema';
export {
  DisposableStack,
  AsyncDisposableStack,
  SuppressedError,
} from 'puppeteer-core/internal/util/disposable.js';
export {Mutex} from 'puppeteer-core/internal/util/Mutex.js';
export {PredefinedNetworkConditions} from 'puppeteer-core/internal/cdp/PredefinedNetworkConditions.js';
// eslint-disable-next-line no-restricted-imports
export * as StringUtilities from '../../third_party/devtools-frontend/front_end/core/platform/StringUtilities.js';
// eslint-disable-next-line no-restricted-imports
export * as Debouncer from '../../third_party/devtools-frontend/front_end/core/common/Debouncer.js';
export async function getToonEncode(): Promise<(val: unknown) => string> {
  const {encode} = await import('@toon-format/toon');
  return encode;
}
export async function getGcfEncode(): Promise<(val: unknown) => string> {
  const {encodeGeneric} = await import('@blackwell-systems/gcf');
  return encodeGeneric;
}

let browserBundle: Promise<typeof BrowserBundle> | undefined;

/**
 * Loads the Puppeteer and DevTools bundle on first use, so that modules which
 * only need it inside tool handlers can be imported without it.
 */
export function loadBrowser(): Promise<typeof BrowserBundle> {
  browserBundle ??= import('./browser.js');
  return browserBundle;
}
