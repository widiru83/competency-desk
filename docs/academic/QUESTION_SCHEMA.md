# Question Schema Specification (`v1.0.0`)

Every question entry in `.json.gz` packages strictly conforms to `QuestionItem` (`src/types/domain.ts`):
- Identity & Classification: `id`, `version`, `trackId`, `domainKey`, `subdomain`, `learningObjective`, `competency`, `level` (1..5), `difficulty`, `bloomLevel`, `questionType`
- Scenario & Independence Lineage: `scenarioFamily`, `decisionProblem`, `reasoningPattern`, `isParameterizedVariant` (`false` for authored academic items), `isMath`
- Bilingual Content: `stem: { en, id }`, `options: [{ id, text: { en, id }, distractorRationale: { en, id } }]`, `correctOptionIds: string[]`, `explanation: { en, id }`
- Quantitative Support: `formula?`, `calculationSteps?`, `assumptions?`
- Source & Governance Status: `referenceTitle`, `referenceVersion`, `referenceSection`, `referenceUrl?`, `authoringStatus`, `reviewStatus`, `validationStatus`
