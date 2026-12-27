export type Coffee = {
  id: number
  name: string
  price: number
  type: string
  description: string
  available: boolean
}

export type CoffeeInput = Omit<Coffee, 'id'>

const initialCoffees: Coffee[] = [
  { id: 1, name: 'Espresso', price: 60, type: 'hot', description: 'Strong black coffee', available: true },
  { id: 2, name: 'Latte', price: 75, type: 'hot', description: 'Espresso with steamed milk', available: true },
]

// Model/Service: เก็บข้อมูลและจัดการเมนูกาแฟ ไม่รู้จัก HTTP
export class CoffeeService {
  #coffees: Coffee[]
  #nextId: number

  constructor(initial: Coffee[] = initialCoffees) {
    // คัดลอกข้อมูล เพื่อให้แต่ละ instance ไม่กระทบกัน
    this.#coffees = initial.map((coffee) => ({ ...coffee }))
    this.#nextId = Math.max(0, ...initial.map((coffee) => coffee.id)) + 1
  }

  findAll(): Coffee[] {
    return [...this.#coffees]
  }

  findById(id: number): Coffee | undefined {
    return this.#coffees.find((coffee) => coffee.id === id)
  }

  create(input: CoffeeInput): Coffee {
    const coffee: Coffee = { id: this.#nextId++, ...input }
    this.#coffees.push(coffee)
    return coffee
  }

  update(id: number, changes: Partial<CoffeeInput>): Coffee | undefined {
    const coffee = this.findById(id)
    if (!coffee) return undefined
    Object.assign(coffee, changes)
    return coffee
  }

  remove(id: number): boolean {
    const index = this.#coffees.findIndex((coffee) => coffee.id === id)
    if (index === -1) return false
    this.#coffees.splice(index, 1)
    return true
  }
}
