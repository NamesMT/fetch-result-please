import type { Awaitable } from '@namesmt/utils'
import { DetailedError } from '@namesmt/utils'
import { destr } from 'destr'

export { Awaitable, DetailedError }

const nullBodyResponses = new Set([101, 204, 205, 304])

// Lets `createFetchError` find the consumed body without writing to the response.
const parsedData = new WeakMap<Response, unknown>()

export type PossibleResponseTypes = 'arrayBuffer' | 'blob' | 'formData' | 'json' | 'text'

export interface FetchRPOptions {
  /**
   * Customize the function used to detect the response type.
   *
   * Can also be used to force the response type: `detectResponseType: () => 'blob'`
   */
  detectResponseType?: (response: Response) => PossibleResponseTypes
}

/**
 * Smartly parses and return the consumable result from a fetch `Response`.
 *
 * Optionally, customize the behaviors via `options` {@link FetchRPOptions}.
 */
export async function fetchRP(fetchRes: Awaitable<Response>, options?: FetchRPOptions): Promise<any> {
  const response = await fetchRes
  let data: unknown
  let cause: unknown
  // whatwg-fetch (React Native) has no `body`, only the `_bodyInit` it was built with.
  const body = response.body || (response as Response & { _bodyInit?: unknown })._bodyInit
  if (body && !nullBodyResponses.has(response.status)) {
    const type = (options?.detectResponseType ?? detectResponseType)(response)
    try {
      data = response.ok ? await readBody(response, type) : await readErrorBody(response, type)
      parsedData.set(response, data)
    }
    catch (error) {
      if (response.ok || ['AbortError', 'TimeoutError'].includes((error as Error | undefined)?.name ?? ''))
        throw error
      cause = error
    }
  }

  if (!response.ok) {
    const error = createFetchError(response)
    if (cause)
      error.cause = cause
    throw error
  }

  return data
}

async function readBody(response: Response, type: PossibleResponseTypes): Promise<unknown> {
  return type === 'json' ? destr(await response.text()) : response[type]()
}

async function readErrorBody(response: Response, type: PossibleResponseTypes): Promise<unknown> {
  if (type !== 'formData')
    return readBody(response, type)

  // Errors are rarely form data, and a failed `formData()` still consumes the body.
  const copy = response.clone()
  return readBody(response, type).catch(() => readBody(copy, detectResponseType(copy)))
}

export function createFetchError(fetchRes?: Response): DetailedError {
  const statusStr = fetchRes
    ? `${fetchRes.status} ${fetchRes.statusText}`
    : '<no response>'

  const message = `${statusStr}`

  // `_data` is where ofetch keeps the parsed body.
  const data = fetchRes && parsedData.has(fetchRes)
    ? parsedData.get(fetchRes)
    : (fetchRes as Response & { _data?: unknown } | undefined)?._data

  return new DetailedError(message, {
    statusCode: fetchRes?.status,
    detail: {
      data,
      statusText: fetchRes?.statusText,
    },
  })
}

const textTypes = new Set([
  'image/svg',
  'application/xml',
  'application/xhtml',
  'application/html',
])
const JSON_RE = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(?:;.+)?$/i

/**
 * The default `detectResponseType` function, this provides reasonable defaults for the correct parser based on Content-Type header.
 */
export function detectResponseType(response: Response): 'json' | 'text' | 'blob' {
  const _contentType = response.headers.get('content-type')

  if (!_contentType) {
    return 'json'
  }

  // Value might look like: `application/json; charset=utf-8`
  const contentType = _contentType.split(';', 1)[0]?.trim().toLowerCase() ?? ''

  if (JSON_RE.test(contentType)) {
    return 'json'
  }

  if (textTypes.has(contentType) || contentType.endsWith('+xml') || contentType.startsWith('text/')) {
    return 'text'
  }

  return 'blob'
}
