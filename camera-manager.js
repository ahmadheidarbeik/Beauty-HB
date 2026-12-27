/**
 * Camera Manager — separate module for live camera handling.
 *
 * Responsibilities:
 *   - Request camera permission via getUserMedia (only on explicit user action)
 *   - Attach MediaStream to a <video> element
 *   - Run a requestAnimationFrame frame-processing loop
 *   - Prevent overlapping MediaPipe detection calls
 *   - Measure and report frame-processing latency
 *   - Release every MediaStreamTrack on stop
 *
 * This module does NOT modify the CMeIn engine. It calls the engine's
 * existing detectFace() and renderLook() APIs unchanged.
 */

export class CameraManager {
  constructor(options = {}) {
    this.videoElement = null;
    this.stream = null;
    this.isRunning = false;
    this.isDetectionRunning = false;
    this.frameId = null;
    this.onFrame = null;        // callback: (videoElement) => Promise<void>
    this.latencyHistory = [];
    this.maxLatencyHistory = options.maxLatencyHistory || 60;
    this.facingMode = options.facingMode || 'user'; // 'user' = front-facing
    this._videoTimeout = null;
    this.constraints = {
      video: {
        facingMode: this.facingMode,
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
    };
  }

  /**
   * Start the camera. Must be called from a user gesture (e.g. button click)
   * so the browser grants permission.
   *
   * @param {HTMLVideoElement} videoElement - the <video> element to attach the stream to
   * @param {Object} opts - optional overrides
   * @returns {Promise<{ok: boolean, width: number, height: number, error?: string}>}
   */
  async start(videoElement, opts = {}) {
    if (this.isRunning) {
      return { ok: false, error: 'Camera already running' };
    }

    this.videoElement = videoElement;
    if (!this.videoElement) {
      return { ok: false, error: 'Video element is required' };
    }
    this.facingMode = opts.facingMode || this.facingMode;
    this.constraints.video.facingMode = this.facingMode;

    try {
      this.stream = await navigator.mediaDevices.getUserMedia(this.constraints);
    } catch (e) {
      return {
        ok: false,
        error: e.name === 'NotAllowedError'
          ? 'Camera permission denied'
          : e.name === 'NotFoundError'
            ? 'No camera found'
            : `Camera error: ${e.message}`,
      };
    }

    // Attach stream to video element
    this.videoElement.srcObject = this.stream;

    // Wait for video to have dimensions
    await new Promise((resolve, reject) => {
      const releaseStream = () => {
        if (this.stream) {
          this.stream.getTracks().forEach((track) => track.stop());
          this.stream = null;
        }
      };
      const onLoaded = () => {
        if (this.videoElement.videoWidth > 0 && this.videoElement.videoHeight > 0) {
          if (this._videoTimeout !== null) {
            clearTimeout(this._videoTimeout);
            this._videoTimeout = null;
          }
          resolve();
        }
      };
      const onError = () => {
        releaseStream();
        reject(new Error('Video failed to load'));
      };
      this.videoElement.addEventListener('loadedmetadata', onLoaded, { once: true });
      this.videoElement.addEventListener('error', onError, { once: true });
      // Timeout fallback
      this._videoTimeout = setTimeout(() => {
        if (this.videoElement.videoWidth > 0 && this.videoElement.videoHeight > 0) {
          resolve();
        } else {
          releaseStream();
          reject(new Error('Video dimensions not available'));
        }
      }, 5000);
    });

    this.isRunning = true;
    this.isDetectionRunning = false;
    this.latencyHistory = [];

    // Start frame loop
    this._frameLoop();

    return {
      ok: true,
      width: this.videoElement.videoWidth,
      height: this.videoElement.videoHeight,
    };
  }

  /**
   * Stop the camera. Releases every MediaStreamTrack and cancels the frame loop.
   */
  stop() {
    if (!this.isRunning) {
      return;
    }

    this.isRunning = false;
    this.isDetectionRunning = false;

    // Cancel frame loop
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }

    // Release all tracks
    if (this.stream) {
      const tracks = this.stream.getTracks();
      tracks.forEach((track) => {
        track.stop();
      });
      this.stream = null;
    }

    // Detach from video element
    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  /**
   * Set the per-frame callback. The callback receives the video element and
   * should perform detection + rendering. Must be async-safe (the manager
   * prevents overlapping calls).
   */
  setFrameCallback(callback) {
    this.onFrame = callback;
  }

  /**
   * Internal frame loop. Runs requestAnimationFrame, calls onFrame,
   * measures latency, and prevents overlapping detection.
   */
  _frameLoop = () => {
    if (!this.isRunning) {
      return;
    }

    const frameStart = performance.now();

    // Only process if previous detection is complete (prevents overlap)
    if (!this.isDetectionRunning && this.onFrame && this.videoElement) {
      this.isDetectionRunning = true;
      Promise.resolve()
        .then(() => this.onFrame(this.videoElement))
        .then(() => {
          const frameEnd = performance.now();
          const latency = frameEnd - frameStart;
          this._recordLatency(latency);
          this.isDetectionRunning = false;
          if (this.isRunning) {
            this.frameId = requestAnimationFrame(this._frameLoop);
          }
        })
        .catch((e) => {
          console.error('Camera frame processing error:', e);
          this.isDetectionRunning = false;
          if (this.isRunning) {
            this.frameId = requestAnimationFrame(this._frameLoop);
          }
        });
    } else if (this.isRunning) {
      this.frameId = requestAnimationFrame(this._frameLoop);
    }
  };

  _recordLatency(latency) {
    this.latencyHistory.push(latency);
    if (this.latencyHistory.length > this.maxLatencyHistory) {
      this.latencyHistory.shift();
    }
  }

  /**
   * Get latency statistics.
   * @returns { {avg: number, min: number, max: number, count: number} }
   */
  getLatencyStats() {
    if (this.latencyHistory.length === 0) {
      return { avg: 0, min: 0, max: 0, count: 0 };
    }
    const sorted = [...this.latencyHistory].sort((a, b) => a - b);
    const avg =
      sorted.reduce((s, v) => s + v, 0) / sorted.length;
    return {
      avg: Math.round(avg * 100) / 100,
      min: sorted[0],
      max: sorted[sorted.length - 1],
      count: sorted.length,
    };
  }

  get isCameraActive() {
    return this.isRunning;
  }
}
