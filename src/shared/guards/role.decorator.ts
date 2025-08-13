import { SetMetadata } from "@nestjs/common"
import { log } from "console"
import { UserRole } from "generated/prisma"

export let TYPE = "type"


export const Roles = (roles:UserRole[]) =>  SetMetadata(TYPE,roles)