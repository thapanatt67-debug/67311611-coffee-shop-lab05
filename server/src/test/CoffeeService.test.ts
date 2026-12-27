import { describe, it, expect, beforeEach } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.js'

const mocha = { name: 'Mocha', price: 85, type: 'iced', description: 'Chocolate coffee', available: true }

describe('CoffeeService', () => {
  let service: CoffeeService

  beforeEach(() => {
    service = new CoffeeService()
  })

  it('findAll returns the initial coffees', () => {
    expect(service.findAll()).toHaveLength(2)
  })

  it('findById returns the matching coffee', () => {
    expect(service.findById(1)?.name).toBe('Espresso')
  })

  it('findById returns undefined when not found', () => {
    expect(service.findById(9999)).toBeUndefined()
  })

  it('create adds a coffee with a new id', () => {
    expect(service.create(mocha)).toEqual({ id: 3, ...mocha })
    expect(service.findAll()).toHaveLength(3)
  })

  it('update changes only the given fields', () => {
    expect(service.update(1, { available: false })).toMatchObject({ name: 'Espresso', price: 60, available: false })
  })

  it('update returns undefined when not found', () => {
    expect(service.update(9999, { price: 70 })).toBeUndefined()
  })

  it('remove deletes the coffee', () => {
    expect(service.remove(2)).toBe(true)
    expect(service.findById(2)).toBeUndefined()
  })

  it('remove returns false when not found', () => {
    expect(service.remove(9999)).toBe(false)
  })
})
