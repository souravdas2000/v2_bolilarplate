import {
  Ability,
  AbilityBuilder,
  AbilityClass,
  ExtractSubjectType,
  InferSubjects,
} from "@casl/ability";
import { Injectable } from "@nestjs/common";
import { UserEntity } from "../modules/users/domain/entities/user.entity";

export enum Action {
  Manage = "manage",
  Create = "create",
  Read = "read",
  Update = "update",
  Delete = "delete",
}

type UserSubjects = InferSubjects<typeof UserEntity> | "all";
export type AppAbility = Ability<[Action, UserSubjects]>;

@Injectable()
export class AbilityFactory {
  defineAbilitiesFor(user: UserEntity) {
    const { can, build } = new AbilityBuilder<Ability<[Action, UserSubjects]>>(
      Ability as AbilityClass<AppAbility>,
    );

    if (user.isAdmin()) {
      can(Action.Manage, "all"); // Admin can do everything
    } else {
      can(Action.Read, "all"); // All users can read everything
      can(Action.Update, UserEntity, { id: user.id }); // Users update only themselves
    }

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<UserSubjects>,
    });
  }
}
