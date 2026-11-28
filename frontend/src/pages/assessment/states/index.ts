import { provideStates } from "@ngxs/store";

import { AssessmentState } from "./assessment";
import { QuestionState } from "./question";
import { SectionState } from "./section";

export default provideStates([QuestionState, SectionState, AssessmentState]);
