package app.lawnchair.myhome

fun main() {
    val home = defaults.cards("primary", Presence.HOME)
    val away = defaults.cards("primary", Presence.AWAY)
    check(home.map { it.type } == listOf("briefing","weather","calendar","notes","notifications"))
    check(away.map { it.type } == listOf("briefing","calendar","notifications","weather"))
    check(defaults.cards("missing", Presence.HOME) == home)
    check(defaults.cards("dashboard-2", Presence.AWAY).isEmpty())
    check(defaults.cards("dashboard-2", Presence.HOME).isEmpty())
    val h = home.single { it.type == "weather" }
    val a = away.single { it.type == "weather" }
    val store = mutableMapOf<String,String>()
    val initial = defaults.weather(h, null)
    val edit = initial.copy(format="daily", unit=TemperatureUnit.F)
    check(defaults.weather(h,store[h.id]) == initial)
    store[h.id] = edit.encode()
    check(defaults.weather(h,store[h.id]) == edit)
    check(defaults.weather(a,store[a.id]) == initial)
    check(defaults.weather(h,"bad|unknown") == initial)
    check(edit.unit.display(28) == "82°F")
    check(initial.unit.display(-5) == "-5°C")
    check(runCatching { Dashboard(defaults.pages + defaults.pages.first(), "primary", defaults.formats) }.isFailure)
    println("Dashboard and weather contracts passed")
}
