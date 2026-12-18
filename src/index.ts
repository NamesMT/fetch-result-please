import type { Awaitable } from '@namesmt/utils'
import { DetailedError } from '@namesmt/utils'
import { destr } from 'destr'

export { Awaitable, DetailedError }

const nullBodyResponses = new Set([101, 204, 205, 304])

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
  if (response.body && !nullBodyResponses.has(response.status)) {
    const type = (options?.detectResponseType ?? detectResponseType)(response)
    data = type === 'json' ? destr(await response.text()) : await response[type]()
  }

  if (!response.ok)
    throw responseError(response, data)

  return data
}

export function createFetchError(fetchRes?: Response): DetailedError {
  return responseError(fetchRes, (fetchRes as Response & { _data?: unknown } | undefined)?._data)
}

function responseError(fetchRes: Response | undefined, data: unknown): DetailedError {
  const statusStr = fetchRes
    ? `${fetchRes.status} ${fetchRes.statusText}`
    : '<no response>'

  const message = `${statusStr}`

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
