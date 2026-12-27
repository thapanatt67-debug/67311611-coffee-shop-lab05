import { Hono } from 'hono'
import type { CoffeeInput, CoffeeService } from '../services/CoffeeService.js'

// ตรวจเฉพาะฟิลด์ที่ส่งมา คืนค่า null ถ้ามีฟิลด์ใดไม่ถูกต้อง
function parseCoffee(body: unknown): Partial<CoffeeInput> | null {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return null
  const { name, price, type, description, available } = body as Record<string, unknown>
  const result: Partial<CoffeeInput> = {}

  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim() === '') return null
    result.name = name.trim()
  }
  if (price !== undefined) {
    if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) return null
    result.price = price
  }
  if (type !== undefined) {
    if (typeof type !== 'string' || type.trim() === '') return null
    result.type = type.trim()
  }
  if (description !== undefined) {
    if (typeof description !== 'string') return null
    result.description = description.trim()
  }
  if (available !== undefined) {
    if (typeof available !== 'boolean') return null
    result.available = available
  }
  return result
}

// Controller: รับ request ตรวจข้อมูล เรียก service แล้วตอบกลับ
export function createCoffeeRoutes(service: CoffeeService) {
  const routes = new Hono()

  routes.get('/', (c) => c.json(service.findAll()))

  routes.get('/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = service.findById(id)
    if (!coffee) {
      return c.json({ message: 'Coffee not found' }, 404)
    }
    return c.json(coffee)
  })

  routes.post('/', async (c) => {
    let body: unknown
    try {
      body = await c.req.json()
    } catch {
      return c.json({ message: 'Invalid JSON' }, 400)
    }
    const input = parseCoffee(body)
    if (!input || input.name === undefined || input.price === undefined || input.type === undefined) {
      return c.json({ message: 'name, price and type are required and all fields must be valid' }, 400)
    }
    const coffee = service.create({
      name: input.name,
      price: input.price,
      type: input.type,
      description: input.description ?? '',
      available: input.available ?? true,
    })
    return c.json(coffee, 201)
  })

  routes.patch('/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!service.findById(id)) {
      return c.json({ message: 'Coffee not found' }, 404)
    }
    let body: unknown
    try {
      body = await c.req.json()
    } catch {
      return c.json({ message: 'Invalid JSON' }, 400)
    }
    const changes = parseCoffee(body)
    if (!changes || Object.keys(changes).length === 0) {
      return c.json({ message: 'Invalid update data' }, 400)
    }
    return c.json(service.update(id, changes))
  })

  routes.delete('/:id', (c) => {
    const id = Number(c.req.param('id'))
    if (!service.remove(id)) {
      return c.json({ message: 'Coffee not found' }, 404)
    }
    return c.body(null, 204)
  })

  return routes
}
