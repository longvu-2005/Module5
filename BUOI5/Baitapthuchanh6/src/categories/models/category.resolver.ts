import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Category } from './models/category.model';
import { Product } from './models/product.model';
import { CreateCategoryInput } from './dto/create-category.input';

@Resolver(() => Category)
export class CategoryResolver {
  private readonly categories: Category[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
  ];

  private readonly products: Product[] = [
    { id: 101, name: 'Mechanical Keyboard', price: 120, categoryId: 1 },
    { id: 102, name: 'Wireless Mouse', price: 65, categoryId: 1 },
    { id: 201, name: 'Clean Architecture', price: 35, categoryId: 2 },
  ];

  @Query(() => [Category])
  getAllCategories(): Category[] {
    return this.categories;
  }

  @Query(() => Category, { nullable: true })
  getCategoryById(@Args('id', { type: () => Int }) id: number): Category | undefined {
    return this.categories.find((item) => item.id === id);
  }

  @Mutation(() => Category)
  createCategory(@Args('input') input: CreateCategoryInput): Category {
    const nextId =
      this.categories.length > 0
        ? Math.max(...this.categories.map((item) => item.id)) + 1
        : 1;

    const newCategory: Category = {
      id: nextId,
      name: input.name,
    };

    this.categories.push(newCategory);
    return newCategory;
  }

  @ResolveField('products', () => [Product])
  productsByCategory(@Parent() category: Category): Product[] {
    return this.products.filter((product) => product.categoryId === category.id);
  }
}