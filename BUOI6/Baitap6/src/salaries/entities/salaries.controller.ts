@Controller('salaries')
export class SalariesController {
  constructor(private readonly salariesService: SalariesService) {}

  @UseGuards(JwtAuthGuard, SalaryPolicyGuard)
  @Get(':id')
  getSalary(@Param('id') id: string) {
    return this.salariesService.findOne(+id);
  }
}