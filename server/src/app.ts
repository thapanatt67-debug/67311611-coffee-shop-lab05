import { Hono } from 'hono'
import { createCoffeeRoutes } from './routes/coffees.js'
import { CoffeeService } from './services/CoffeeService.js'

const app = new Hono()

app.get('/', (c) => c.text('Coffee Shop API'))
app.route('/api/coffees', createCoffeeRoutes(new CoffeeService()))

export default app
