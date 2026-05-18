import numpy as np
from scipy.signal import butter, lfilter

def hampel_filter(data, window_size=5, n_sigmas=3):
    """
    Applies Hampel filter to remove transient outliers from CSI data.
    """
    n = len(data)
    new_data = data.copy()
    k = 1.4826 # scale factor for Gaussian distribution
    
    for i in range(window_size, n - window_size):
        window = data[i - window_size:i + window_size]
        median = np.median(window)
        mad = k * np.median(np.abs(window - median))
        if mad == 0:
            continue
        if np.abs(data[i] - median) > n_sigmas * mad:
            new_data[i] = median
    return new_data

def butter_bandpass(lowcut, highcut, fs, order=5):
    nyq = 0.5 * fs
    low = lowcut / nyq
    high = highcut / nyq
    b, a = butter(order, [low, high], btype='band')
    return b, a

def butter_bandpass_filter(data, lowcut, highcut, fs, order=5):
    """
    Applies a Butterworth bandpass filter.
    Useful for isolating breathing frequencies (0.1 - 0.5 Hz).
    """
    b, a = butter_bandpass(lowcut, highcut, fs, order=order)
    y = lfilter(b, a, data)
    return y

if __name__ == "__main__":
    # Test with simulated data
    fs = 30 # 30 Hz sampling rate
    t = np.linspace(0, 10, 10 * fs, endpoint=False)
    # Simulate breathing at 0.3 Hz + high frequency noise + random outlier
    breathing = np.sin(2 * np.pi * 0.3 * t)
    noise = 0.5 * np.random.normal(size=len(t))
    simulated_csi = breathing + noise
    simulated_csi[50] = 10 # outlier
    
    cleaned_hampel = hampel_filter(simulated_csi)
    filtered_breathing = butter_bandpass_filter(cleaned_hampel, 0.1, 0.5, fs, order=3)
    
    print("DSP Pipeline Test Complete. Extracted breathing signal variance:", np.var(filtered_breathing))
