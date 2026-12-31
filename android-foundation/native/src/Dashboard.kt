package app.lawnchair.myhome

enum class Presence { HOME, AWAY }
enum class TemperatureUnit { C, F }

data class Card(val id: String, val type: String, val format: String)
data class Page(val id: String, val name: String, val layouts: Map<String, List<Card>>)
data class WeatherOptions(val format: String, val unit: TemperatureUnit)

class Dashboard(val pages: List<Page>, val defaultPage: String, val formats: Map<String, Set<String>>) {
    init {
        require(pages.map { it.id }.distinct().size == pages.size)
        require(pages.any { it.id == defaultPage } && pages.any { it.id == "primary" })
        val ids = mutableSetOf<String>()
        for (page in pages) {
            val expected = if (page.id == "primary") setOf("home", "away") else setOf("standard")
            require(page.layouts.keys == expected)
            for (card in page.layouts.values.flatten()) {
                require(ids.add(card.id) && card.id.isNotBlank())
                require(card.format in formats.getValue(card.type))
            }
        }
    }

    fun cards(pageId: String, presence: Presence): List<Card> {
        val page = pages.firstOrNull { it.id == pageId } ?: pages.first { it.id == defaultPage }
        return page.layouts.getValue(if (page.id == "primary") presence.name.lowercase() else "standard")
    }

    fun weather(card: Card, stored: String?): WeatherOptions {
        require(card.type == "weather")
        val parts = stored.orEmpty().split('|')
        val format = parts.first().takeIf { it in formats.getValue(card.type) } ?: card.format
        val unit = TemperatureUnit.entries.find { it.name == parts.getOrNull(1) } ?: TemperatureUnit.C
        return WeatherOptions(format, unit)
    }
}

fun WeatherOptions.encode() = "$format|${unit.name}"
fun TemperatureUnit.display(celsius: Int): String {
    val value = if (this == TemperatureUnit.F) Math.round(celsius * 1.8 + 32) else celsius
    return "$value°$name"
}
