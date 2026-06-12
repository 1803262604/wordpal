package com.eason.wordpal;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(WordPalTTSPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
