import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Action, CaslAbilityFactory } from '../../casl/casl-ability.factory';
import { SalariesService } from '../salaries.service';
import { Salary } from '../entities/salary.entity';

@Injectable()
export class SalaryPolicyGuard implements CanActivate {
  constructor(
    private caslAbilityFactory: CaslAbilityFactory,
    private salariesService: SalariesService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user; // Lấy từ JwtAuthGuard
    const salaryId = Number(request.params.id);

    // 1. Lấy bản ghi lương từ DB
    const salaryData = await this.salariesService.findOne(salaryId);
    if (!salaryData) {
      throw new NotFoundException('Không tìm thấy thông tin lương');
    }

    // 2. Chuyển sang instance của class Salary để CASL nhận diện đúng Subject Type
    const salarySubject = Object.assign(new Salary(), salaryData);

    // 3. Tạo bộ luật cho user hiện tại và kiểm tra
    const ability = this.caslAbilityFactory.createForUser(user);
    const isAllowed = ability.can(Action.Read, salarySubject);

    if (!isAllowed) {
      throw new ForbiddenException('Bạn không có quyền xem bảng lương của người khác!');
    }

    return true;
  }
}