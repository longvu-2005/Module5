import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { Order } from './models/order.model';
import { CreateOrderInput } from './dto/create-order.input';

@Resolver(() => Order)
export class OrdersResolver {
  @Mutation(() => Order)
  createOrder(@Args('input') input: CreateOrderInput): Order {
    return {
      id: `ord-${Date.now()}`,
      customerName: input.customerName,
      items: input.items,
    };
  }
}