import { provideStates } from "@ngxs/store";

import { QuestionState } from "./question";
import { SectionState } from "./section";

export default provideStates([QuestionState, SectionState]);
