#include <WiFi.h>
#include <PubSubClient.h>
#include <esp_wifi.h>

// WiFi & MQTT Credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* mqtt_server = "broker.hivemq.com"; // Free public broker for easy testing

WiFiClient espClient;
PubSubClient client(espClient);

// CSI callback function
void wifi_csi_rx_cb(void *ctx, wifi_csi_info_t *info) {
    if (!info || !info->buf || info->len == 0) return;
    
    char payload[128];
    snprintf(payload, sizeof(payload), "{\"rssi\": %d, \"length\": %d}", info->rx_ctrl.rssi, info->len);
    
    // In production, publish less frequently
    // client.publish("aurasense/csi/student_demo", payload);
}

void setup() {
    Serial.begin(115200);
    
    // Connect to WiFi
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) {
        delay(500);
        Serial.print(".");
    }
    Serial.println("\nWiFi connected.");
    
    // Setup MQTT
    client.setServer(mqtt_server, 1883);
    
    // Enable CSI
    wifi_csi_config_t csi_config = {
        .lltf_en           = true,
        .htltf_en          = true,
        .stbc_htltf2_en    = true,
        .ltf_merge_en      = true,
        .channel_filter_en = true,
        .manu_scale        = false,
        .shift             = false,
    };
    
    ESP_ERROR_CHECK(esp_wifi_set_csi_config(&csi_config));
    ESP_ERROR_CHECK(esp_wifi_set_csi_rx_cb(&wifi_csi_rx_cb, NULL));
    ESP_ERROR_CHECK(esp_wifi_set_csi(true));
    Serial.println("CSI Extraction Enabled.");
}

void loop() {
    if (!client.connected()) {
        reconnect();
    }
    client.loop();
    
    // Simulate ML state inference
    static unsigned long lastMsg = 0;
    if (millis() - lastMsg > 2000) {
        lastMsg = millis();
        // Simulate normal breathing
        client.publish("aurasense/state/student_demo", "{\"state\": \"Sitting\", \"breathing_rate\": 15}");
    }
}

void reconnect() {
    while (!client.connected()) {
        if (client.connect("AuraSenseNode_TX")) {
            Serial.println("MQTT connected");
        } else {
            delay(5000);
        }
    }
}
