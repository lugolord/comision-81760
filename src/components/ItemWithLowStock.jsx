import { withLowStock } from '../hoc/withLowStock'
import Item from './Item'

export const ItemWithLowStock = withLowStock(Item)
