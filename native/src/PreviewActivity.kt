package app.lawnchair.myhome

import android.app.Activity
import android.app.AlertDialog
import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.View
import android.widget.*
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/** Isolated Android smoke test. Never registers as a HOME handler. */
class PreviewActivity : Activity() {
    private val prefs by lazy { getSharedPreferences("preview", MODE_PRIVATE) }
    private var page = defaults.defaultPage
    private var presence = Presence.HOME
    private val mint = Color.rgb(161, 239, 207)
    private fun dp(value: Int) = (value * resources.displayMetrics.density).toInt()

    private fun column() = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
        setPadding(dp(12), dp(12), dp(12), dp(12))
    }

    private fun label(value: String, size: Float = 16f) = TextView(this).apply {
        text = value
        textSize = size
        setTextColor(Color.WHITE)
        setPadding(0, dp(6), 0, dp(6))
    }

    private fun action(value: String, run: () -> Unit) = Button(this).apply {
        text = value
        isAllCaps = false
        setTextColor(mint)
        setOnClickListener { run() }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        page = savedInstanceState?.getString("page") ?: defaults.defaultPage
        presence = if (prefs.getBoolean("away", false)) Presence.AWAY else Presence.HOME
        drawPage()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        outState.putString("page", page)
        super.onSaveInstanceState(outState)
    }

    private fun drawPage() {
        val root = column()
        root.setBackgroundColor(Color.rgb(13, 30, 32))
        root.setOnApplyWindowInsetsListener { view, insets ->
            @Suppress("DEPRECATION")
            view.setPadding(dp(12) + insets.systemWindowInsetLeft, dp(12) + insets.systemWindowInsetTop,
                dp(12) + insets.systemWindowInsetRight, dp(12) + insets.systemWindowInsetBottom)
            insets
        }
        root.addView(label("MyHome Preview", 25f))
        root.addView(label(SimpleDateFormat("EEEE, d MMMM yyyy", Locale.getDefault()).format(Date())))
        root.addView(action(if (presence == Presence.HOME) "Home · Switch to Away" else "Away · Switch to Home") {
            presence = if (presence == Presence.HOME) Presence.AWAY else Presence.HOME
            prefs.edit().putBoolean("away", presence == Presence.AWAY).apply()
            drawPage()
        })
        val column = column()
        val cards = defaults.cards(page, presence)
        if (cards.isEmpty()) column.addView(label("No cards on this dashboard."))
        for (card in cards) {
            val tile = column()
            tile.background = GradientDrawable().apply {
                setColor(Color.rgb(24, 53, 54))
                cornerRadius = dp(18).toFloat()
            }
            tile.addView(label(card.type.replaceFirstChar { it.uppercase() }, 19f))
            if (card.type == "weather") {
                val options = defaults.weather(card, prefs.getString(card.id, null))
                tile.addView(label(sample(options)))
                tile.addView(action("Weather settings") { edit(card, options) })
            } else {
                tile.addView(label("Layout only · " + card.format.replace('_', ' '), 14f))
            }
            column.addView(tile, LinearLayout.LayoutParams(-1, -2).apply { bottomMargin = dp(10) })
        }
        root.addView(ScrollView(this).apply { addView(column) }, LinearLayout.LayoutParams(-1, 0, 1f))
        val tabs = LinearLayout(this)
        for (target in defaults.pages) {
            tabs.addView(action(target.name) { page = target.id; drawPage() }.apply {
                alpha = if (target.id == page) 1f else .65f
            }, LinearLayout.LayoutParams(0, -2, 1f))
        }
        root.addView(tabs)
        setContentView(root)
        root.requestApplyInsets()
    }

    private fun sample(o: WeatherOptions): String {
        val temp = o.unit::display
        val hourly = "Now  ${temp(28)}     11:00  ${temp(29)}     13:00  ${temp(30)}"
        val daily = "Today   ${temp(24)} – ${temp(30)}\nTomorrow   ${temp(25)} – ${temp(31)}"
        val content = when (o.format) {
            "hourly" -> hourly
            "daily" -> daily
            "combined" -> "$hourly\n$daily"
            "graph" -> "09   11   13   15   17   19\n▃     ▅     ▇     ▅     ▂     ▁\n${temp(26)} – ${temp(30)}"
            "minimal" -> "Rain likely at 15:00"
            "detailed" -> "${temp(28)} · Feels like ${temp(31)}\nHumidity 72% · Wind 12 km/h"
            else -> "${temp(28)} · Sunny"
        }
        return "Sample forecast · ${o.format}\n$content"
    }

    private fun edit(card: Card, saved: WeatherOptions) {
        val layout = column()
        val preview = label(sample(saved))
        layout.addView(preview)
        var draft = saved
        fun selector(values: List<String>, selected: String, change: (String) -> Unit) {
            layout.addView(Spinner(this).apply {
                adapter = ArrayAdapter(this@PreviewActivity, android.R.layout.simple_spinner_dropdown_item, values)
                setSelection(values.indexOf(selected))
                onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
                    override fun onNothingSelected(parent: AdapterView<*>) = Unit
                    override fun onItemSelected(parent: AdapterView<*>, view: View?, position: Int, id: Long) {
                        change(values[position])
                        preview.text = sample(draft)
                    }
                }
            })
        }
        layout.addView(label("Display format"))
        selector(defaults.formats.getValue("weather").toList(), saved.format) { draft = draft.copy(format = it) }
        layout.addView(label("Temperature unit"))
        selector(listOf("C", "F"), saved.unit.name) { draft = draft.copy(unit = TemperatureUnit.valueOf(it)) }
        AlertDialog.Builder(this).setTitle("Weather settings").setView(layout)
            .setNegativeButton("Cancel", null)
            .setPositiveButton("Save") { _, _ ->
                prefs.edit().putString(card.id, draft.encode()).apply()
                drawPage()
            }.show()
    }
}
