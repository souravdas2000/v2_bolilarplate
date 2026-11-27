import { Injectable } from "@nestjs/common";
import { JobLogReadRepositoryPort } from "../../domain/ports/job-log.repository.port";

@Injectable()
export class JobLogReadRepository implements JobLogReadRepositoryPort {}
