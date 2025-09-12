import { bootstrapApplication } from "@angular/platform-browser";

import { Root, rootConfig } from "@/root";

bootstrapApplication(Root, rootConfig).catch((err) => console.error(err));
