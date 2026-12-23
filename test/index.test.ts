import { createFetchError, fetchRP } from '#src/index.js'
import { describe, expect, it } from 'vitest'

describe('fetchRP', () => {
  it('parses a promised JSON response', async () => {
    const todo = { id: 1, completed: false }
    expect(await fetchRP(Promise.resolve(Response.json(todo)))).toEqual(todo)
  })

  it('lets the caller override JSON detection', async () => {
    const blob = await fetchRP(Response.json({ id: 1 }), { detectResponseType: () => 'blob' })
    expect(blob).toBeInstanceOf(Blob)
    expect(blob.type).toBe('application/json')
    expect(await blob.text()).toBe('{"id":1}')
  })

  it.each([[404, 'Not Found'], [500, 'Internal Server Error']] as const)('reports HTTP %i', async (status, statusText) => {
    const response = Response.json({ reason: 'failed' }, { status, statusText })
    await expect(fetchRP(response)).rejects.toMatchObject({
      message: `${status} ${statusText}`,
      statusCode: status,
      detail: { data: { reason: 'failed' }, statusText },
    })
  })

  it('skips parsing an empty response', async () => {
    await expect(fetchRP(new Response(null, { status: 204 }))).resolves.toBeUndefined()
  })

  it('recognizes text media types regardless of case or parameters', async () => {
    const response = new Response('hello', { headers: { 'Content-Type': 'Text/Plain ; charset=UTF-8' } })
    await expect(fetchRP(response)).resolves.toBe('hello')
  })

  it('keeps binary data as a blob', async () => {
    const response = new Response('bytes', { headers: { 'Content-Type': 'application/octet-stream' } })
    expect(await fetchRP(response)).toBeInstanceOf(Blob)
  })
})

it('reports a missing response', () => {
  expect(createFetchError()).toMatchInlineSnapshot(`[DetailedError: <no response>]`)
})

it.each(['image/svg+xml', 'application/xhtml+xml', 'application/atom+xml'])('reads %s as text', async (type) => {
  const response = new Response('<doc/>', { headers: { 'Content-Type': type } })
  await expect(fetchRP(response)).resolves.toBe('<doc/>')
})

it('parses a non-extensible response without storing data on it', async () => {
  const response = Object.preventExtensions(Response.json({ id: 1 }))
  await expect(fetchRP(response)).resolves.toEqual({ id: 1 })
  expect(Object.hasOwn(response, '_data')).toBe(false)
})

it('keeps error details separate from response metadata', async () => {
  const response = Object.assign(Response.json({ reason: 'invalid' }, { status: 400 }), { _data: 'original' })
  await expect(fetchRP(response)).rejects.toMatchObject({ detail: { data: { reason: 'invalid' } } })
  expect(response._data).toBe('original')
})

it('builds the same error from a response fetchRP already read', async () => {
  const response = Response.json({ reason: 'invalid' }, { status: 400, statusText: 'Bad Request' })
  const thrown = await fetchRP(response).catch(error => error)
  expect(createFetchError(response)).toMatchObject({ statusCode: 400, detail: thrown.detail })
  expect(createFetchError(response).detail.data).toEqual({ reason: 'invalid' })
})

it('uses the data ofetch stores on its responses', () => {
  const response = Object.assign(new Response(null, { status: 400 }), { _data: { reason: 'invalid' } })
  expect(createFetchError(response).detail.data).toEqual({ reason: 'invalid' })
})

describe('unreadable bodies', () => {
  function brokenResponse(error: unknown, status: number) {
    const body = new ReadableStream({ start: controller => controller.error(error) })
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } })
  }

  it('reads an error by its own type when it is not the forced form data', async () => {
    const response = Response.json({ reason: 'invalid' }, { status: 422 })
    await expect(fetchRP(response, { detectResponseType: () => 'formData' })).rejects.toMatchObject({
      name: 'DetailedError',
      statusCode: 422,
      detail: { data: { reason: 'invalid' } },
    })
  })

  it('keeps the HTTP status when the connection drops mid-body', async () => {
    const cause = new TypeError('terminated')
    await expect(fetchRP(brokenResponse(cause, 502))).rejects.toMatchObject({ name: 'DetailedError', statusCode: 502, cause })
  })

  it('keeps the HTTP status when the body was already read', async () => {
    const response = Response.json({}, { status: 500 })
    await response.text()
    await expect(fetchRP(response)).rejects.toMatchObject({ statusCode: 500, cause: expect.any(TypeError) })
    await expect(fetchRP(response, { detectResponseType: () => 'formData' })).rejects.toMatchObject({ statusCode: 500 })
  })

  it.each(['AbortError', 'TimeoutError'])('still reports a cancelled request as %s', async (name) => {
    const abort = new DOMException('Aborted', name)
    await expect(fetchRP(brokenResponse(abort, 502))).rejects.toBe(abort)
  })

  it('still rejects with the read error on a successful response', async () => {
    const error = new TypeError('terminated')
    await expect(fetchRP(brokenResponse(error, 200))).rejects.toBe(error)
  })
})

it.each([200, 422])('reads HTTP %i from a fetch polyfill without response.body', async (status) => {
  // whatwg-fetch, which React Native uses, only exposes the body it was built with.
  const response = Object.defineProperties(Response.json({ id: 1 }, { status }), {
    body: { value: undefined },
    _bodyInit: { value: '{"id":1}' },
  })
  const result = await fetchRP(response).catch(error => error.detail.data)
  expect(result).toEqual({ id: 1 })
})
