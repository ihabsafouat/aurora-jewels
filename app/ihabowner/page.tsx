import {redirect} from "next/navigation";
import {isAdmin} from "../../lib/admin-auth";
import {AuroraStore} from "../page";
export const dynamic="force-dynamic";
export default async function AdminPage(){if(!await isAdmin())redirect("/ihabowner/login");return <AuroraStore initialView="admin"/>}
