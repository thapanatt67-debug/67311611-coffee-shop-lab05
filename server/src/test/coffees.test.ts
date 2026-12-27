import { describe, it, expect } from 'vitest'
import app from '../app.js'

const json = (method: string, body: unknown) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

const mocha = { name: 'Mocha', price: 85, type: 'iced', description: 'Chocolate coffee', available: true }

describe('Coffees API', () => {
  it('GET /api/coffees returns a list', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('POST /api/coffees creates a coffee and returns 201', async () => {
    const res = await app.request('/api/coffees', json('POST', mocha))
    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data).toMatchObject(mocha)
    expect(typeof data.id).toBe('number')
  })

  it('POST /api/coffees with invalid body returns 400', async () => {
    const res = await app.request('/api/coffees', json('POST', { name: '' }))
    expect(res.status).toBe(400)
  })

  it('GET /api/coffees/:id returns 404 when not found', async () => {
    const res = await app.request('/api/coffees/9999')
    expect(res.status).toBe(404)
  })

  it('PATCH /api/coffees/:id updates only the given fields', async () => {
    const res = await app.request('/api/coffees/1', json('PATCH', { available: false }))
    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ id: 1, name: 'Espresso', available: false })
  })

  it('PATCH /api/coffees/:id with invalid data returns 400', async () => {
    const res = await app.request('/api/coffees/1', json('PATCH', { price: -1 }))
    expect(res.status).toBe(400)
  })

  it('PATCH /api/coffees/:id returns 404 when not found', async () => {
    const res = await app.request('/api/coffees/9999', json('PATCH', { price: 70 }))
    expect(res.status).toBe(404)
  })

  it('DELETE /api/coffees/:id removes the coffee', async () => {
    const res = await app.request('/api/coffees/2', { method: 'DELETE' })
    expect(res.status).toBe(204)
    expect((await app.request('/api/coffees/2')).status).toBe(404)
  })

  it('DELETE /api/coffees/:id returns 404 when not found', async () => {
    const res = await app.request('/api/coffees/9999', { method: 'DELETE' })
    expect(res.status).toBe(404)
  })
})
