// ============================================================
// VIRONI — Input Handler
// ============================================================

export class InputHandler {
  constructor() {
    this.keys = {};
    this.justPressed = {};

    // Mouse tracking
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseActive = false;
    this._canvas = null;

    this._onKeyDown = (e) => {
      if (!this.keys[e.code]) {
        this.justPressed[e.code] = true;
      }
      this.keys[e.code] = true;
      // Prevent scrolling with game keys
      if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) {
        e.preventDefault();
      }
    };

    this._onKeyUp = (e) => {
      this.keys[e.code] = false;
    };

    this._onMouseMove = (e) => {
      if (!this._canvas) return;
      const rect = this._canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - rect.left) * (this._canvas.width / rect.width);
      this.mouseY = (e.clientY - rect.top) * (this._canvas.height / rect.height);
      this.mouseActive = true;
    };

    this._onMouseLeave = () => {
      this.mouseActive = false;
    };
  }

  enable(canvas) {
    this._canvas = canvas || null;
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    if (this._canvas) {
      this._canvas.addEventListener('mousemove', this._onMouseMove);
      this._canvas.addEventListener('mouseleave', this._onMouseLeave);
    }
  }

  disable() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    if (this._canvas) {
      this._canvas.removeEventListener('mousemove', this._onMouseMove);
      this._canvas.removeEventListener('mouseleave', this._onMouseLeave);
    }
    this.keys = {};
    this.justPressed = {};
    this.mouseActive = false;
  }

  isDown(code) {
    return !!this.keys[code];
  }

  wasJustPressed(code) {
    if (this.justPressed[code]) {
      this.justPressed[code] = false;
      return true;
    }
    return false;
  }

  // Convenience
  get left() { return this.isDown('ArrowLeft') || this.isDown('KeyA'); }
  get right() { return this.isDown('ArrowRight') || this.isDown('KeyD'); }
  get up() { return this.isDown('ArrowUp') || this.isDown('KeyW'); }
  get down() { return this.isDown('ArrowDown') || this.isDown('KeyS'); }
  get space() { return this.wasJustPressed('Space'); }
  get pause() { return this.wasJustPressed('KeyP'); }
  get escape() { return this.wasJustPressed('Escape'); }
}
