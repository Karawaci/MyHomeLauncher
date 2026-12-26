# ARIA component inventory

Snapshot [`f259baa`](https://github.com/trek-boldly-go/aria-launcher/tree/f259baac18a067d05a5ba31a7dae541188baaf88). Each entry represents one tracked file. A file can contain multiple classes or functions. [Full repository index](aria-files.csv) includes upstream code and assets.

The main package contains 132 Kotlin files, including one empty compatibility file. Host integration lists build, XML, Kotlin and Java files outside that package with explicit ARIA references. Shared files may also contain upstream code. This inventory does not establish runtime support.

| Area | Files | Responsibility |
|---|---:|---|
| chat | 6 | Conversation state, tools and chat UI |
| data | 30 | Signals, storage, permissions and memory |
| engine | 36 | Prediction, actions, rules and skills |
| llm | 14 | Model providers, prompts and authentication |
| scheduler | 3 | Background collection, scoring and model downloads |
| ui | 43 | Home, cards, briefing, setup and preferences |

## chat (4)

- [`AriaChatHandler.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/AriaChatHandler.kt)
- [`ChatModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/ChatModule.kt)
- [`ChatState.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/ChatState.kt)
- [`ToolExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/ToolExecutor.kt)

## chat/composables (2)

- [`ChatBubble.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/composables/ChatBubble.kt)
- [`ChatSheet.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/chat/composables/ChatSheet.kt)

## data (30)

- [`ActiveNotificationCache.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/ActiveNotificationCache.kt)
- [`ActivityUpdateReceiver.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/ActivityUpdateReceiver.kt)
- [`AndroidAutoReceiver.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AndroidAutoReceiver.kt)
- [`AppChain.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AppChain.kt)
- [`AriaDataModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AriaDataModule.kt)
- [`AriaDatabase.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AriaDatabase.kt)
- [`AriaNotification.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AriaNotification.kt)
- [`AriaNotificationListener.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AriaNotificationListener.kt)
- [`AriaPreferences.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/AriaPreferences.kt)
- [`BuiltInSkills.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/BuiltInSkills.kt)
- [`CalendarEventProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/CalendarEventProvider.kt)
- [`ChargingReceiver.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/ChargingReceiver.kt)
- [`ContactsRepository.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/ContactsRepository.kt)
- [`ContextSignalManager.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/ContextSignalManager.kt)
- [`DomainPermission.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/DomainPermission.kt)
- [`LocationProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/LocationProvider.kt)
- [`McpModels.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/McpModels.kt)
- [`MemoryRepository.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/MemoryRepository.kt)
- [`NearbyWifiScanner.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/NearbyWifiScanner.kt)
- [`PackageChangeReceiver.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/PackageChangeReceiver.kt)
- [`SkillDao.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/SkillDao.kt)
- [`SkillModels.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/SkillModels.kt)
- [`SsidClassification.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/SsidClassification.kt)
- [`SsidClassificationDao.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/SsidClassificationDao.kt)
- [`UsageDataRepository.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/UsageDataRepository.kt)
- [`UsageStatsCollector.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/UsageStatsCollector.kt)
- [`UserMemory.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/UserMemory.kt)
- [`VenueCategory.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/VenueCategory.kt)
- [`VenuePatterns.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/VenuePatterns.kt)
- [`WeatherProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/data/WeatherProvider.kt)

## engine (22)

- [`ActionDispatcher.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/ActionDispatcher.kt)
- [`ActionExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/ActionExecutor.kt)
- [`AppActivityCatalog.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AppActivityCatalog.kt)
- [`AppChainDetector.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AppChainDetector.kt)
- [`AppLabelResolver.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AppLabelResolver.kt)
- [`AriaContext.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AriaContext.kt)
- [`AriaContextMonitor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AriaContextMonitor.kt)
- [`AriaSkill.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/AriaSkill.kt)
- [`BriefEditorialEngine.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/BriefEditorialEngine.kt)
- [`ContextKey.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/ContextKey.kt)
- [`DeviceCapabilityCatalog.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/DeviceCapabilityCatalog.kt)
- [`EditorialToolPolicy.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/EditorialToolPolicy.kt)
- [`IntentExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/IntentExecutor.kt)
- [`PredictionBlender.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/PredictionBlender.kt)
- [`PredictionEngine.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/PredictionEngine.kt)
- [`SkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/SkillExecutor.kt)
- [`SkillModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/SkillModule.kt)
- [`SkillOrchestrator.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/SkillOrchestrator.kt)
- [`SsidClassificationService.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/SsidClassificationService.kt)
- [`SsidPatternMatcher.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/SsidPatternMatcher.kt)
- [`VenueAffinityMap.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/VenueAffinityMap.kt)
- [`VisitContextInference.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/VisitContextInference.kt)

## engine/rules (8)

- [`AriaRule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/AriaRule.kt)
- [`AriaRuleCompiler.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/AriaRuleCompiler.kt)
- [`AriaRuleDao.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/AriaRuleDao.kt)
- [`AriaRuleEvaluator.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/AriaRuleEvaluator.kt)
- [`RuleAction.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/RuleAction.kt)
- [`RuleModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/RuleModule.kt)
- [`RuleTrigger.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/RuleTrigger.kt)
- [`RuleTypeConverters.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/rules/RuleTypeConverters.kt)

## engine/skills (6)

- [`AgentSkillManager.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/AgentSkillManager.kt)
- [`CalendarSkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/CalendarSkillExecutor.kt)
- [`NotificationSkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/NotificationSkillExecutor.kt)
- [`ScheduledSkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/ScheduledSkillExecutor.kt)
- [`VenueSkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/VenueSkillExecutor.kt)
- [`WeatherSkillExecutor.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/engine/skills/WeatherSkillExecutor.kt)

## llm (14)

- [`AriaPrompts.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/AriaPrompts.kt)
- [`AuthConfig.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/AuthConfig.kt)
- [`ChatMessage.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/ChatMessage.kt)
- [`ClaudeProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/ClaudeProvider.kt)
- [`EditorialPrompts.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/EditorialPrompts.kt)
- [`GeminiProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/GeminiProvider.kt)
- [`LiteRtLmProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LiteRtLmProvider.kt)
- [`LiteRtModelManager.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LiteRtModelManager.kt)
- [`LiteRtToolPrompt.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LiteRtToolPrompt.kt)
- [`LlmModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LlmModule.kt)
- [`LlmProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LlmProvider.kt)
- [`LlmProviderManager.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/LlmProviderManager.kt)
- [`OllamaProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/OllamaProvider.kt)
- [`OpenAICompatibleProvider.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/llm/OpenAICompatibleProvider.kt)

## scheduler (3)

- [`ModelDownloadWorker.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/scheduler/ModelDownloadWorker.kt)
- [`NightlyPredictionWorker.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/scheduler/NightlyPredictionWorker.kt)
- [`UsageCollectionWorker.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/scheduler/UsageCollectionWorker.kt)

## ui (6)

- [`AriaHomeState.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/AriaHomeState.kt)
- [`AriaOnboardingActivity.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/AriaOnboardingActivity.kt) — Compatibility placeholder only
- [`AriaPredictedPanel.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/AriaPredictedPanel.kt)
- [`AriaSmartspaceContainer.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/AriaSmartspaceContainer.kt)
- [`CardFeedState.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/CardFeedState.kt)
- [`ThumbZoneLayout.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/ThumbZoneLayout.kt)

## ui/brief (4)

- [`BriefAggregator.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/BriefAggregator.kt)
- [`BriefDataSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/BriefDataSource.kt)
- [`BriefItem.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/BriefItem.kt)
- [`BriefModule.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/BriefModule.kt)

## ui/brief/composables (10)

- [`AlertAssessedCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/AlertAssessedCard.kt)
- [`AriaBrief.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/AriaBrief.kt)
- [`BriefCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/BriefCard.kt)
- [`BriefChip.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/BriefChip.kt)
- [`CalendarEventCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/CalendarEventCard.kt)
- [`MediaResumeCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/MediaResumeCard.kt)
- [`ProactiveSuggestionCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/ProactiveSuggestionCard.kt)
- [`ReminderNudgeCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/ReminderNudgeCard.kt)
- [`UnifiedBriefCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/UnifiedBriefCard.kt)
- [`VenueCardComposable.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/composables/VenueCardComposable.kt)

## ui/brief/sources (7)

- [`CalendarBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/CalendarBriefSource.kt)
- [`MediaBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/MediaBriefSource.kt)
- [`NotificationBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/NotificationBriefSource.kt)
- [`SkillBridgeSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/SkillBridgeSource.kt)
- [`UsagePatternBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/UsagePatternBriefSource.kt)
- [`VenueBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/VenueBriefSource.kt)
- [`WeatherBriefSource.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/brief/sources/WeatherBriefSource.kt)

## ui/composables (6)

- [`AriaBar.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/AriaBar.kt)
- [`CardFeed.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/CardFeed.kt)
- [`ContextBarComposable.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/ContextBarComposable.kt)
- [`EmptyStateCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/EmptyStateCard.kt)
- [`PredictedAppsRow.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/PredictedAppsRow.kt)
- [`SkillCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/composables/SkillCard.kt)

## ui/memory (1)

- [`MemoryManagerScreen.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/memory/MemoryManagerScreen.kt)

## ui/onboarding (6)

- [`AriaOnboardingActivity.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/AriaOnboardingActivity.kt)
- [`LlmSetupPage.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/LlmSetupPage.kt)
- [`OnboardingPages.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/OnboardingPages.kt)
- [`QrTokenScanner.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/QrTokenScanner.kt)
- [`RuleTutorialPage.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/RuleTutorialPage.kt)
- [`WifiSetupPage.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/onboarding/WifiSetupPage.kt)

## ui/rules (3)

- [`RuleCard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/rules/RuleCard.kt)
- [`RulesScreen.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/rules/RulesScreen.kt)
- [`RulesState.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/com/aria/launcher/aria/ui/rules/RulesState.kt)

## Bundled skills (2)

- [`lawnchair/assets/skills/stock-quote/SKILL.md`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/assets/skills/stock-quote/SKILL.md)
- [`lawnchair/assets/skills/weather-destination/SKILL.md`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/assets/skills/weather-destination/SKILL.md)

## Database snapshots (10)

- [`schemas/com.aria.launcher.aria.data.AriaDatabase/1.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/1.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/10.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/10.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/2.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/2.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/3.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/3.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/4.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/4.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/5.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/5.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/6.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/6.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/7.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/7.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/8.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/8.json)
- [`schemas/com.aria.launcher.aria.data.AriaDatabase/9.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/schemas/com.aria.launcher.aria.data.AriaDatabase/9.json)

## Host integration (17)

- [`build.gradle`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/build.gradle)
- [`lawnchair/AndroidManifest.xml`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/AndroidManifest.xml)
- [`lawnchair/res/layout/aria_predicted_panel.xml`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/res/layout/aria_predicted_panel.xml)
- [`lawnchair/res/layout/aria_smartspace.xml`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/res/layout/aria_smartspace.xml)
- [`lawnchair/res/values/strings.xml`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/res/values/strings.xml)
- [`lawnchair/src/app/lawnchair/LawnchairApp.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/LawnchairApp.kt)
- [`lawnchair/src/app/lawnchair/LawnchairLauncher.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/LawnchairLauncher.kt)
- [`lawnchair/src/app/lawnchair/smartspace/model/SmartspaceMode.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/smartspace/model/SmartspaceMode.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaDebugPreferences.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaDebugPreferences.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaLlmProviderSetupPreferences.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaLlmProviderSetupPreferences.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaSettingsPreferences.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/destinations/AriaSettingsPreferences.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/destinations/PreferencesDashboard.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/destinations/PreferencesDashboard.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/navigation/PreferenceNavigation.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/navigation/PreferenceNavigation.kt)
- [`lawnchair/src/app/lawnchair/ui/preferences/navigation/PreferenceRoutes.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/lawnchair/src/app/lawnchair/ui/preferences/navigation/PreferenceRoutes.kt)
- [`res/values/id.xml`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/res/values/id.xml)
- [`src/com/android/launcher3/ShortcutAndWidgetContainer.java`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/src/com/android/launcher3/ShortcutAndWidgetContainer.java)
- [`src/com/android/launcher3/Workspace.java`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/src/com/android/launcher3/Workspace.java)

## QR setup utility (3)

- [`tools/aria-token-qr/index.js`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tools/aria-token-qr/index.js)
- [`tools/aria-token-qr/package-lock.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tools/aria-token-qr/package-lock.json)
- [`tools/aria-token-qr/package.json`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tools/aria-token-qr/package.json)

## Unit tests (12)

- [`SkillModelsTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/data/SkillModelsTest.kt)
- [`ActionDispatcherTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/engine/ActionDispatcherTest.kt)
- [`ContextKeyTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/engine/ContextKeyTest.kt)
- [`PredictionEngineTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/engine/PredictionEngineTest.kt)
- [`AriaPromptsTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/AriaPromptsTest.kt)
- [`AuthConfigTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/AuthConfigTest.kt)
- [`ChatMessageTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/ChatMessageTest.kt)
- [`ClaudeProviderTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/ClaudeProviderTest.kt)
- [`LiteRtToolPromptTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/LiteRtToolPromptTest.kt)
- [`OllamaProviderTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/OllamaProviderTest.kt)
- [`OpenAICompatibleProviderTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/llm/OpenAICompatibleProviderTest.kt)
- [`BriefAggregatorTest.kt`](https://github.com/trek-boldly-go/aria-launcher/blob/f259baac18a067d05a5ba31a7dae541188baaf88/tests/unit/com/aria/launcher/aria/ui/brief/BriefAggregatorTest.kt)
