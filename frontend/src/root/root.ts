import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { select } from "@ngxs/store";

import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { LayoutState } from "@/store/states/layout";

@Component({
	selector: "app-root",
	imports: [Header, Footer, RouterOutlet],
	templateUrl: "./root.html",
})
export class Root {
	public readonly showFooter = select(LayoutState.footerVisibility);
}
