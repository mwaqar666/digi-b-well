import { bootstrapApplication } from "@angular/platform-browser";

import { Root } from "@/root";
import { config } from "@/server";

import type { BootstrapContext } from "@angular/platform-browser";

export default (context: BootstrapContext) => bootstrapApplication(Root, config, context);
