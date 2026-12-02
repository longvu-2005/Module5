import { Field, ID, ObjectType } from '@nestjs/graphql';
import { CreateOrderItemInput } from '../dto/create-order-item.input';

@ObjectType()
export class Order {
  @Field(() => ID)
  id: string;

  @Field()
  customerName: string;

  @Field(() => [CreateOrderItemInput])
  items: CreateOrderItemInput[];
}