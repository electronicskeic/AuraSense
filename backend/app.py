from flask import Flask, jsonify
from flask_socketio import SocketIO
from flask_cors import CORS
import paho.mqtt.client as mqtt
import json
import threading

app = Flask(__name__)
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*", async_mode='threading')

MQTT_BROKER = "broker.hivemq.com"
MQTT_PORT = 1883
MQTT_TOPIC_CSI = "aurasense/csi/student_demo"
MQTT_TOPIC_STATE = "aurasense/state/student_demo"

latest_data = {
    "state": "Calibrating",
    "breathing_rate": 0,
    "csi_amplitude": []
}

def on_connect(client, userdata, flags, rc):
    print(f"Connected to MQTT broker with result code {rc}")
    client.subscribe(MQTT_TOPIC_CSI)
    client.subscribe(MQTT_TOPIC_STATE)

def on_message(client, userdata, msg):
    global latest_data
    try:
        payload = json.loads(msg.payload.decode())
        topic = msg.topic
        
        if topic == MQTT_TOPIC_STATE:
            latest_data["state"] = payload.get("state", "Unknown")
            latest_data["breathing_rate"] = payload.get("breathing_rate", 0)
        elif topic == MQTT_TOPIC_CSI:
            latest_data["csi_amplitude"] = payload.get("amplitude", [])
            
        socketio.emit('sensor_update', latest_data)
    except Exception as e:
        print(f"Error processing MQTT message: {e}")

mqtt_client = mqtt.Client()
mqtt_client.on_connect = on_connect
mqtt_client.on_message = on_message

def start_mqtt():
    try:
        mqtt_client.connect(MQTT_BROKER, MQTT_PORT, 60)
        mqtt_client.loop_forever()
    except Exception as e:
        print(f"Failed to connect to MQTT broker: {e}")

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify(latest_data)

if __name__ == '__main__':
    mqtt_thread = threading.Thread(target=start_mqtt)
    mqtt_thread.daemon = True
    mqtt_thread.start()
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)
