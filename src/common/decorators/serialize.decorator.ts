import { applyDecorators, Type, UseInterceptors } from "@nestjs/common";
import { SerializeInterceptor } from "../interceptors/response-transform.interceptor";

export const Serialize = (dto: Type<unknown>) =>
  applyDecorators(UseInterceptors(new SerializeInterceptor(dto)));
