import { Body, Controller, Post } from "@nestjs/common";
import { Public } from "../common/decorators/public.decorator";
import { AuthService } from "./auth.service";
import { MockLoginDto } from "./dto/mock-login.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /** Auth temporário para desenvolvimento — substituir por login real */
  @Public()
  @Post("mock-login")
  mockLogin(@Body() dto: MockLoginDto) {
    return this.authService.mockLogin(dto);
  }
}
