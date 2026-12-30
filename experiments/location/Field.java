package dev.myhome.field;

import android.app.Activity;
import android.content.Intent;
import android.location.*;
import android.os.*;
import android.widget.*;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import static android.Manifest.permission.*;

public class Field extends Activity {
    private TextView status;
    private Button save;
    private String snapshot;
    private CancellationSignal request;

    private TextView label(LinearLayout parent, String text, int size) {
        TextView v = new TextView(this);
        v.setText(text);
        v.setTextSize(size);
        v.setPadding(0, 30, 0, 30);
        parent.addView(v);
        return v;
    }

    public void onCreate(Bundle state) {
        super.onCreate(state);
        ScrollView scroll = new ScrollView(this);
        LinearLayout stack = new LinearLayout(this);
        stack.setOrientation(LinearLayout.VERTICAL);
        int pad = (int)(24 * getResources().getDisplayMetrics().density);
        stack.setPadding(pad, pad*3, pad, pad*3);
        scroll.addView(stack);
        setContentView(scroll);
        label(stack, "MyHome  /  Field", 30);
        label(stack, "Capture one location while this screen is open. Export only if you want to share your coordinates and time.", 17);
        Button capture = new Button(this);
        capture.setText("Locate me");
        stack.addView(capture);
        status = label(stack, "Ready", 18);
        save = new Button(this);
        save.setText("Save location file");
        stack.addView(save);
        save.setEnabled(false);
        capture.setOnClickListener(v -> {
            if (checkSelfPermission(ACCESS_COARSE_LOCATION) != 0)
                requestPermissions(new String[]{ACCESS_FINE_LOCATION, ACCESS_COARSE_LOCATION}, 1);
            else locate();
        });
        save.setOnClickListener(v -> startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
            .putExtra(Intent.EXTRA_TITLE, "myhome-location.json"), 2));
    }

    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        if (checkSelfPermission(ACCESS_COARSE_LOCATION) == 0) locate();
        else status.setText("Location access is off. You can enable it in Settings.");
    }

    private void locate() {
        cancel();
        save.setEnabled(false);
        snapshot = null;
        LocationManager manager = getSystemService(LocationManager.class);
        boolean fine = checkSelfPermission(ACCESS_FINE_LOCATION) == 0;
        String provider = manager.getAllProviders().contains("fused") ? "fused" :
            fine ? LocationManager.GPS_PROVIDER : LocationManager.NETWORK_PROVIDER;
        if (!manager.isLocationEnabled() || !manager.isProviderEnabled(provider)) {
            status.setText("Enable location services and try again.");
            return;
        }
        status.setText("Finding location…");
        CancellationSignal current = new CancellationSignal();
        request = current;
        manager.getCurrentLocation(provider, current, getMainExecutor(), point -> {
            if (current != request) return;
            request = null;
            if (point == null || !point.hasAccuracy()) {
                status.setText("No fix. Try again outside.");
                return;
            }
            snapshot = "{\"lat\":" + point.getLatitude() + ",\"lon\":" + point.getLongitude()
                + ",\"accuracy\":" + point.getAccuracy() + ",\"time\":" + point.getTime() + "}";
            status.setText(point.getLatitude() + ", " + point.getLongitude() + "\nAccuracy estimate "
                + Math.round(point.getAccuracy()) + " m\n" + new java.util.Date(point.getTime()));
            save.setEnabled(true);
        });
    }

    private void cancel() {
        if (request != null) {
            request.cancel();
            request = null;
            status.setText("Capture stopped.");
        }
    }

    protected void onStop() {
        cancel();
        super.onStop();
    }

    protected void onActivityResult(int code, int result, Intent data) {
        if (result != RESULT_OK || data == null || snapshot == null) return;
        try (OutputStream out = getContentResolver().openOutputStream(data.getData(), "wt")) {
            out.write(snapshot.getBytes(StandardCharsets.UTF_8));
            status.setText("Saved. Keep the file private.");
        } catch (Exception e) {
            status.setText("Could not save. Try another folder.");
        }
    }
}
