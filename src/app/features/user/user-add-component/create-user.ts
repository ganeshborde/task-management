import { Role } from "../../../services/roles/role-service";

export interface CreateUser {
  name: string;
  email: string;
  password: string;
  roles: Role[];
}
