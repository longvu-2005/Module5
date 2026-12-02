import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Category } from './models/category.model';
import { CreateCategoryInput } from './dto/create-category.input';

@Resolver(() => Category)
export class CategoryResolver {
  private readonly categories: Category[] = [
    { id: 1, name: 'Electronics' },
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
}